/* Read-only content inventory. Run from repository root. */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { labs } = require("../src/site/scripts/play-lab-models");
const root = path.resolve("src/site/notes");
const site = path.resolve("src/site");
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
    const p=path.join(dir,e.name);
    return e.isDirectory()?walk(p):e.isFile()?[p]:[];
  });
}
const relative=(root,p)=>path.relative(root,p).split(path.sep).join("/");
const files=walk(root).filter(p=>p.endsWith(".md")).sort();
const stems=new Set(files.map(p=>relative(root,p).slice(0,-3)));
const assets=new Set(walk(site).map(p=>"/"+relative(site,p)));
const report={noteCount:files.length,groups:{},statuses:{},registeredLabs:Object.keys(labs),labUses:{},diagrams:[],possibleAscii:[],missingQualifiedWikiTargets:[],missingDownloadTargets:[],unknownLabIds:[],sizeRanking:[],notesWithoutRecognizedStatus:[],unclosedFences:[],caveats:[
  "Source scan, not rendered-browser or external reference verification.",
  "Only explicit Game Design/ vault paths are checked; short targets and heading fragments need separate resolution.",
  "ASCII candidates are heuristic, not confirmed errors.",
  "Status counts describe existing labels, not assessed maturity.",
  "Size is UTF-8 bytes, not an educational quality score."
]};
for(const file of files){
  const name=relative(root,file), source=fs.readFileSync(file,"utf8");
  const group=name.split("/").length>2?name.split("/").slice(0,2).join("/"):"(root notes)";
  report.groups[group]=(report.groups[group]||0)+1;
  report.sizeRanking.push({note:name,bytes:Buffer.byteLength(source,"utf8")});
  const status=source.match(/\*\*Status:\s*([^*\n]+)\*\*/i)?.[1]?.trim();
  if(status)report.statuses[status]=(report.statuses[status]||0)+1;
  else report.notesWithoutRecognizedStatus.push(name);
  const front=source.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
  const offset=front?(front[0].match(/\n/g)||[]).length:0;
  const body=front?source.slice(front[0].length):source;
  let fence=null,content=[],prose=[];
  const finish=()=>{
    const info=fence.info,value=content.join("\n").trim();
    if(info==="mermaid")report.diagrams.push({note:name,line:fence.line,kind:value.split(/\s+/)[0]||""});
    if(info==="play-lab"){
      if(Object.hasOwn(labs,value))(report.labUses[value]||=[]).push({note:name,line:fence.line});
      else report.unknownLabIds.push({note:name,id:value,line:fence.line});
    }
    if((!info||info==="text"||info==="plaintext")&&/[┌┐└┘│─├┤┬┴▼▲→←↓↑]|--+>|\+---/.test(value))
      report.possibleAscii.push({note:name,line:fence.line,preview:value.slice(0,160)});
  };
  for(const [i,line] of body.split(/\r?\n/).entries()){
    const plain=line.replace(/^(?:\s*>\s?)+/,"");
    const m=plain.match(/^\s*(\x60{3,}|~{3,})(.*)$/);
    if(fence){
      if(m&&m[1][0]===fence.mark[0]&&m[1].length>=fence.mark.length&&!m[2].trim()){finish();fence=null;content=[];}
      else content.push(plain);
    }else if(m){fence={mark:m[1],info:m[2].trim(),line:offset+i+1};content=[];}
    else prose.push(line);
  }
  if(fence)report.unclosedFences.push({note:name,line:fence.line});
  const text=prose.join("\n").replace(/(?<!\x60)\x60[^\x60\n]+\x60(?!\x60)/g,"");
  for(const m of text.matchAll(/\[\[([^|\]#]+)(?:#[^|\]]*)?(?:\|[^\]]*)?\]\]/g)){
    const target=m[1].replace(/\\$/,"").replace(/\.md$/i,"").trim().replace(/^\//,"");
    if(target.startsWith("Game Design/")&&!stems.has(target))report.missingQualifiedWikiTargets.push({note:name,target});
  }
  for(const m of text.matchAll(/\]\((\/downloads\/[^)\s?#]+)(?:[?#][^)]*)?\)/g)){
    let target=m[1];try{target=decodeURI(target);}catch{}
    if(!assets.has(target))report.missingDownloadTargets.push({note:name,target});
  }
}
report.sizeRanking.sort((a,b)=>a.bytes-b.bytes||a.note.localeCompare(b.note));
report.summary={mermaidBlocks:report.diagrams.length,possibleAsciiBlocks:report.possibleAscii.length,missingQualifiedWikiTargets:report.missingQualifiedWikiTargets.length,missingDownloadTargets:report.missingDownloadTargets.length,unknownLabIds:report.unknownLabIds.length,unusedRegisteredLabs:report.registeredLabs.filter(id=>!report.labUses[id]),unclosedFences:report.unclosedFences.length};
process.stdout.write(JSON.stringify(report,null,2)+"\n");
