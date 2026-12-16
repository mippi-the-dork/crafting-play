"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {classify,browserTargets}=require("./ci-audit-policy.cjs");
const entry={note:"Game Design/A.md",sha256:"a",url:"/a/index.html",checks:["table"]};
const old={viewports:[390,768,1440],pages:[entry]};
const newer={...old,pages:[entry,{...entry,note:"Game Design/B.md",sha256:"b",url:"/b/index.html"}]};
test("metadata only",()=>assert.deepEqual(classify("push",["docs/maturity-assessments.json"],old,old),{mode:"metadata",notes:[]}));
test("content keeps browser smoke",()=>assert.deepEqual(classify("push",["src/site/notes/Game Design/A.md"],old,old),{mode:"incremental",notes:[],changedNotes:["src/site/notes/Game Design/A.md"]}));
test("new presentation request",()=>assert.deepEqual(classify("push",["docs/presentation-review-manifest.json"],old,newer),{mode:"incremental",notes:["Game Design/B.md"],changedNotes:[]}));
test("changed request",()=>assert.deepEqual(classify("push",["docs/presentation-review-manifest.json"],old,{...old,pages:[{...entry,sha256:"c"}]}),{mode:"incremental",notes:[entry.note],changedNotes:[]}));
test("global rendering changes",()=>assert.equal(classify("push",["src/site/styles/main.scss"],old,old).mode,"full"));
test("new and existing root editorial Markdown take the metadata path",()=>{
  for(const file of ["docs/workbook-authoring-standard.md","docs/maturity-policy.md","docs/editorial-checkpoint.md","docs/future-editorial-plan.md"])
    assert.deepEqual(classify("push",[file],old,old),{mode:"metadata",notes:[]});
});
test("documentation and assessment metadata can be combined",()=>assert.deepEqual(classify("push",["docs/workbook-authoring-standard.md","docs/maturity-assessments.json"],old,old),{mode:"metadata",notes:[]}));
test("unknown docs file types and nested paths fail open",()=>{
  for(const file of ["docs/unknown.json","docs/example.js","docs/nested/unknown.md","docs/../package.md","docs/.hidden.md"])
    assert.equal(classify("push",[file],old,old).mode,"full");
});
test("documentation cannot hide published content changes",()=>assert.deepEqual(classify("push",["docs/workbook-authoring-standard.md","src/site/notes/Game Design/A.md"],old,old),{mode:"incremental",notes:[],changedNotes:["src/site/notes/Game Design/A.md"]}));
test("documentation cannot hide infrastructure or interactive changes",()=>{
  for(const file of [".github/workflows/build.yml","scripts/ci-audit-policy.cjs","src/site/scripts/play-lab.js","package.json","src/site/styles/main.scss"])
    assert.equal(classify("push",["docs/workbook-authoring-standard.md",file],old,old).mode,"full");
});
test("documentation cannot suppress presentation requests",()=>assert.deepEqual(classify("push",["docs/workbook-authoring-standard.md","docs/presentation-review-manifest.json"],old,newer),{mode:"incremental",notes:["Game Design/B.md"],changedNotes:[]}));
test("metadata with changed viewports or non-push event remains comprehensive",()=>{
  assert.equal(classify("push",["docs/workbook-authoring-standard.md"],old,{...old,viewports:[390]}).mode,"full");
  assert.equal(classify("schedule",["docs/workbook-authoring-standard.md"],old,old).mode,"full");
});
test("viewport changes",()=>assert.equal(classify("push",["docs/presentation-review-manifest.json"],old,{...old,viewports:[390]}).mode,"full"));
test("manual schedule PR and missing history",()=>{for(const event of ["workflow_dispatch","schedule","pull_request"])assert.equal(classify(event,[],old,old).mode,"full");assert.equal(classify("push",null,null,old).mode,"full");});

const candidates=[{url:"/a/",ids:["a"],diagram:0,math:0},{url:"/b/",ids:["b"],diagram:0,math:0},{url:"/d/",ids:[],diagram:1,math:0},{url:"/m/",ids:[],diagram:0,math:1},{url:"/text/",ids:[],diagram:0,math:0}];
test("assessment captures only requested pages",()=>assert.deepEqual(browserTargets(candidates,{mode:"incremental"},[],["/text/"]),{full:false,urls:["/text/"]}));
test("chapter changes include changed page and representative lab diagram math",()=>assert.deepEqual(browserTargets(candidates,{mode:"incremental"},["/text/"],[]),{full:false,urls:["/text/","/a/","/d/","/m/"]}));
test("changed lab page receives its own full interaction checks",()=>assert.ok(browserTargets(candidates,{mode:"incremental"},["/b/"],[]).urls.includes("/b/")));
test("full scope retains all lab and sampled diagram math pages",()=>assert.deepEqual(browserTargets(candidates,{mode:"full"},[],["/text/"]),{full:true,urls:["/a/","/b/","/d/","/m/","/text/"]}));
test("unmapped or deleted source falls back to comprehensive smoke",()=>{assert.equal(browserTargets(candidates,{mode:"incremental"},["/missing/"],[]).full,true);assert.equal(browserTargets(candidates,{mode:"incremental"},null,[]).full,true);});
test("overlapping targets are deduplicated",()=>assert.equal(browserTargets(candidates,{mode:"incremental"},["/a/"],["/a/"]).urls.filter(x=>x==="/a/").length,1));
test("missing requested output is an error",()=>assert.throws(()=>browserTargets(candidates,{mode:"incremental"},[],["/missing/"])));
