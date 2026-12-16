"use strict";
const fs = require("node:fs");
const cp = require("node:child_process");
const path = require("node:path");
const manifestPath = "docs/presentation-review-manifest.json";
// Root-level Markdown under docs/ is internal editorial material, outside Eleventy's src/site input.
// Non-Markdown metadata remains explicitly enumerated; nested/unknown paths fail open.
const metadata = new Set(["docs/maturity-assessments.json"]);
const isMetadata = p => metadata.has(p) || /^docs\/[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(p);
function classify(event, changed, previous, current) {
  if (event !== "push" || !Array.isArray(changed) || !previous || !current) return { mode:"full", notes:[] };
  const notes = current.pages.filter(item => !previous.pages.some(old => old.note === item.note && JSON.stringify(old) === JSON.stringify(item))).map(item=>item.note);
  // All unknown paths and configuration changes fail open to the comprehensive audit.
  if (changed.some(p=>!isMetadata(p)&&p!==manifestPath&&!/^src\/site\/notes\/.*\.md$/.test(p))) return {mode:"full",notes:[]};
  if (JSON.stringify(previous.viewports)!==JSON.stringify(current.viewports)) return {mode:"full",notes:[]};
  if (changed.every(isMetadata) && notes.length===0) return {mode:"metadata",notes:[]};
  return {mode:"incremental",notes,changedNotes:changed.filter(p=>/^src\/site\/notes\/.*\.md$/.test(p))};
}
// Select browser targets without repeating unrelated interactive scenarios on editorial pushes.
function browserTargets(candidates, selection, changedUrls, requestedUrls) {
  const byUrl=new Map(candidates.map(p=>[p.url,p]));
  const full=selection.mode!=="incremental" || !Array.isArray(changedUrls) || changedUrls.some(url=>!byUrl.has(url));
  const selected=new Set();
  const sample=predicate=>{const matching=candidates.filter(predicate).sort((a,b)=>a.url.localeCompare(b.url));return matching.filter((_,i)=>i%Math.max(1,Math.floor(matching.length/8))===0).slice(0,8);};
  if(full){
    for(const p of candidates.filter(p=>p.ids.length))selected.add(p.url);
    for(const predicate of [p=>p.diagram>0,p=>p.math>0])for(const p of sample(predicate))selected.add(p.url);
  }else{
    for(const url of changedUrls)selected.add(url);
    // A small cross-feature smoke sample for actual chapter edits, not assessment-only captures.
    if(changedUrls.length)for(const predicate of [p=>p.ids.length,p=>p.diagram>0,p=>p.math>0]){
      const p=candidates.filter(predicate).sort((a,b)=>a.url.localeCompare(b.url))[0];if(p)selected.add(p.url);
    }
  }
  for(const url of requestedUrls){if(!byUrl.has(url))throw Error("Missing requested browser target: "+url);selected.add(url);}
  return {full,urls:[...selected]};
}
function main() {
  const event=process.env.GITHUB_EVENT_NAME;
  const before=process.env.CP_BEFORE;
  let result={mode:"full",notes:[]};
  if(event==="push"&&/^[a-f0-9]{40}$/.test(before||"")&&!/^0+$/.test(before)){
    try {
      const changed=cp.execFileSync("git",["diff","--name-only","-z",before,"HEAD"],{encoding:"utf8",maxBuffer:16*1024*1024}).split("\0").filter(Boolean);
      const previous=JSON.parse(cp.execFileSync("git",["show",before+":"+manifestPath],{encoding:"utf8",maxBuffer:16*1024*1024}));
      const current=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
      result=classify(event,changed,previous,current);
    }catch(e){console.warn("Cannot classify change; using full audit:",e.message);}
  }
  fs.writeFileSync(path.join(process.env.RUNNER_TEMP,"cp-audit-selection.json"),JSON.stringify(result));
  fs.appendFileSync(process.env.GITHUB_OUTPUT,"mode="+result.mode+"\n"+"capture="+(result.mode==="full"||result.notes.length>0)+"\n");
  console.log(JSON.stringify({mode:result.mode,presentationRequests:result.notes.length}));
}
if(require.main===module)main();
module.exports={classify,browserTargets};
