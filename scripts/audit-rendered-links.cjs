/* Read-only audit of generated internal URLs and heading anchors. */
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const {parse}=require("node-html-parser");
const root=path.resolve("dist");
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);return e.isDirectory()?walk(p):e.isFile()?[p]:[];});}
const files=walk(root), rel=p=>path.relative(root,p).split(path.sep).join("/");
const assets=new Set(files.map(rel)),pages=new Map();
for(const f of files.filter(p=>p.endsWith(".html"))){
  const name=rel(f),doc=parse(fs.readFileSync(f,"utf8"));
  const ids=new Set(doc.querySelectorAll("[id]").map(e=>e.getAttribute("id")));
  const anchors=doc.querySelectorAll("a[href]").map(e=>({href:e.getAttribute("href"),internal:e.classList.contains("internal-link"),unresolved:e.classList.contains("is-unresolved"),label:e.text.trim().slice(0,120)}));
  pages.set(name,{ids,anchors});
}
const inbound=new Map([...pages.keys()].map(p=>[p,new Set()]));
const report={htmlPages:pages.size,internalLinkCount:0,unresolvedLinks:[],missingPagesOrAssets:[],missingFragments:[],noIncomingInternalLinks:[],caveats:["All rendered anchors are inspected, but connectivity counts use only anchors marked internal-link; this includes generated navigation if marked as such.","No browser execution or external URL checks. Missing fragments may refer to IDs created dynamically; review before fixing."]};
function decode(s){try{return decodeURIComponent(s)}catch{return s}}
for(const [source,{anchors}] of pages){
  for(const a of anchors){
    if(a.unresolved){report.unresolvedLinks.push({source,href:a.href,label:a.label});continue;}
    if(!a.href||/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(a.href))continue;
    let u;try{u=new URL(a.href,"https://audit.invalid/"+source)}catch{continue;}
    if(u.origin!=="https://audit.invalid")continue;
    const target=decode(u.pathname).replace(/^\/+/,"");
    const index=target?target.replace(/\/?$/,"/")+"index.html":"index.html";
    const candidate=pages.has(target)?target:pages.has(index)?index:null;
    if(!candidate){
      if(!assets.has(target))report.missingPagesOrAssets.push({source,href:a.href,label:a.label});
      continue;
    }
    if(a.internal){report.internalLinkCount++;if(candidate!==source)inbound.get(candidate).add(source);}
    if(u.hash&&!pages.get(candidate).ids.has(decode(u.hash.slice(1))))report.missingFragments.push({source,href:a.href,label:a.label});
  }
}
report.connectivity=[...inbound].filter(([p])=>p.startsWith("game-design/")).map(([page,sources])=>({page,incomingPages:sources.size})).sort((a,b)=>a.incomingPages-b.incomingPages||a.page.localeCompare(b.page));
report.noIncomingInternalLinks=report.connectivity.filter(x=>x.incomingPages===0).map(x=>x.page);
report.summary={unresolvedLinks:report.unresolvedLinks.length,missingPagesOrAssets:report.missingPagesOrAssets.length,missingFragments:report.missingFragments.length,noIncomingInternalLinks:report.noIncomingInternalLinks.length};
process.stdout.write(JSON.stringify(report,null,2)+"\n");
