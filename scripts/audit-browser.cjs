/* Browser smoke audit of the built site. Playwright installed separately in CI. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");

const {parse}=require("node-html-parser");
const {labs}=require("../src/site/scripts/play-lab-models");
const root=path.resolve("dist");
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);return e.isDirectory()?walk(p):e.isFile()?[p]:[];});}
const files=walk(root),relative=p=>path.relative(root,p).split(path.sep).join("/");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".json":"application/json",".csv":"text/csv",".xlsx":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".png":"image/png",".woff2":"font/woff2"};
const server=http.createServer((req,res)=>{try{let p=path.resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));if(p!==root&&!p.startsWith(root+path.sep)){res.writeHead(403).end();return;}if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,"index.html");if(!fs.existsSync(p)){res.writeHead(404).end();return;}res.setHeader("Content-Type",mime[path.extname(p)]||"application/octet-stream");fs.createReadStream(p).pipe(res);}catch{res.writeHead(400).end();}});
const report={viewports:[390,768,1440],labs:[],pages:[],downloads:[],issues:[],caveats:["Chromium smoke checks, not full accessibility, cross-browser, visual design, or spreadsheet formula verification.","Mermaid depends on the site's external CDN; failures are recorded separately from model errors.","Only pages containing Play Labs plus a deterministic sample of diagram/math pages are opened."]};
function issue(kind,detail){report.issues.push({kind,...detail});}
(async()=>{
 let browser;
 try{
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
 const origin="http://127.0.0.1:"+server.address().port;
 const candidates=files.filter(p=>p.endsWith(".html")).map(p=>{const html=fs.readFileSync(p,"utf8"),doc=parse(html);return {url:"/"+relative(p),ids:doc.querySelectorAll("section[data-play-lab]").map(e=>e.getAttribute("data-play-lab")),diagram:doc.querySelectorAll("pre.mermaid").length,math:doc.querySelectorAll("mjx-container").length};});
 const selected=new Map();
 for(const p of candidates.filter(p=>p.ids.length))selected.set(p.url,p);
 for(const predicate of [p=>p.diagram>0,p=>p.math>0])for(const p of candidates.filter(predicate).sort((a,b)=>a.url.localeCompare(b.url)).filter((_,i)=>i%Math.max(1,Math.floor(candidates.filter(predicate).length/8))===0).slice(0,8))selected.set(p.url,p);
 const seen=new Set();
 const {chromium}=require("playwright");
 browser=await chromium.launch({headless:true});
 for(const width of report.viewports){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
 for(const entry of selected.values()){
 const page=await context.newPage();let errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error"&&/Unable to initialize play lab|Crafting Play diagram failed/i.test(m.text()))errors.push(m.text());});
 try{
 await page.goto(origin+entry.url,{waitUntil:"domcontentloaded",timeout:30000});
 if(entry.ids.length)await page.waitForFunction(()=>[...document.querySelectorAll("[data-play-lab]")].every(e=>e.dataset.ready==="true"),{},{timeout:10000}).catch(()=>{});
 if(entry.diagram)await page.waitForFunction(()=>document.documentElement.dataset.cpDiagramsComplete==="true",{},{timeout:30000}).catch(()=>{});
 const metrics=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+2,diagrams:document.querySelectorAll("pre.mermaid > svg").length,diagramErrors:[...document.querySelectorAll("pre.mermaid")].filter(e=>e.dataset.cpDiagramState==="failed"||e.querySelector(".error-icon,.error-text")).length,diagramStates:[...document.querySelectorAll("pre.mermaid")].map((e,index)=>({index,state:e.dataset.cpDiagramState||"unstarted",svg:!!e.querySelector("svg"),source:e.querySelector("svg")?undefined:e.textContent.slice(0,500)})),math:document.querySelectorAll("mjx-container").length,mathErrors:document.querySelectorAll("mjx-merror").length}));
 report.pages.push({url:entry.url,width,...metrics,expectedDiagrams:entry.diagram,expectedMath:entry.math});
 if(metrics.overflow)issue("document-overflow",{url:entry.url,width});
 if(metrics.diagrams!==entry.diagram||metrics.diagramErrors)issue("diagram-render",{url:entry.url,width,expected:entry.diagram,actual:metrics.diagrams,errors:metrics.diagramErrors,states:metrics.diagramStates});
 if(metrics.math!==entry.math||metrics.mathErrors)issue("math-render",{url:entry.url,width,expected:entry.math,actual:metrics.math,errors:metrics.mathErrors});
 const roots=page.locator("section[data-play-lab]");
 for(let i=0;i<await roots.count();i++){
 const lab=roots.nth(i),id=await lab.getAttribute("data-play-lab");
 seen.add(id);
 let ready=await lab.getAttribute("data-ready")==="true";
 let reset=false,rangeCount=0,unlabelled=0,overflow=false,changed=0;
 if(ready){
 const controls=lab.locator("input,select,button");
 unlabelled=await controls.evaluateAll(es=>es.filter(e=>!(e.getAttribute("aria-label")||e.labels?.length||e.textContent.trim())).length);
 overflow=await lab.evaluate(e=>e.scrollWidth>e.clientWidth+2);
 const output=lab.locator(".cp-lab-output"),initial=await output.innerText();
 const ranges=lab.locator("input[type=range]");rangeCount=await ranges.count();
 for(let j=0;j<rangeCount;j++){
 const input=ranges.nth(j);
 for(const edge of ["Home","End"]){await input.focus();await input.press(edge);const value=await output.innerText();if(value!==initial)changed++;if(/\b(?:NaN|Infinity|undefined)\b/.test(value)&&!/Undefined/.test(value))issue("nonfinite-output",{id,width,value});}
 }
 const resetButton=lab.getByRole("button",{name:"Reset",exact:true});
 if(["cargo-junction","watchtower","salvage-station"].includes(id)){const footer=lab.locator(".cp-lab-footer");const spacing=await footer.evaluate(e=>{const [a,b]=Array.from(e.querySelectorAll("button")).map(x=>x.getBoundingClientRect());return Math.max(b.left-a.right,b.top-a.bottom);});if(spacing<7)issue("footer-button-spacing",{id,width,spacing});}

 if(await resetButton.count()===1){await resetButton.click();reset=(await output.innerText())===initial;}
 if(!rangeCount&&id==="clue-sufficiency"){const check=lab.locator("input[type=checkbox]").last();await check.check();if((await output.innerText()).includes("Unique answer"))changed++;await resetButton.click();reset=(await output.innerText())===initial;}
 if(id==="clue-sufficiency"){if(await output.locator(".cp-sim-slot").count()!==3||await output.locator('[data-active="true"]').count()!==2)issue("clue-candidates",{id,width});}
 if(id==="cohort-mix"){const value=await output.innerText();if(!value.includes("-26 percentage points")||!value.includes("+10 percentage points"))issue("cohort-differences",{id,width,value});}
 if(id==="seasonal-allowance"){const checks=lab.locator("input[type=checkbox]");for(let j=0;j<3;j++)await checks.nth(j).uncheck();await checks.nth(3).check();const value=await output.innerText();if(!value.includes("Week 4 unused carried allowance")||!value.includes("20")||await output.locator("svg").count()!==1)issue("seasonal-progress",{id,width,value});await resetButton.click();}
 if(id==="expedition-return"){for(let j=0;j<4;j++)await lab.getByRole("button",{name:"Explore",exact:true}).click();const value=await output.innerText();if(!value.includes("Return margin")||!value.includes("-2 fuel"))issue("expedition-margin",{id,width,value});await resetButton.click();}
 if(id==="authoring-validation"){if(await output.locator("svg").count()!==1)issue("authoring-range",{id,width});const inputs=lab.locator("input[type=range]");await inputs.nth(0).focus();await inputs.nth(0).press("End");if(await output.locator("svg").count()!==0||!(await output.innerText()).includes("Invalid range"))issue("authoring-invalid-range",{id,width});await resetButton.click();}
 if(id==="tooling-investment"){if(await output.locator("svg").count()!==1)issue("tooling-cost-plot",{id,width});}
 if(id==="missing-outcomes"){const value=await output.innerText();if(!value.includes("Known completions")||!value.includes("Unknown outcomes")||!value.includes("60% to 75%"))issue("missing-outcome-display",{id,width,value});}
 if(id==="playtest-interpretation"){await lab.getByRole("button",{name:"Observe recognition and execution separately",exact:true}).click();if(!(await output.innerText()).includes("accepted defensive input"))issue("interpretation-evidence",{id,width});await resetButton.click();}
 const scenarios={"action-economy":{steps:["Move","Attack","End turn","Attack"],expect:"Victory."},"awareness-trace":{steps:["Visible sample","Visible sample","Visible sample"],expect:"Alert persists"},"expedition-return":{steps:["Explore","Explore","Explore","Explore","Return"],expect:"Expedition complete."},"transaction-debugger":{steps:["Request","Request","Cancel","Request","Commit","Commit"],expect:"Committed"},"director-cycle":{steps:["Request spawn","Request spawn","Request spawn"],expect:"Capacity"}};
 if(scenarios[id]){const sc=scenarios[id];for(const name of sc.steps)await lab.getByRole("button",{name,exact:true}).click();const value=await output.innerText();if(!value.includes(sc.expect))issue("stateful-outcome",{id,width,value});if(id==="transaction-debugger"){const ledger=output.locator(".cp-tx-ledger");const balance=await ledger.getAttribute("data-balance"),grants=await ledger.getAttribute("data-grants");if(balance!=="2"||grants!=="1")issue("transaction-ledger",{id,width,balance,grants});}await resetButton.click();if((await output.innerText())!==initial)issue("stateful-reset",{id,width});}
 if(id==="cargo-junction"){await lab.getByRole("button",{name:"Buffered freight",exact:true}).click();for(const n of [1,2,0,2]){await lab.getByRole("button",{name:n+" to A / "+(3-n)+" to B",exact:true}).click();await lab.getByRole("button",{name:"Dispatch freight",exact:true}).click();}await lab.getByRole("button",{name:"Resolve final arrivals",exact:true}).click();if(!(await lab.innerText()).includes("Mastery achieved."))issue("freight-mastery",{id,width});await lab.getByRole("button",{name:"Immediate delivery",exact:true}).click();await lab.getByText("Experiment with rules",{exact:true}).click();await lab.getByLabel("Route A capacity (first round)",{exact:true}).selectOption("1");await lab.getByRole("button",{name:"Show solution analysis",exact:true}).click();if(!(await output.innerText()).includes("0 mastery continuations"))issue("cargo-variant",{id,width});await resetButton.click();if(!(await lab.getByRole("button",{name:"Dispatch",exact:true}).isDisabled()))issue("cargo-default",{id,width});for(const n of [2,1,2,1]){for(let i=1;i<=3;i++){await lab.getByRole("button",{name:"Cargo "+i+": unassigned. Cycle assignment",exact:true}).click();if(i>n)await lab.getByRole("button",{name:"Cargo "+i+": A. Cycle assignment",exact:true}).click();}await lab.getByRole("button",{name:"Dispatch",exact:true}).click();}if(!(await output.innerText()).includes("Mastery achieved."))issue("cargo-mastery",{id,width});await resetButton.click();}
 if(id==="watchtower"||id==="salvage-station"){const watch=id==="watchtower";await lab.getByRole("button",{name:watch?"Branching patrol":"Competing contracts",exact:true}).click();for(const a of watch?["Walkway","Start","Walkway","Intel","Collect","Walkway","Exit"]:["Harvest","Harvest","Local contract","Harvest","Harvest","Export contract"])await lab.getByRole("button",{name:watch&&!["Wait","Collect"].includes(a)?"Move to "+a:a,exact:true}).click();if(!(await lab.innerText()).includes("Mastery achieved."))issue("alternate-mastery",{id,width});await lab.getByRole("button",{name:watch?"Linear patrol":"Original station",exact:true}).click();await lab.getByText("Experiment with rules",{exact:true}).click();if(id==="watchtower")await lab.getByLabel("Tick limit",{exact:true}).selectOption("4");else{await lab.getByLabel("Turn limit",{exact:true}).selectOption("3");await lab.getByLabel("Required shipments",{exact:true}).selectOption("3");}await lab.getByRole("button",{name:"Show solution analysis",exact:true}).click();if(!(await output.innerText()).includes("0 winning continuations"))issue("challenge-variant",{id,width});await resetButton.click();const path=id==="watchtower"?["Advance","Advance","Wait","Advance","Collect","Advance","Advance"]:["Harvest","Harvest","Harvest","Buy permit","Ship"];for(const name of path)await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Mastery achieved."))issue("challenge-mastery",{id,width});await resetButton.click();}
 if(id==="circuit-works"){await lab.getByRole("button",{name:"Power allocation",exact:true}).click();for(const a of ["Pump + cooling","Pump + cooling","Pump + cooling","Signal + cooling","Signal + cooling"]){await lab.getByRole("button",{name:a,exact:true}).click();await lab.getByRole("button",{name:"Allocate power",exact:true}).click();}if(!(await lab.innerText()).includes("Mastery achieved."))issue("grid-mastery",{id,width});await lab.getByRole("button",{name:"Original circuit",exact:true}).click();await lab.getByText("Experiment with rules",{exact:true}).click();await lab.getByLabel("Power capacity",{exact:true}).selectOption("1");await lab.getByRole("button",{name:"Show solution analysis",exact:true}).click();if(!(await output.innerText()).includes("0 winning continuations"))issue("circuit-power",{id,width});await resetButton.click();const visible=await lab.locator(".cp-circuit-wires").isVisible();const bounds=await lab.locator(".cp-system-tile").evaluateAll(nodes=>nodes.map(n=>({top:n.getBoundingClientRect().top,icon:n.querySelector("svg")?.getBoundingClientRect().height||0})));if(!visible||bounds.length!==3||bounds[2].top<=bounds[0].top||bounds.some(b=>b.icon<20))issue("circuit-layout",{id,width,bounds,visible});for(const name of ["Toggle cooling","Toggle feed","Toggle pump","Wait","Wait"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Mastery achieved."))issue("circuit-mastery",{id,width});await resetButton.click();}
 if(id==="signal-bridge"){await lab.getByRole("button",{name:"Twin gates",exact:true}).click();for(const [a,b] of [["Advance","Advance"],["Advance","Hold"],["Advance","Advance"],["Advance","Hold"],["Advance","Advance"],["Hold","Advance"]]){await lab.getByRole("button",{name:"Player A: "+a,exact:true}).click();await lab.getByRole("button",{name:"Player B: "+b,exact:true}).click();await lab.getByRole("button",{name:"Resolve gates",exact:true}).click();}if(!(await lab.innerText()).includes("Mastery achieved."))issue("twin-mastery",{id,width});await lab.getByRole("button",{name:"Single gate",exact:true}).click();await lab.getByText("Experiment with rules",{exact:true}).click();await lab.getByLabel("Permanent latch",{exact:true}).selectOption("false");await lab.getByRole("button",{name:"Show solution analysis",exact:true}).click();if(!(await output.innerText()).includes("0 winning continuations"))issue("bridge-deadlock",{id,width});await resetButton.click();for(const [a,b] of [["Advance","Advance"],["Hold","Advance"],["Advance","Wait"]]){await lab.getByRole("button",{name:"Player A: "+a,exact:true}).click();await lab.getByRole("button",{name:"Player B: "+b,exact:true}).click();await lab.getByRole("button",{name:"Resolve turn",exact:true}).click();}if(!(await output.innerText()).includes("Mastery achieved."))issue("bridge-mastery",{id,width});await resetButton.click();}
 if(id==="encounter-workshop"){await lab.getByRole("button",{name:"Edit timeline",exact:true}).click();await lab.getByLabel("Beat 1 role",{exact:true}).selectOption("Heavy");await lab.getByLabel("Beat 2 role",{exact:true}).selectOption("Rush");await lab.getByLabel("Beat 1 role",{exact:true}).selectOption("Rest");if(!(await lab.innerText()).includes("Pressure 2"))issue("workshop-edit",{id,width});await resetButton.click();await lab.getByText("Experiment with rules",{exact:true}).click();await lab.getByLabel("Pressure limit",{exact:true}).selectOption("2");await lab.getByRole("button",{name:"Show solution analysis",exact:true}).click();if(!(await output.innerText()).includes("0 winning continuations"))issue("workshop-impossible",{id,width});await resetButton.click();for(const name of ["Ranged","Rush","Rest","Rest","Heavy"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Mastery achieved."))issue("workshop-mastery",{id,width});await resetButton.click();}
 if(id==="undo-contract"){for(const name of ["Equip B","Sell A","Undo"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Undo unavailable"))issue("undo-ownership",{id,width});await resetButton.click();}
 if(id==="focus-restoration"){for(const name of ["Open details","Remove inspected item","Return to list"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Restored focus: C"))issue("focus-fallback",{id,width});await resetButton.click();}
 if(id==="onboarding-transfer"){await lab.getByRole("button",{name:"Triangle",exact:true}).click();await lab.getByRole("button",{name:"Circle",exact:true}).click();if(!(await output.innerText()).includes("Both tasks completed."))issue("transfer-outcome",{id,width});await resetButton.click();}
 if(id==="progression-route"){await lab.locator('[data-node="Mobility"]').click();await lab.locator('[data-node="Gate"]').click();if(!(await output.innerText()).includes("Gate reached."))issue("progression-outcome",{id,width});await resetButton.click();}
 if(id==="quest-dependencies"){for(const name of ["Key","Power","Exit"])await lab.locator('[data-node="'+name+'"]').click();if(!(await output.innerText()).includes("Quest completed."))issue("quest-outcome",{id,width});await resetButton.click();}
 if(id==="constraint-builder"){for(const name of ["Add Key","Add Rest","Add Gate"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Valid sequence."))issue("constraint-outcome",{id,width});await resetButton.click();}
 if(id==="cooperative-coordination"){await lab.getByRole("button",{name:"Resolve",exact:true}).click();if(!(await output.innerText()).includes("One player crosses"))issue("coordination-outcome",{id,width});await resetButton.click();}
 if(id==="switchyard-nine"){for(const name of ["Go to D","Go to G","Go to H","Go to E","Toggle mode","Go to F","Go to C","Go to F","Go to I"])await lab.getByRole("button",{name,exact:true}).click();if(!(await output.innerText()).includes("Completed."))issue("puzzle-completion",{id});await resetButton.click();}
 if(id==="relay-annex"){for(const a of ["J","H","S","collect","H","R","activate","X"]){const target=a==="collect"?lab.getByRole("button",{name:"Collect salvage (1T)",exact:true}):a==="activate"?lab.getByRole("button",{name:"Activate relay (1T)",exact:true}):lab.locator('.cp-puzzle-node[data-node="'+a+'"]');await target.click();}if(!(await output.innerText()).includes("Completed."))issue("puzzle-completion",{id});await resetButton.click();}
 }
 if(ready&&["switchyard-nine","relay-annex"].includes(id)){const board=lab.locator(".cp-puzzle-board");if(await board.count()!==1||await board.locator("[aria-current=location]").count()!==1)issue("puzzle-board-state",{id,width});}
 report.labs.push({url:entry.url,width,id,ready,rangeCount,changed,reset,unlabelled,overflow});
 if(!ready||!reset||unlabelled||overflow||(rangeCount>0&&changed===0))issue("lab-smoke",{url:entry.url,width,id,ready,reset,unlabelled,overflow});
 }
 }catch(e){issue("page-test",{url:entry.url,width,error:e.message.slice(0,500)});}
 for(const error of errors)issue("javascript",{url:entry.url,width,error});
 await page.close();
 }
 await context.close();
 }
 for(const id of Object.keys(labs))if(!seen.has(id))issue("unvisited-lab",{id});
 for(const p of files.filter(p=>/^downloads\/.*\.(csv|xlsx)$/i.test(relative(p)))){
 const url="/"+relative(p),r=await fetch(origin+url),data=Buffer.from(await r.arrayBuffer()),matches=data.equals(fs.readFileSync(p));
 const valid=r.ok&&matches&&data.length>0&&(!p.endsWith(".xlsx")||data.subarray(0,2).toString()==="PK");
 report.downloads.push({url,status:r.status,bytes:data.length,valid});if(!valid)issue("download",{url});
 }
 }catch(e){issue("audit-infrastructure",{error:e.message});}
 finally{if(browser)await browser.close().catch(e=>issue("browser-close",{error:e.message}));server.close();fs.writeFileSync("browser-audit.json",JSON.stringify(report,null,2)+"\n");console.log(JSON.stringify({pages:report.pages.length,labs:report.labs.length,downloads:report.downloads.length,issues:report.issues.length}));if(report.issues.length)process.exitCode=1;}
})();
