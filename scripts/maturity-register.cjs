/* Generate a review register without inferring educational quality from labels. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve("src/site/notes");
const criteria=["accuracy","depth","application","examples","verification","readability","integration","references","presentation","completeness"];
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);return e.isDirectory()?walk(p):e.isFile()&&p.endsWith(".md")?[p]:[];});}
function assess(source,record){
 const hash=crypto.createHash("sha256").update(source).digest("hex");
 const legacy=source.match(/^\s*>\s*\*\*Status:\s*([^*\n]+)\*\*/im)?.[1]?.trim().replace(/\.$/,"")||"Unrecognized";
 const current=record?.sha256===hash;
 const checks=Object.fromEntries(criteria.map(k=>[k,current?(record.checks?.[k]||"Not reviewed"):"Not reviewed"]));
 const ready=criteria.every(k=>["Pass","Not applicable"].includes(checks[k]))&&criteria.filter(k=>checks[k]==="Not applicable").every(k=>record?.evidence?.[k])&&criteria.every(k=>typeof record?.evidence?.[k]==="string"&&record.evidence[k].trim())&&typeof record?.reviewer==="string"&&record.reviewer.trim();
 const outstanding=criteria.filter(k=>!["Pass","Not applicable"].includes(checks[k])||!record?.evidence?.[k]?.trim());
 const verificationCriteria=new Set(["verification","references","presentation"]);
 const contentDeficiencies=criteria.filter(k=>checks[k]==="Fail");
 const queue=ready?"Ready for approval":!current?(record?"Re-review required":"Unreviewed"):contentDeficiencies.length?"Content corrections required":outstanding.length&&outstanding.every(k=>verificationCriteria.has(k)&&checks[k]==="Pending")?"Verification outstanding":"Review incomplete";
 const proposed=ready?"Published":current&&record.stage==="Draft"?"Draft":"In Progress";
 return {sha256:hash,legacy,proposed,queue,outstanding,contentDeficiencies,reviewState:ready?"Reviewed":current?"Incomplete review":record?"Re-review required":"Not reviewed",checks,evidence:current?record.evidence||{}:{},reviewer:current?record.reviewer||"":"",headings:(source.match(/^#{1,6} /gm)||[]).length};
}
function generate(){
 const overrides=JSON.parse(fs.readFileSync("docs/maturity-assessments.json","utf8"));
 const notes=walk(root).sort().map(p=>{const note=path.relative(root,p).split(path.sep).join("/");return {note,...assess(fs.readFileSync(p,"utf8"),overrides[note])};});
 const summary={total:notes.length,legacy:{},proposed:{},reviewState:{},queue:{}};
 for(const n of notes)for(const key of ["legacy","proposed","reviewState","queue"])summary[key][n[key]]=(summary[key][n[key]]||0)+1;
 const columns=["note","legacy","proposed","reviewState","queue","outstanding","contentDeficiencies","reviewer",...criteria,"sha256"];
 const quote=x=>'"'+String(x??"").replace(/"/g,'""')+'"';
 const csv=[columns,...notes.map(n=>columns.map(k=>n[k]??n.checks[k]))].map(r=>r.map(quote).join(",")).join("\r\n")+"\r\n";
 fs.writeFileSync("maturity-register.csv",csv);
 fs.writeFileSync("maturity-register.json",JSON.stringify({summary,criteria,notes},null,2)+"\n");
 process.stdout.write(JSON.stringify(summary,null,2)+"\n");
}
if(require.main===module)generate();
module.exports={assess,criteria};
