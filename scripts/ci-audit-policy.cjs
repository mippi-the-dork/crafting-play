"use strict";
const fs = require("node:fs");
const cp = require("node:child_process");
const path = require("node:path");
const manifestPath = "docs/presentation-review-manifest.json";
const metadata = new Set(["docs/editorial-checkpoint.md","docs/reference-review.md","docs/remaining-knowledge-inventory.md","docs/maturity-assessments.json"]);
function classify(event, changed, previous, current) {
  if (event !== "push" || !Array.isArray(changed) || !previous || !current) return { mode:"full", notes:[] };
  const notes = current.pages.filter(item => !previous.pages.some(old => old.note === item.note && JSON.stringify(old) === JSON.stringify(item))).map(item=>item.note);
  // All unknown paths and configuration changes fail open to the comprehensive audit.
  if (changed.some(p=>!metadata.has(p)&&p!==manifestPath&&!/^src\/site\/notes\/.*\.md$/.test(p))) return {mode:"full",notes:[]};
  if (JSON.stringify(previous.viewports)!==JSON.stringify(current.viewports)) return {mode:"full",notes:[]};
  if (changed.every(p=>metadata.has(p)) && notes.length===0) return {mode:"metadata",notes:[]};
  return {mode:"incremental",notes};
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
module.exports={classify};
