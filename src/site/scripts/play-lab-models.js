/* Pure models shared by the browser labs and their tests. */
(function (root, factory) {
  const models = factory();
  if (typeof module === "object" && module.exports) module.exports = models;
  else root.CraftingPlayLabModels = models;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const labs = Object.freeze({
    "restoration-comparison": "Restoration Change Contract",
    "signal-crossing": "Signal Crossing routes",
    "relay-restoration": "Relay restoration",
    "attack-timing": "Attack timing",
    "weighted-rewards": "Weighted rewards",
    "economy-balance": "Economy balance",
    "diminishing-returns": "Diminishing returns",
    "stopping-distance": "Stopping distance",
    "directional-test": "Directional test",
    "interpolation": "Interpolation",
    "vector-projection": "Vector projection",
    "damage-falloff": "Damage falloff",
    "half-life": "Exponential smoothing",
    "movement-approach": "Movement approach",
    "clue-sufficiency": "Clue sufficiency",
    "tooling-investment": "Tooling investment",
    "reward-thresholds": "Reward thresholds",
    "reinforcing-feedback": "Reinforcing feedback",
    "signal-bench": "Signal Bench",
    "missing-outcomes": "Missing playtest outcomes",
    "switchyard-nine": "Switchyard Nine",
    "relay-annex": "Relay Annex",
    "wave-trigger": "Wave trigger comparison",
    "upgrade-payback": "Upgrade payback comparison",
    "cue-budget": "Telegraph timing budget",
    "quest-dependencies": "Quest dependency explorer",
    "resource-capacity": "Resource capacity and overflow",
    "effect-stacking": "Timed effect stacking",
    "transition-priority": "Competing state transitions",
    "traversal-exposure": "Traversal exposure",
    "branch-convergence": "Branching and convergence",
    "sensor-frequency": "Sensor update frequency",
    "damage-breakpoints": "Damage breakpoints",
    "cohort-mix": "Cohort mix comparison",
    "authoring-validation": "Authoring configuration validator",
    "encounter-responses": "Encounter response sandbox",
    "progression-route": "Progression route planner",
    "onboarding-transfer": "Guided and independent decisions",
    "constraint-builder": "Procedural constraint builder",
    "cooperative-coordination": "Cooperative coordination",
    "playtest-interpretation": "Playtest interpretation exercise",
    "clue-knowledge": "Clue knowledge exercise",
    "action-economy": "Action economy sandbox",
    "awareness-trace": "Awareness trace",
    "expedition-return": "Expedition return planner",
    "corrective-economy": "Corrective economy simulation",
    "seasonal-allowance": "Seasonal allowance planner",
    "director-cycle": "Encounter director cycle",
    "transaction-debugger": "Gameplay transaction debugger",
    "eligible-weights": "Eligible generation weights",
    "cargo-junction": "Cargo Junction",
    "watchtower": "Watchtower",
    "salvage-station": "Salvage Station",
    "circuit-works": "Circuit Works",
    "signal-bridge": "Signal Bridge",
    "encounter-workshop": "Encounter Workshop",
    "undo-contract": "Undo eligibility bench",
    "focus-restoration": "Focus restoration",
    "harbor-crew": "Harbor Crew",
    "harbor-festival": "Harbor Festival",
    "settings-preview": "Settings preview lifecycle",
    "equipment-bench": "Equipment Bench",
    "signal-station": "Signal Station",
    "harbor-relay": "Harbor Relay",
    "definition-update": "Definition Update Explorer",
    "burst-dependency": "Burst Timing Contract",
    "progression-sensitivity": "Progression Sensitivity",
    "ledger-recovery": "Workshop Ledger Recovery",
    "factorial-comparison": "Experimental Comparison Lab",
    "playtest-evidence": "Playtest Evidence Workbench",
    "telemetry-inspector": "Telemetry Event Inspector",
    "foundry-dispatch": "Foundry Dispatch",
    "refinery-batches": "Crafting Batch Planner",
    "reward-recovery": "Reward Distribution Explorer",
    "production-planner": "Workshop Access Planner",
    "coverage-budget": "Content Coverage Builder",
    "readiness-review": "Readiness Review",
    "capacitor-lock": "Capacitor Lock",
    "save-consistency": "Gate save consistency",
    "workflow-cost": "Workflow cost comparison"
  });
  const places = Object.freeze({ C: ["F"], F: ["C","W","R"], W: ["F","R"], R: ["F","W","E"], E: [] });
  const names = Object.freeze({ C:"Camp", F:"Fork", W:"Workshop", R:"Relay", E:"Exit" });
  function routeStart(charge = 1) { return { place:"C", charge, restored:false, actions:0 }; }
  function routeAction(s, action, shortcut = false) {
    if (s.place === "E") return { state:s, message:"The objective is complete." };
    let next = { ...s };
    if (action === "recharge") {
      if (s.place !== "W" || s.charge >= 2) return { state:s, message:"Recharge requires Workshop and less than two charge." };
      next.charge = 2;
    } else if (action === "restore") {
      if (s.place !== "R" || s.restored || s.charge < 2) return { state:s, message:"Restore requires an unrestored Relay and two charge." };
      next.charge -= 2; next.restored = true;
    } else {
      if (!places[s.place].includes(action)) return { state:s, message:"No connection to that location." };
      if (action === "E" && !s.restored) return { state:s, message:"Restore the relay first." };
      const cost = shortcut && ((s.place === "W" && action === "R") || (s.place === "R" && action === "W")) ? 1 : 0;
      if (s.charge < cost) return { state:s, message:"The shortcut needs one charge." };
      next.charge -= cost; next.place = action;
    }
    next.actions++;
    return { state:next, message:next.place === "E" ? "Objective complete." : action === "restore" ? "Relay restored. Exit available." : action === "recharge" ? "Charge replenished." : "Moved to " + names[next.place] + "." };
  }
  function shortestRoute(start, shortcut = false) {
    const key = s => [s.place,s.charge,s.restored].join(":");
    const queue = [{ state:start, path:[] }], seen = new Set([key(start)]);
    for (let i = 0; i < queue.length; i++) {
      const { state, path } = queue[i];
      if (state.place === "E") return path;
      for (const action of [...places[state.place], "recharge", "restore"]) {
        const next = routeAction(state,action,shortcut).state;
        if (!seen.has(key(next))) { seen.add(key(next)); queue.push({ state:next, path:[...path,action] }); }
      }
    }
    return null;
  }
  function relayStart(charge = 1) { return { phase:"Ready", charge, elapsed:0, commits:0 }; }
  function relayAction(s, action) {
    let next = { ...s }, message = "No change.";
    if (action === "recharge" && s.phase === "Ready" && s.charge < 2) { next.charge = 2; message = "Recharged."; }
    else if (action === "start" && s.phase === "Ready" && s.charge === 2) { next.phase = "Restoring"; next.elapsed = 0; message = "Attempt accepted. Nothing spent."; }
    else if (action === "start") message = s.phase === "Ready" ? "Rejected: two charge required." : "Rejected: already restoring or restored.";
    else if ((action === "cancel" || action === "leave") && s.phase === "Restoring") { next.phase = "Ready"; next.elapsed = 0; message = "Cancelled. No charge spent."; }
    else if (action === "step" && s.phase === "Restoring") {
      next.elapsed = Math.min(4,s.elapsed+1);
      if (next.elapsed === 4) { next.phase = "Restored"; next.charge -= 2; next.commits++; message = "Committed once. Exit available."; }
      else message = "Restoration in progress.";
    }
    return { state:next, message };
  }
  function attackPhase(windup, active, recovery, time) {
    // Integer milliseconds keep boundaries exact.
    if(![windup,active,recovery,time].every(Number.isSafeInteger)||windup<0||active<0||recovery<0||time<0||!Number.isSafeInteger(windup+active+recovery))throw new RangeError("Invalid attack timing.");
    const hitEnd = windup+active, end = hitEnd+recovery;
    return { phase:time < windup ? "Windup" : time < hitEnd ? "Active hit" : time < end ? "Recovery" : "Complete", hitStart:windup, hitEnd, end };
  }
  function weights(values) {
    if (!values.every(v => Number.isInteger(v) && v >= 0)) throw new RangeError("Weights must be nonnegative integers.");
    const total = values.reduce((a,b)=>a+b,0);
    return { total, probabilities:values.map(v => total ? v/total : 0) };
  }
  function ticket(values, index) {
    const { total } = weights(values);
    if (!Number.isInteger(index) || index < 0 || index >= total) return -1;
    let cumulative = 0;
    return values.findIndex(v => (cumulative += v) > index);
  }
  // Rejection sampling avoids modulo bias for integer tickets. Fixed seed
  // makes the teaching sample repeatable, not a production RNG.
  function sample(values, count, seed) {
    const { total } = weights(values);
    if (!Number.isInteger(count) || count < 0 || count > 10000 || total >= 2**32) throw new RangeError("Sample outside supported range.");
    const counts = values.map(()=>0);
    if (!total) return counts;
    let x = seed >>> 0;
    const limit = Math.floor(2**32/total)*total;
    for (let i=0;i<count;i++) {
      do { x = (Math.imul(1664525,x)+1013904223) >>> 0; } while (x >= limit);
      counts[ticket(values,x%total)]++;
    }
    return counts;
  }
  function economy(initial,income,cost,rounds) {
    const rows = [{ round:0, balance:initial, spent:0, shortfall:0 }];
    for (let n=1;n<=rounds;n++) {
      const available = rows[n-1].balance+income;
      const spent = Math.min(available,cost);
      rows.push({ round:n, balance:available-spent, spent, shortfall:cost-spent });
    }
    return rows;
  }
  function benefit(investment,half) { if(![investment,half].every(Number.isFinite)||investment<0||half<=0)throw new RangeError("Invalid benefit parameters.");return 100*investment/(investment+half); }
  function effectiveHealth(investment,half,health=100) { if(![investment,half,health].every(Number.isFinite)||investment<0||half<=0||health<0)throw new RangeError("Invalid effective health parameters.");return health*(1+investment/half); }
  function stopping(speed,brake) { if(![speed,brake].every(Number.isFinite)||speed<0||brake<=0)throw new RangeError("Invalid braking parameters.");return { time:speed/brake,distance:speed*speed/(2*brake) }; }
  function directional(angle,half,distance,range) {
    const dot = Math.cos(angle*Math.PI/180), threshold = Math.cos(half*Math.PI/180);
    return { dot, threshold, angular:distance > 0 && dot >= threshold-1e-12, inRange:distance > 0 && distance <= range, eligible:distance > 0 && distance <= range && dot >= threshold-1e-12 };
  }
  function interpolate(t) { return { linear:t, smoothstep:t*t*(3-2*t) }; }

  function projection(x,y) { const q=Math.max(0,Math.min(6,x));return {q,distance:Math.hypot(x-q,y)}; }
  function falloff(d) {const f=Math.max(0,Math.min(1,1-d/8));return {linear:40*f,quadratic:40*f*f};}
  function halfLife(t,h) {if(!Number.isFinite(t)||t<0||!Number.isFinite(h)||h<=0)throw new RangeError("Expected nonnegative elapsed time and positive half-life.");return 10*2**(-t/h);}
  function approach(v,a,d) {if(![v,a,d].every(Number.isFinite)||v<0||a<=0||d<0)throw new RangeError("Invalid movement parameters.");return {required:v*v/(2*a),speed:Math.min(v,Math.sqrt(2*a*d))};}
  function clues(a,b,c) {return ["A","B","C"].filter(x=>(!a||x!=="A")&&(!b||x!=="A")&&(!c||x!=="B"));}
  function investment(n,setup,manual,verify) {if(!Number.isSafeInteger(n)||n<0||![setup,manual,verify].every(v=>Number.isFinite(v)&&v>=0))throw new RangeError("Invalid authoring inputs.");return {manual:n*(manual+verify),tool:setup*60+n*verify,breakEven:manual===0?(setup===0?0:null):Math.ceil(setup*60/manual)};}
  function threshold(s) {return {guaranteed:Number(s+6>=8),variable:(Number(s>=8)+Number(s+12>=8))/2};}
  function reinforcing(rate,n=8) {let stock=10;return Array.from({length:n+1},(_,i)=>{if(i)stock+=5+stock*rate/100;return [i,stock];});}
  function signalBench(press,buffer,delay,opening) {const t=Math.max(press,opening);return t<=6&&t<=press+buffer?{accepted:t,confirmed:t+delay}:null;}
  function missingOutcomes(completed,missing,total=20) {if(![completed,missing,total].every(Number.isSafeInteger)||completed<0||missing<0||completed+missing>total||total<=0)throw new RangeError("Invalid counts");return {known:total-missing,lower:completed/total,upper:(completed+missing)/total,completeCase:total===missing?null:completed/(total-missing)};}
  const gridEdges=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]];
  function switchStart(){return {p:0,mode:0,seals:0,actions:0};}
  function switchGoal(s){return s.p===8&&s.seals===3;}
  function switchActions(s){if(switchGoal(s))return [];return gridEdges[s.p].filter(q=>!((s.p===2||q===2)&&s.mode!==1)&&!((s.p===6||q===6)&&s.mode!==0)).map(String).concat(s.p===4?["toggle"]:[]);}
  function switchAction(s,a){if(!switchActions(s).includes(a))return s;if(a==="toggle")return {...s,mode:1-s.mode,actions:s.actions+1};const p=Number(a);return {...s,p,seals:s.seals|(p===2?1:p===6?2:0),actions:s.actions+1};}
  function switchRemaining(s){const key=x=>[x.p,x.mode,x.seals].join(":");const queue=[[s,0]],seen=new Set([key(s)]);for(let i=0;i<queue.length;i++){const [x,d]=queue[i];if(switchGoal(x))return d;for(const a of switchActions(x)){const y=switchAction(x,a),k=key(y);if(!seen.has(k)){seen.add(k);queue.push([y,d+1]);}}}return null;}
  const annexEdges=[["E","J",1,0],["J","Y",1,0],["Y","R",2,3],["J","H",2,0],["H","R",2,1],["H","S",1,0]];
  function annexStart(time=10){return {p:"E",time,energy:5,active:false,salvage:false};}
  function annexActions(s){if(s.p==="X")return [];let out=annexEdges.flatMap(([a,b,t,e])=>s.time>=t&&s.energy>=e?(s.p===a?[b]:s.p===b?[a]:[]):[]);if(s.p==="R"&&s.time>=1){if(!s.active)out.push("activate");if(s.active&&s.energy>=1)out.push("X");}if(s.p==="S"&&!s.salvage&&s.time>=1)out.push("collect");return out;}
  function annexAction(s,a){if(!annexActions(s).includes(a))return s;if(a==="activate")return {...s,time:s.time-1,active:true};if(a==="collect")return {...s,time:s.time-1,salvage:true};if(a==="X")return {...s,p:a,time:s.time-1,energy:s.energy-1};const edge=annexEdges.find(([x,y])=>(x===s.p&&y===a)||(y===s.p&&x===a));return {...s,p:a,time:s.time-edge[2],energy:s.energy-edge[3]};}
  function annexWins(s){if(s.p==="X")return {wins:1,salvageWins:Number(s.salvage)};let wins=0,salvageWins=0;for(const a of annexActions(s)){const r=annexWins(annexAction(s,a));wins+=r.wins;salvageWins+=r.salvageWins;}return {wins,salvageWins};}

  function waveTrigger(clear,scheduled,recovery){if(![clear,scheduled,recovery].every(v=>Number.isFinite(v)&&v>=0))throw new RangeError("Invalid wave timing.");return {fixed:scheduled-clear,onClear:0,hybrid:Math.max(scheduled,clear+recovery)-clear};}
  function upgradePayback(cost,base,bonus,remaining){const net=bonus*remaining-cost;return {payback:bonus>0?Math.ceil(cost/bonus):cost===0?0:null,baseline:base*remaining,upgraded:(base+bonus)*remaining-cost,net};}
  function cueBudget(hit,cue,recognition,response){if(![hit,cue,recognition,response].every(v=>Number.isFinite(v)&&v>=0))throw new RangeError("Invalid cue timing.");return {available:hit-cue,required:recognition+response,margin:hit-cue-recognition-response};}
  // All prerequisites are AND conditions. Completed facts are supplied externally.
  function questDependencies(edges,completed=[]){
    const ids=Object.keys(edges),known=new Set(completed),order=[];
    if(completed.some(id=>!Object.hasOwn(edges,id)))throw new RangeError("Unknown completed objective");
    for(const id of ids)if(edges[id].some(p=>!Object.hasOwn(edges,p)))throw new RangeError("Unknown prerequisite");
    const available=ids.filter(id=>!known.has(id)&&edges[id].every(p=>known.has(p)));
    let changed=true;while(changed){changed=false;for(const id of ids)if(!known.has(id)&&edges[id].every(p=>known.has(p))){known.add(id);order.push(id);changed=true;}}
    return {available,order,blocked:ids.filter(id=>!known.has(id))};
  }
  function resourceCapacity(initial,income,spend,cap,rounds,spendFirst=false){
    if(![initial,income,spend,cap,rounds].every(Number.isSafeInteger)||Math.min(initial,income,spend,cap,rounds)<0||initial>cap||rounds>100)throw new RangeError("Invalid resource model");
    let balance=initial;const rows=[{round:0,balance,overflow:0,spent:0,shortfall:0}];
    for(let round=1;round<=rounds;round++){let spent=0,overflow=0;
      const earn=()=>{overflow=Math.max(0,balance+income-cap);balance=Math.min(cap,balance+income);};
      const use=()=>{spent=Math.min(balance,spend);balance-=spent;};
      if(spendFirst){use();earn();}else{earn();use();}
      rows.push({round,balance,overflow,spent,shortfall:spend-spent});
    }return rows;
  }
  // Integer ticks, half-open intervals; reapplication precedes evaluation.
  function effectStacking(duration,reapply,magnitude,tick){
    if(![duration,reapply,magnitude,tick].every(Number.isSafeInteger)||duration<1||reapply<0||magnitude<0||tick<0)throw new RangeError("Invalid effect inputs");
    const first=tick<duration,second=tick>=reapply&&tick<reapply+duration;
    return {independent:magnitude*(Number(first)+Number(second)),refresh:magnitude*Number(first||second)};
  }
  function transitionPriority(stun,complete,stunFirst){
    if(stun&&complete)return stunFirst?{state:"Stunned",transferred:0}:{state:"Stunned",transferred:6};
    if(stun)return {state:"Stunned",transferred:0};
    if(complete)return {state:"Ready",transferred:6};
    return {state:"Reloading",transferred:0};
  }
  function traversalExposure(distance,speed,safeWindow){if(![distance,speed,safeWindow].every(Number.isFinite)||distance<0||speed<=0||safeWindow<0)throw new RangeError("Invalid exposure parameters.");return {exposure:distance/speed,margin:safeWindow-distance/speed,maxDistance:speed*safeWindow};}
  function branchConvergence(choices,stages){if(!Number.isSafeInteger(choices)||choices<1||!Number.isSafeInteger(stages)||stages<1||!Number.isSafeInteger(choices**stages)||!Number.isSafeInteger(choices*stages))throw new RangeError("Invalid branching parameters.");let treeScenes=0,profiles=1;for(let i=0;i<stages;i++){profiles*=choices;treeScenes+=profiles;if(!Number.isSafeInteger(treeScenes))throw new RangeError("Branching count exceeds safe integer range.");if(choices===1){treeScenes=stages;break;}}return {profiles,treeScenes,sharedScenes:stages,localVariants:choices*stages};}
  function sensorFrequency(agents,hz,speed){if(!Number.isSafeInteger(agents)||agents<0||!Number.isFinite(hz)||hz<=0||!Number.isFinite(speed)||speed<0||!Number.isFinite(agents*hz)||!Number.isFinite(1/hz)||!Number.isFinite(speed/hz))throw new RangeError("Invalid sensing parameters.");return {queries:agents*hz,interval:1/hz,distance:speed/hz};}
  function damageBreakpoints(health,damage,interval){if(![health,damage,interval].every(Number.isFinite)||health<=0||damage<=0||interval<0)throw new RangeError("Invalid damage parameters.");const hits=Math.ceil(health/damage);return {hits,time:(hits-1)*interval,overkill:hits*damage-health};}
  function cohortMix(a,b,mixA,mixB,reference){const rate=(r,w)=>(r[0]*w+r[1]*(100-w))/100;return {rawA:rate(a,mixA),rawB:rate(b,mixB),adjustedA:rate(a,reference),adjustedB:rate(b,reference)};}
  function authoringValidation(min,max,value,reference){const errors=[],warnings=[];if(min>max)errors.push("Minimum exceeds maximum");else if(value<min||value>max)errors.push("Default outside supported range");if(!reference)errors.push("Required reference missing");if(min<=max&&value>=min&&value<=max&&(value===min||value===max))warnings.push("Default at range boundary");return {errors,warnings};}
  function encounterResponses(rush,fire,area){
    const blocked={Block:rush?["Melee rush"]:[],Dodge:area?["Area denial"]:[],Retreat:fire?["Ranged fire"]:[],Interrupt:[...(fire?["Ranged fire"]:[]),...(area?["Area denial"]:[])]};
    return Object.entries(blocked).map(([action,reasons])=>({action,reasons,legal:!reasons.length}));
  }
  const progressionCosts={Mobility:2,Power:2,Bridge:2,Gate:3};
  function progressionStart(){return {budget:5,owned:[]};}
  function progressionActions(s){return Object.keys(progressionCosts).filter(k=>!s.owned.includes(k)&&progressionCosts[k]<=s.budget&&(k!=="Gate"||s.owned.includes("Mobility")||s.owned.includes("Bridge")));}
  function progressionAction(s,a){return progressionActions(s).includes(a)?{budget:s.budget-progressionCosts[a],owned:[...s.owned,a]}:s;}
  function progressionCanFinish(s){return s.owned.includes("Gate")||progressionActions(s).some(a=>progressionCanFinish(progressionAction(s,a)));}
  function transferAnswer(stage,choice){const goals=["Triangle","Circle"],choices=["Triangle","Circle"];return Number.isInteger(stage)&&stage>=0&&stage<2&&choices.includes(choice)&&choice===goals[stage];}
  function constraintPaths(keyFirst,needRest,budget,prefix=[]){
    const types=["Key","Rest","Gate"],all=[];
    if(prefix.length>3||prefix.some(x=>!types.includes(x)))return all;
    for(const a of types)for(const b of types)for(const c of types){const p=[a,b,c];if(prefix.some((x,i)=>x!==p[i]))continue;if(p.filter(x=>x==="Gate").length!==1||p[2]!=="Gate")continue;if(keyFirst&&!p.slice(0,2).includes("Key"))continue;if(needRest&&!p.slice(0,2).includes("Rest"))continue;const cost=p.reduce((s,x)=>s+(x==="Rest"?2:1),0);if(cost<=budget)all.push(p);}
    return all;
  }
  function coordination(a,b){const supported=["Hold","Cross","Wait"];if(!supported.includes(a)||!supported.includes(b))throw new RangeError("Unknown action");return {crossedA:a==="Cross"&&b==="Hold",crossedB:b==="Cross"&&a==="Hold",holders:Number(a==="Hold")+Number(b==="Hold")};}
  function playtestInterpretation(answer){return answer==="Observe recognition and execution separately";}
  function clueKnowledge(revealA,revealB){return ["A","B","C"].filter(x=>(!revealA||x!=="A")&&(!revealB||x!=="B"));}
  function actionEconomyStart(){return {ap:3,hp:4,enemy:4,near:false,guard:false,turn:1};}
  function actionEconomyActions(s){if(s.hp<=0||s.enemy<=0)return [];return [...(!s.near&&s.ap>=1?["Move"]:[]),...(s.near&&s.ap>=2?["Attack"]:[]),...(!s.guard&&s.ap>=1?["Guard"]:[]),"End turn"];}
  function actionEconomyStep(s,a){if(!actionEconomyActions(s).includes(a))return s;if(a==="Move")return {...s,near:true,ap:s.ap-1};if(a==="Attack")return {...s,ap:s.ap-2,enemy:Math.max(0,s.enemy-2)};if(a==="Guard")return {...s,ap:s.ap-1,guard:true};return {...s,ap:3,hp:Math.max(0,s.hp-(s.guard?0:2)),guard:false,turn:s.turn+1};}
  function awarenessStep(s,visible){const evidence=Math.max(0,Math.min(6,s.evidence+(visible?2:-1)));return {evidence,alert:s.alert?evidence>0:evidence>=6,tick:s.tick+1};}
  function expeditionStart(){return {depth:0,fuel:8,loot:0,banked:0,status:"Exploring"};}
  function expeditionActions(s){if(s.status!=="Exploring")return [];const actions=[];if(s.fuel>0)actions.push("Explore");if(s.fuel>=s.depth)actions.push("Return");return actions;}
  function expeditionStep(s,a){if(!expeditionActions(s).includes(a))return s;if(a==="Return"){return {...s,depth:0,fuel:s.fuel-s.depth,status:"Returned",banked:s.banked+s.loot,loot:0};}const depth=s.depth+1,fuel=s.fuel-1;return {...s,depth,fuel,loot:s.loot+depth,status:fuel<depth?"Stranded":"Exploring"};}
  function expeditionForecast(s){const actions=expeditionActions(s);return {margin:s.status==="Returned"?null:s.fuel-s.depth,nextMargin:actions.includes("Explore")?s.fuel-s.depth-2:null,returnCost:s.status==="Returned"?0:s.depth};}
  function correctiveEconomy(initial,income,target,gain,rounds){let stock=initial;return Array.from({length:rounds+1},(_,i)=>{let spend=0;if(i){spend=Math.min(stock+income,Math.max(0,income+gain*(stock-target)));stock+=income-spend;}return {round:i,stock,spend};});}
  function seasonalAllowance(attendance,carry){let bank=0,total=0;return attendance.map((played,i)=>{bank=carry?bank+10:10;const earned=played?Math.min(20,bank):0;bank-=earned;if(!carry)bank=0;total+=earned;return {week:i+1,earned,bank,total};});}
  function directorStep(s,request,cap,recovery){let active=Math.max(0,s.active-1),rest=Math.max(0,s.rest-1),spawned=false; if(s.active>0&&active===0)rest=recovery;if(request&&active<cap&&rest===0){active++;spawned=true;}return {active,rest,spawned,tick:s.tick+1};}
  function directorLifetimeStep(s,request,cap,recovery,lifetime){
    if(![cap,recovery,lifetime].every(Number.isSafeInteger)||cap<1||recovery<0||lifetime<1)throw new RangeError("Invalid director settings");
    let enemies=s.enemies.map(n=>n-1).filter(n=>n>0),rest=Math.max(0,s.rest-1),reason="No request";
    if(s.enemies.length&&!enemies.length)rest=recovery;
    if(request){if(rest>0)reason="Recovery";else if(enemies.length>=cap)reason="Capacity";else{enemies.push(lifetime);reason="Accepted";}}
    return {enemies,rest,reason,tick:s.tick+1,spawned:reason==="Accepted",active:enemies.length};
  }
  function transactionStep(s,a){if(a==="Request"&&s.phase==="Ready"&&s.balance>=2)return {...s,phase:"Pending"};if(a==="Commit"&&s.phase==="Pending")return {...s,phase:"Committed",balance:s.balance-2,grants:s.grants+1};if(a==="Cancel"&&s.phase==="Pending")return {...s,phase:"Ready"};return s;}
  function eligibleWeights(values,eligible){
    weights(values); // Validate configured weights even when a module is excluded.
    if(!Array.isArray(eligible)||eligible.length!==values.length||!eligible.every(v=>typeof v==="boolean"))throw new RangeError("Eligibility must contain one Boolean per weight.");
    const effective=values.map((w,i)=>eligible[i]?w:0);return {effective,...weights(effective)};
  }
  function cargoCapacity(tick,config={}){if(tick>=4)return [0,0];const a=config.capacityA??2,b=config.capacityB??1;return config.alternate===false||tick%2===0?[a,b]:[b,a];}
  function cargoStart(config={}){return {tick:0,a:0,b:0,waste:0,config:{capacityA:config.capacityA??2,capacityB:config.capacityB??1,alternate:config.alternate??true,minimum:config.minimum??3}};}
  function cargoStep(s,allocation){if(s.tick>=4||!Number.isInteger(allocation)||allocation<0||allocation>3)return s;const [ca,cb]=cargoCapacity(s.tick,s.config),a=Math.min(ca,allocation),b=Math.min(cb,3-allocation);return {...s,tick:s.tick+1,a:s.a+a,b:s.b+b,waste:s.waste+3-a-b};}
  function cargoGoal(s){return s.tick===4&&s.a>=s.config.minimum&&s.b>=s.config.minimum&&s.a+s.b>=8;}
  function cargoMastery(s){return cargoGoal(s)&&s.a+s.b>=11;}
  function cargoAnalysis(s){if(s.tick===4)return {wins:Number(cargoGoal(s)),mastery:Number(cargoMastery(s))};let wins=0,mastery=0;for(let i=0;i<=3;i++){const r=cargoAnalysis(cargoStep(s,i));wins+=r.wins;mastery+=r.mastery;}return {wins,mastery};}
  // The displayed patrol state applies to the next action.
  function watchStart(config={}){return {tick:0,pos:0,evidence:0,peak:0,intel:false,detected:false,config:{limit:config.limit??8,threshold:config.threshold??4,phase:config.phase??0}};}
  function watchVisible(s,pos){const phase=(s.tick+s.config.phase)%3;return (pos===1&&phase!==2)||(pos===3&&phase!==0);}
  function watchActions(s){return s.detected||s.tick>=s.config.limit||s.pos===5?[]:[...(s.pos<5?["Advance"]:[]),...(s.pos>0?["Retreat"]:[]),"Wait",...(s.pos===3&&!s.intel?["Collect"]:[])];}
  function watchStep(s,a){if(!watchActions(s).includes(a))return s;const pos=s.pos+(a==="Advance"?1:a==="Retreat"?-1:0),visible=watchVisible(s,pos),evidence=Math.max(0,s.evidence+(visible?2:-1));return {...s,tick:s.tick+1,pos,evidence,peak:Math.max(s.peak,evidence),intel:s.intel||a==="Collect",detected:evidence>=s.config.threshold};}
  function watchGoal(s){return s.pos===5&&!s.detected&&s.tick<=s.config.limit;}
  function watchMastery(s){return watchGoal(s)&&s.intel&&s.peak<=2;}
  function watchAnalysis(s){const memo=new Map();function visit(v){const key=[v.tick,v.pos,v.evidence,v.peak,v.intel,v.detected].join(',');if(memo.has(key))return memo.get(key);const actions=watchActions(v);const result=actions.length?actions.reduce((r,a)=>{const n=visit(watchStep(v,a));return {wins:r.wins+n.wins,mastery:r.mastery+n.mastery};},{wins:0,mastery:0}):{wins:Number(watchGoal(v)),mastery:Number(watchMastery(v))};memo.set(key,result);return result;}return visit(s);}
  function salvageStart(config={}){return {round:0,cash:6,rig:false,permit:false,shipped:0,config:{limit:config.limit??5,rigCost:config.rigCost??4,shipments:config.shipments??1}};}
  function salvageActions(s){if(s.round>=s.config.limit)return [];return ["Harvest",...(!s.rig&&s.cash>=s.config.rigCost?["Buy rig"]:[]),...(!s.permit&&s.cash>=3?["Buy permit"]:[]),...(s.permit&&s.cash>=2?["Ship"]:[])];}
  function salvageStep(s,a){if(!salvageActions(s).includes(a))return s;return {...s,round:s.round+1,cash:s.cash+(a==="Harvest"?(s.rig?5:2):a==="Buy rig"?-s.config.rigCost:a==="Buy permit"?-3:-2),rig:s.rig||a==="Buy rig",permit:s.permit||a==="Buy permit",shipped:s.shipped+Number(a==="Ship")};}
  function salvageGoal(s){return s.round===s.config.limit&&s.shipped>=s.config.shipments&&s.cash>=3;}
  function salvageMastery(s){return salvageGoal(s)&&s.cash>=7;}
  function salvageAnalysis(s){const actions=salvageActions(s);if(!actions.length)return {wins:Number(salvageGoal(s)),mastery:Number(salvageMastery(s))};return actions.reduce((r,a)=>{const n=salvageAnalysis(salvageStep(s,a));return {wins:r.wins+n.wins,mastery:r.mastery+n.mastery};},{wins:0,mastery:0});}
  // Circuit: each action consumes one turn, then the powered load is evaluated.
  function circuitStart(config={}){return {turn:0,feed:false,cool:false,pump:false,charge:0,trips:0,config:{limit:config.limit??6,target:config.target??3,power:config.power??2,trip:config.trip??true}};}
  function circuitActions(s){return s.turn>=s.config.limit||s.charge>=s.config.target?[]:["Toggle feed","Toggle cooling","Toggle pump","Wait"];}
  function circuitStep(s,a){if(!circuitActions(s).includes(a))return s;let feed=s.feed,cool=s.cool,pump=s.pump,charge=s.charge,trips=s.trips;if(a==="Toggle feed")feed=!feed;if(a==="Toggle cooling")cool=!cool;if(a==="Toggle pump")pump=!pump;if(feed&&pump){if(cool&&s.config.power>=2)charge++;else if(s.config.trip){feed=false;trips++;}}return {...s,turn:s.turn+1,feed,cool,pump,charge,trips};}
  function circuitGoal(s){return s.charge>=s.config.target;}
  function circuitMastery(s){return circuitGoal(s)&&s.trips===0&&s.turn<=s.config.limit-1;}
  // Both agents choose one action, resolved from the old positions simultaneously.
  function bridgeStart(config={}){return {turn:0,a:0,b:0,config:{limit:config.limit??5,latch:config.latch??true,remote:config.remote??false}};}
  function bridgeActions(s){return s.turn>=s.config.limit||(s.a===2&&s.b===2)?[]:["Advance","Hold","Wait"];}
  function bridgeStep(s,a,b){if(!bridgeActions(s).includes(a)||!bridgeActions(s).includes(b))return s;const move=(p,act,q,other)=>act!=="Advance"||p===2?p:p===0?1:(q===1&&other==="Hold")||(q===2&&(s.config.latch||(s.config.remote&&other==="Hold")))?2:p;return {...s,turn:s.turn+1,a:move(s.a,a,s.b,b),b:move(s.b,b,s.a,a)};}
  function bridgeGoal(s){return s.a===2&&s.b===2;}
  function bridgeMastery(s){return bridgeGoal(s)&&s.turn<=3;}
  function challengeCount(s,actions,step,goal,mastery){const legal=actions(s);if(!legal.length)return {wins:Number(goal(s)),mastery:Number(mastery(s))};return legal.reduce((r,a)=>{const n=challengeCount(step(s,a),actions,step,goal,mastery);return {wins:r.wins+n.wins,mastery:r.mastery+n.mastery};},{wins:0,mastery:0});}
  function circuitAnalysis(s){return challengeCount(s,circuitActions,circuitStep,circuitGoal,circuitMastery);}
  function bridgePairs(s){return bridgeActions(s).flatMap(a=>bridgeActions(s).map(b=>[a,b]));}
  function bridgeAnalysis(s){return challengeCount(s,bridgePairs,(s,p)=>bridgeStep(s,...p),bridgeGoal,bridgeMastery);}
  function workshopStart(config={}){const cap=config.cap??4,heavy=config.heavy??3,recovery=config.recovery??1;return {turn:0,enemies:[],roles:[],peak:0,recovery:0,rest:0,config:{cap,heavy,recovery,rushLife:config.rushLife??2,rangedLife:config.rangedLife??3,heavyLife:config.heavyLife??2}};}
  function workshopActions(s){return s.turn>=5?[]:["Rush","Ranged","Heavy","Rest"];}
  function workshopStep(s,a){if(!workshopActions(s).includes(a))return s;const enemies=s.enemies.map(e=>({...e,left:e.left-1})).filter(e=>e.left>0);const spec={Rush:[2,s.config.rushLife],Ranged:[1,s.config.rangedLife],Heavy:[s.config.heavy,s.config.heavyLife]}[a];if(spec)enemies.push({role:a,pressure:spec[0],left:spec[1]});const pressure=enemies.reduce((n,e)=>n+e.pressure,0);return {config:s.config,turn:s.turn+1,enemies,roles:spec?[...new Set([...s.roles,a])]:s.roles,peak:Math.max(s.peak,pressure),recovery:s.recovery+Number(pressure===0),rest:s.rest+Number(a==="Rest")};}
  function workshopGoal(s){return s.turn===5&&s.roles.length===3&&s.peak<=s.config.cap&&s.recovery>=s.config.recovery;}
  function workshopMastery(s){return workshopGoal(s)&&s.peak<=s.config.cap-1;}
  function workshopAnalysis(s){return challengeCount(s,workshopActions,workshopStep,workshopGoal,workshopMastery);}
  // Buffered freight: arrivals are credited at the beginning of the next tick.
  function freightStart(){return {tick:0,a:0,b:0,qa:0,qb:0,ta:0,tb:0,lost:0};}
  function freightStep(s,n){
    if(s.tick>=5||!Number.isInteger(n)||n<0||n>3||(s.tick===4&&n!==0))return s;
    const producing=s.tick<4, a=s.a+s.ta,b=s.b+s.tb;
    const qa=s.qa+(producing?n:0),qb=s.qb+(producing?3-n:0);
    const caps=[[1,2],[2,0],[0,2],[2,1],[0,0]][s.tick];
    const ta=Math.min(qa,caps[0]),tb=Math.min(qb,caps[1]);
    const ra=qa-ta,rb=qb-tb,lost=s.lost+Math.max(0,ra-2)+Math.max(0,rb-2);
    return {tick:s.tick+1,a,b,qa:Math.min(2,ra),qb:Math.min(2,rb),ta,tb,lost};
  }
  function freightGoal(s){return s.tick===5&&s.a>=3&&s.b>=3&&s.a+s.b>=8;}
  function freightMastery(s){return freightGoal(s)&&s.a+s.b>=10&&s.lost===0;}
  function freightAnalysis(s){return challengeCount(s,s=>s.tick>=5?[]:s.tick===4?[0]:[0,1,2,3],freightStep,freightGoal,freightMastery);}
  function workshopPlan(config,plan){let s=workshopStart(config);const trace=[];for(const action of plan){if(!workshopActions(s).includes(action))break;s=workshopStep(s,action);trace.push({action,pressure:s.enemies.reduce((n,e)=>n+e.pressure,0),enemies:s.enemies.map(e=>({...e})),peak:s.peak,recovery:s.recovery});}return {state:s,trace};}
  const branchLinks={Start:["Walkway","Cover"],Walkway:["Start","Intel","Exit"],Cover:["Start","Alcove"],Alcove:["Cover","Intel"],Intel:["Walkway","Alcove","Exit"],Exit:[]};
  function branchWatchStart(){return {tick:0,pos:"Start",evidence:0,peak:0,intel:false,detected:false};}
  function branchWatchVisible(s,p){return p==="Walkway"&&s.tick%3!==2||p==="Intel"&&s.tick%3!==0||p==="Alcove"&&s.tick%3===1;}
  function branchWatchActions(s){return s.tick>=7||s.detected||s.pos==="Exit"?[]:[...branchLinks[s.pos],"Wait",...(s.pos==="Intel"&&!s.intel?["Collect"]:[])];}
  function branchWatchStep(s,a){if(!branchWatchActions(s).includes(a))return s;const pos=a==="Wait"||a==="Collect"?s.pos:a,evidence=Math.max(0,s.evidence+(branchWatchVisible(s,pos)?2:-1));return {tick:s.tick+1,pos,evidence,peak:Math.max(s.peak,evidence),intel:s.intel||a==="Collect",detected:evidence>=4};}
  function branchWatchGoal(s){return s.pos==="Exit"&&!s.detected;}
  function branchWatchMastery(s){return branchWatchGoal(s)&&s.intel&&s.peak<=2;}
  function branchWatchAnalysis(s){return challengeCount(s,branchWatchActions,branchWatchStep,branchWatchGoal,branchWatchMastery);}
  function contractStart(){return {turn:0,cash:5,stock:0,rig:false,local:false,exported:false};}
  function contractActions(s){if(s.turn>=6)return [];return ["Harvest",...(!s.rig&&s.cash>=4?["Buy rig"]:[]),...(!s.local&&s.stock>=2&&s.turn<3?["Local contract"]:[]),...(!s.exported&&s.stock>=4&&s.cash>=2?["Export contract"]:[])];}
  function contractStep(s,a){if(!contractActions(s).includes(a))return s;return {...s,turn:s.turn+1,cash:s.cash+(a==="Buy rig"?-4:a==="Local contract"?4:a==="Export contract"?7:0),stock:s.stock+(a==="Harvest"?(s.rig?3:2):a==="Local contract"?-2:a==="Export contract"?-4:0),rig:s.rig||a==="Buy rig",local:s.local||a==="Local contract",exported:s.exported||a==="Export contract"};}
  function contractGoal(s){return s.turn===6&&(s.local||s.exported)&&s.cash>=9;}
  function contractMastery(s){return contractGoal(s)&&s.local&&s.exported&&s.cash>=12;}
  function contractAnalysis(s){return challengeCount(s,contractActions,contractStep,contractGoal,contractMastery);}
  // Allocation is a commitment for one tick; cooling is mandatory for pumping.
  function gridStart(){return {turn:0,charge:0,signal:0,heat:0,peak:0,waste:0};}
  function gridActions(s){return s.turn>=5?[]:["Pump + cooling","Signal + cooling","Pump + signal","Signal only","Idle"];}
  function gridStep(s,a){if(!gridActions(s).includes(a))return s;const pump=a==="Pump + cooling"||a==="Pump + signal",cool=a==="Pump + cooling"||a==="Signal + cooling",signal=a==="Signal + cooling"||a==="Pump + signal"||a==="Signal only";const heat=Math.max(0,s.heat+(pump?2:0)-(cool?2:1));return {...s,turn:s.turn+1,charge:s.charge+Number(pump&&heat<3),signal:s.signal+Number(signal),heat,peak:Math.max(s.peak,heat),waste:s.waste+2-Number(pump)-Number(cool)-Number(signal)};}
  function gridGoal(s){return s.turn===5&&s.charge>=2&&s.signal>=2&&s.peak<=2;}
  function gridMastery(s){return gridGoal(s)&&s.charge>=3&&s.waste===0&&s.peak<=1;}
  function gridAnalysis(s){return challengeCount(s,gridActions,gridStep,gridGoal,gridMastery);}
  // Two gates use switches on opposite sides; positions resolve simultaneously.
  function twinStart(){return {turn:0,a:0,b:0};}
  function twinActions(s){return s.turn>=7||(s.a===4&&s.b===4)?[]:["Advance","Hold","Wait"];}
  function twinStep(s,a,b){if(!twinActions(s).includes(a)||!twinActions(s).includes(b))return s;const move=(p,act,q,other)=>{if(act!=="Advance"||p===4)return p;if(p===0||p===2)return p+1;if(p===1)return q>=2||q===1&&other==="Hold"?2:p;return q===2&&other==="Hold"||q===4&&other==="Hold"?4:p;};return {...s,turn:s.turn+1,a:move(s.a,a,s.b,b),b:move(s.b,b,s.a,a)};}
  function twinGoal(s){return s.a===4&&s.b===4;}
  function twinMastery(s){return twinGoal(s)&&s.turn<=6;}
  function twinPairs(s){return twinActions(s).flatMap(a=>twinActions(s).map(b=>[a,b]));}
  function twinAnalysis(s){const memo=new Map();function visit(v){const k=v.turn+","+v.a+","+v.b;if(memo.has(k))return memo.get(k);const actions=twinPairs(v);let result;if(!actions.length)result={wins:Number(twinGoal(v)),mastery:Number(twinMastery(v))};else result=actions.reduce((r,p)=>{const n=visit(twinStep(v,...p));return {wins:r.wins+n.wins,mastery:r.mastery+n.mastery};},{wins:0,mastery:0});memo.set(k,result);return result;}return visit(s);}
  function undoStart(){return {owned:["A","B","C"],equipped:"A",previous:null,open:true,message:"Ready"};}
  function undoStep(s,a){
    if(a==="Close")return {...s,open:false,previous:null,message:"Bench closed"};
    if(!s.open)return {...s,message:"Bench closed"};
    if(a==="Undo"){if(!s.previous||!s.owned.includes(s.previous))return {...s,message:"Undo unavailable"};return {...s,equipped:s.previous,previous:null,message:"Restored previous tool"};}
    const [kind,item]=a.split(" ");if(kind==="Equip"&&s.owned.includes(item)&&item!==s.equipped)return {...s,equipped:item,previous:s.equipped,message:"Equipped "+item};
    if(kind==="Sell"&&s.owned.includes(item)&&item!==s.equipped)return {...s,owned:s.owned.filter(x=>x!==item),message:"Sold "+item};
    return {...s,message:"Action unavailable"};
  }
  function focusRestore(before,after,focused){if(after.includes(focused))return focused;const index=before.indexOf(focused);return after[Math.min(Math.max(0,index),after.length-1)]??"Empty action";}
  function workflowCost(author,repair,qa,success){const total=author+repair+qa;return {total,perCorrect:success>0?total/success:null};}
  function harborStart(threshold=2,recovery=false){if(![2,3].includes(threshold)||typeof recovery!=="boolean")throw new RangeError("Invalid Harbor Crew rules");return {threshold,recovery,present:7,contributors:0,tokens:0,outcome:"open"};}
  function harborStep(s,player,action){if(s.outcome!=="open"||!Number.isInteger(player)||player<0||player>2||!["contribute","leave"].includes(action))return s;const bit=1<<player;if(!(s.present&bit)||(action==="contribute"&&(s.contributors&bit)))return s;const next={...s};if(action==="leave")next.present&=~bit;else next.contributors|=bit;const count=mask=>[1,2,4].filter(b=>mask&b).length;if(count(next.contributors)>=s.threshold){next.outcome="complete";next.tokens=next.contributors;}else if(s.recovery&&count(next.contributors|next.present)<s.threshold)next.outcome="incomplete";return next;}
  function festivalStart(){return {day:1,revision:1,phase:"open",evidence:0,grants:[0,0,0,0,0,0]};}
  function festivalStep(s,action,account,day){
    if(action==="advance")return s.phase!=="closed"&&s.day===1?{...s,day:2}:s;
    if(action==="close")return s.phase==="closed"?s:{...s,phase:"closed"};
    if(action==="suspend")return s.phase==="open"?{...s,phase:"suspended"}:s;
    if(action==="resume")return s.phase==="suspended"?{...s,phase:"open"}:s;
    if(action==="v1"||action==="v2"){const revision=Number(action[1]);return s.phase!=="closed"&&s.revision!==revision?{...s,revision}:s;}
    if(!Number.isInteger(account)||account<0||account>2||![1,2].includes(day)||(account===2&&day===1))return s;
    const k=account*2+day-1,bit=1<<k;
    if(action==="complete"){return s.phase!=="closed"&&day===s.day&&!(s.evidence&bit)?{...s,evidence:s.evidence|bit}:s;}
    if(!(s.evidence&bit)||s.grants[k])return s;
    const ordinary=action==="claim"&&s.phase==="open"&&day===s.day,recovery=action==="recover"&&s.phase==="closed";
    if(!ordinary&&!recovery)return s;
    const grants=s.grants.slice();grants[k]=recovery?10:s.revision===2?15:10;return {...s,grants};
  }
  function festivalSummary(s){const balances=[0,1,2].map(i=>20+s.grants[i*2]+s.grants[i*2+1]);return {balances,total:balances.reduce((a,b)=>a+b,0),settled:s.grants.filter(Boolean).length,excess:s.grants.reduce((a,b)=>a+Math.max(0,b-10),0)};}
function previewStart(){return {confirmed:"A",effective:"A",phase:"idle",remaining:0};}
function previewStep(s,action){
 if(action==="restart")return {...s,effective:s.confirmed,phase:"idle",remaining:0};
 if(action==="request"&&s.phase==="idle"&&s.confirmed==="A")return {...s,phase:"applying"};
 if(s.phase==="applying"){if(action==="applied")return {...s,effective:"B",phase:"preview",remaining:15};if(action==="fail"||action==="cancel")return {...s,phase:"idle"};return s;}
 if(s.phase!=="preview")return s;
 if(action==="confirm")return {...s,confirmed:s.effective,phase:"idle",remaining:0};
 if(action==="cancel"||action==="expire"||(action==="tick"&&s.remaining===1))return {...s,effective:s.confirmed,phase:"idle",remaining:0};
 if(action==="tick")return {...s,remaining:s.remaining-1};
 return s;
}
function benchStart(immediate=false){return {immediate,screen:"List",item:0,equipped:0,choice:0};}
function benchStep(s,action){
 if(!["Next","Previous","Activate","Back"].includes(action)||s.screen==="Closed")return s;
 if(s.screen==="List"){
  if(action==="Next"||action==="Previous")return {...s,item:Math.max(0,Math.min(2,s.item+(action==="Next"?1:-1)))};
  if(action==="Activate")return {...s,screen:"Detail"};
  return {...s,screen:"Closed",item:null,choice:0};
 }
 if(s.screen==="Detail"){
  if(action==="Back")return {...s,screen:"List"};
  if(action!=="Activate"||s.item===2||s.item===s.equipped)return s;
  return s.immediate?{...s,screen:"List",equipped:s.item}:{...s,screen:"Confirm",choice:0};
 }
 if(action==="Next"||action==="Previous")return {...s,choice:action==="Next"?1:0};
 if(action==="Back"||s.choice===0)return {...s,screen:"Detail",choice:0};
 return {...s,screen:"List",equipped:s.item,choice:0};
}
function lockStart(){return {charge:2,remaining:0,unlocked:false};}
function lockStep(s,command){
 if(!["Start","Cancel","Recharge","Wait"].includes(command))throw new RangeError("Invalid lock command");
 let {charge,remaining,unlocked}=s,accepted=command==="Wait",spent=0,event=false;
 if(!unlocked){
  if(command==="Start"&&remaining===0&&charge>0){accepted=true;charge--;spent=1;remaining=2;}
  if(command==="Cancel"&&remaining>0){accepted=true;remaining=0;}
  if(command==="Recharge"&&remaining===0){accepted=true;charge=Math.min(2,charge+1);}
  if(remaining>0&&--remaining===0){unlocked=true;event=true;}
 }
 return {state:{charge,remaining,unlocked},accepted,spent,event};
}
function gateSnapshot(policy,cut){
 if(!["atomic","key-first","gate-first"].includes(policy)||![0,1,2].includes(cut))throw new RangeError("Invalid snapshot fixture");
 const key=cut===2||cut===1&&policy==="key-first"?0:1;
 const open=cut===2||cut===1&&policy==="gate-first";
 return {key,open,valid:key===Number(!open)};
}
function productionPlan(scope,engineers,audioDay){
 if(!["baseline","diagnostics","lockpicking"].includes(scope)||![1,2].includes(engineers)||![4,5,6].includes(audioDay))throw new RangeError("Invalid planning fixture");
 const tasks=[["A","Contract","Design",1,[]],["B","Core state","Engineering",2,["A"]],["C","Room placement","Level design",2,["A"]],["D","Text cues","UX",1,["A"]],["E","Audio cue","Audio",1,["B"]]];
 if(scope==="lockpicking")tasks.push(["J","Lockpicking","Engineering",2,["B","C","D"]]);
 tasks.push(["F","Integration","Engineering",1,scope==="lockpicking"?["B","C","D","J"]:["B","C","D"]]);
 if(scope==="diagnostics")tasks.push(["L","Diagnostics","Engineering",1,["B"]]);
 tasks.push(["G","Acceptance","QA",1,scope==="diagnostics"?["E","F","L"]:["E","F"]]);
 if(scope==="lockpicking")tasks.push(["K","Alternative verification","QA",1,["J","G"]]);
 tasks.push(["H","Checkpoint fix","Engineering",1,scope==="lockpicking"?["G","K"]:["G"]],["I","Retest","QA",1,["H"]]);
 const scheduled=[],byId={},usage={};for(const [id,name,owner,days,requires] of tasks){let start=Math.max(owner==="Audio"?audioDay:1,...requires.map(r=>byId[r].end+1));const capacity=owner==="Engineering"?engineers:1;while(Array.from({length:days},(_,i)=>usage[owner+":"+(start+i)]||0).some(n=>n>=capacity))start++;for(let d=start;d<start+days;d++){const key=owner+":"+d;usage[key]=(usage[key]||0)+1;}const task={id,name,owner,days,requires,start,end:start+days-1};scheduled.push(task);byId[id]=task;}
 return {tasks:scheduled,finish:byId.I.end,effort:scheduled.reduce((n,t)=>n+t.days,0)};
}
function coverageBudget(families,layouts,conditions,minutes,excluded,sampled){
 if(![families,layouts,conditions].every(n=>Number.isInteger(n)&&n>=1&&n<=8)||!Number.isInteger(minutes)||minutes<5||minutes>60||typeof excluded!=="boolean"||!Number.isInteger(sampled)||sampled<0)throw new RangeError("Invalid coverage fixture");
 const possible=families*layouts*conditions,supported=possible-(excluded?conditions:0),reviewed=Math.min(sampled,supported);
 return {possible,supported,reviewed,unreviewed:supported-reviewed,fullMinutes:supported*minutes,sampleMinutes:reviewed*minutes};
}
function readinessDecision(states,limited){
 if(!Array.isArray(states)||states.length!==4||!states.every(s=>["Pass","Fail","Not tested","Retest required"].includes(s))||typeof limited!=="boolean")throw new RangeError("Invalid readiness fixture");
 const passed=states.filter(s=>s==="Pass").length,ready=passed===4;
 return {passed,ready,decision:ready?"Ready for acceptance decision":limited&&states[0]==="Pass"&&states[1]==="Pass"?"Limited internal demonstration only":"Hold review"};
}
function foundryStart(income=3,target=16){if(![2,3].includes(income)||![16,24].includes(target))throw new RangeError("Invalid scenario");return {round:0,scrap:income,credits:0,kits:0,installed:false,income,target};}
function foundryActions(s){if(s.round>=8)return [];const a=["W"];if(s.scrap>=3)a.push("D");if(s.scrap>=4)a.push("C");if(s.kits>=1)a.push("S");if(s.scrap>=4&&s.credits>=4&&!s.installed)a.push("I");return a;}
function foundryStep(s,a){if(!foundryActions(s).includes(a))return s;const r={...s,round:s.round+1};if(a==="D"){r.scrap-=3;r.credits+=4;}if(a==="C"){r.scrap-=4;r.kits++;}if(a==="S"){r.kits--;r.credits+=7;}if(a==="I"){r.scrap-=4;r.credits-=4;r.installed=true;}if(r.round<8)r.scrap+=r.income+(r.installed?2:0);return r;}
function foundryGoal(s){return s.round===8&&s.credits>=s.target&&s.kits>=1;}
function foundryAnalysis(s){let layer=new Map([[JSON.stringify(s),{s,n:1}]]),levels=[{states:1,histories:1}];while(layer.size&&layer.values().next().value.s.round<8){const next=new Map();for(const {s,n} of layer.values())for(const a of foundryActions(s)){const v=foundryStep(s,a),k=JSON.stringify(v),old=next.get(k);if(old)old.n+=n;else next.set(k,{s:v,n});}layer=next;levels.push({states:layer.size,histories:[...layer.values()].reduce((n,v)=>n+v.n,0)});}const wins=[...layer.values()].filter(v=>foundryGoal(v.s));return {levels,winningStates:wins.length,winningHistories:wins.reduce((n,v)=>n+v.n,0),installedWinningHistories:wins.filter(v=>v.s.installed).reduce((n,v)=>n+v.n,0)};}
function refineryBatch(ore,plates,slag,requested,partial){if(![ore,plates,slag,requested].every(n=>Number.isInteger(n)&&n>=0&&n<=30)||typeof partial!=="boolean")throw new RangeError("Invalid batch fixture");const maximum=Math.min(Math.floor(ore/3),Math.floor(plates/2),slag),accepted=partial?Math.min(requested,maximum):requested<=maximum?requested:0;return {maximum,accepted,ore:ore-3*accepted,plates:2*accepted,slag:accepted};}
function rewardRecovery(rounds,threshold){if(!Number.isInteger(rounds)||rounds<1||rounds>8||!Number.isInteger(threshold)||threshold<0||threshold>64)throw new RangeError("Invalid reward fixture");let counts=[1];for(let i=0;i<rounds;i++){const next=Array(counts.length+1).fill(0);counts.forEach((n,j)=>{next[j]+=n;next[j+1]+=n;});counts=next;}const outcomes=counts.map((count,i)=>({units:i*8,probability:count/2**rounds}));return {outcomes,expected:rounds*4,reliable:rounds*4>=threshold?1:0,variable:outcomes.filter(x=>x.units>=threshold).reduce((n,x)=>n+x.probability,0)};}
function factorialContrast(a,b,c,d){if(![a,b,c,d].every(x=>Number.isInteger(x)&&x>=0&&x<=10))throw new RangeError("Expected counts out of ten");return {short:10*(c-a),long:10*(d-b),interaction:10*(d-b-c+a),combined:10*(d-a)};}
function playtestEvidence(includeIncomplete=false,group="All"){const raw=[["P01","A",true,"Yard","Independent win",0],["P02","A",false,"Hall","Independent win",1],["P03","A",false,"Hall","Assisted win",2],["P04","A",false,"Yard","Loss",2],["P05","A",true,"Hall","Independent win",0],["P06","A",false,"Yard","Loss",1],["P07","B",true,"Hall","Independent win",0],["P08","B",true,"Yard","Independent win",0],["P09","B",true,"Hall","Independent win",1],["P10","B",false,"Yard","Loss",1],["P11","B",true,"Yard","Independent win",0],["P12","B",true,"Hall","Independent win",0]];if(includeIncomplete)raw.push(["P13","B",null,null,"Incomplete",null]);if(!["All","A","B"].includes(group))throw new RangeError("Invalid group");const records=raw.filter(r=>group==="All"||r[1]===group),count=f=>records.filter(f).length,independent=count(r=>r[4]==="Independent win"),unknown=count(r=>r[4]==="Incomplete"),known=records.length-unknown;return {records,starts:records.length,independent,assisted:count(r=>r[4]==="Assisted win"),loss:count(r=>r[4]==="Loss"),unknown,correct:count(r=>r[2]===true),incorrectIndependent:count(r=>r[2]===false&&r[4]==="Independent win"),invalid:records.reduce((s,r)=>s+(r[5]??0),0),lower:independent/records.length,upper:(independent+unknown)/records.length,knownRate:known?independent/known:null};}
function telemetryFixture(duplicate=true,late=false,reverse=false){const records=[["e1",101,1,"Accepted"],["e2",101,2,"Completed"],["e3",102,1,"Accepted"],["e4",102,2,"Cancelled"],["e5",103,1,"Accepted"],["e6",104,1,"Accepted"],["e7",104,2,"Completed"]];if(duplicate)records.push(["e6",104,1,"Accepted"]);if(late)records.push(["e8",103,2,"Completed"]);if(reverse)records.reverse();const unique=new Map(records.map(r=>[r[0],r])),attempts=new Map();for(const r of unique.values()){if(!attempts.has(r[1]))attempts.set(r[1],[]);attempts.get(r[1]).push(r);}const outcomes=[...attempts].sort((a,b)=>a[0]-b[0]).map(([id,events])=>{events.sort((a,b)=>a[2]-b[2]);return {id,status:events.at(-1)[3]==="Accepted"?"Unknown":events.at(-1)[3]};});const complete=outcomes.filter(x=>x.status==="Completed").length,unknown=outcomes.filter(x=>x.status==="Unknown").length;return {records,outcomes,duplicates:records.length-unique.size,accepted:outcomes.length,complete,unknown,cancelled:outcomes.length-complete-unknown,recordedRate:complete/outcomes.length,knownRate:complete/(outcomes.length-unknown)};}
function definitionUpdate(max,current,next){if(![max,current,next].every(Number.isInteger)||max<1||max>100||current<0||current>max||next<1||next>100)throw new RangeError("Invalid durability fixture");return {newOnly:{current,max},amount:{current:Math.min(current,next),max:next},proportion:{current:current/max*next,max:next},damage:{current:Math.max(0,next-(max-current)),max:next}};}
function burstDependency(shots,interval,cooldown,afterLast){if(![shots,interval,cooldown].every(Number.isInteger)||shots<1||shots>10||interval<0||interval>20||cooldown<0||cooldown>100||typeof afterLast!=="boolean")throw new RangeError("Invalid burst fixture");const duration=(shots-1)*interval,startInterval=afterLast?duration+cooldown:cooldown,gap=startInterval-duration;return {duration,startInterval,gap,classification:gap<0?"Overlap":gap===0?"Same-time boundary":"Separated"};}
function progressionSensitivity(price,reward,cost){if(![price,reward,cost].every(Number.isInteger)||price<0||price>300||reward<0||reward>100||cost<0||cost>100)throw new RangeError("Invalid resource fixture");const net=reward-cost,runs=price===0?0:net>0?Math.ceil(price/net):null;return {net,runs,total:runs===null?null:runs*net};}
function ledgerRecoveryStart(){return {revision:4,coil:25,receipt:null};}
function ledgerRecoveryStep(s,action){if(action==="fail")return {state:s,message:"Publication failed before commit."};if(action==="conflict"&&s.receipt)return {state:s,message:"Request identity conflict."};if(action==="stale"&&s.revision!==4)return {state:s,message:"Stale base revision."};if(action==="publish"||action==="lost"||action==="retry"||action==="conflict"||action==="stale"){const id=action==="stale"?"import_02":"import_01",coil=action==="conflict"?35:30;if(s.receipt&&s.receipt.id===id)return {state:s,message:s.receipt.coil===coil?"Original result returned; no new publication.":"Request identity conflict."};if(s.revision!==4)return {state:s,message:"Stale base revision."};return {state:{revision:5,coil,receipt:{id,coil,revision:5}},message:action==="lost"?"Response lost; author must inspect or retry.":"Publication accepted."};}return {state:s,message:"Unknown action."};}
function stationStart(b=3,recovery=2,score="salvage"){if(![3,4].includes(b)||![0,1,2,3].includes(recovery)||!["salvage","energy","time"].includes(score))throw new RangeError("Invalid station configuration");return {e:6,t:5,s:0,used:[],recharged:false,phase:"Playing",b,recovery,score};}
function stationActions(s){if(s.phase!=="Playing")return [];return [["A",2,2],["B",s.b,1],["C",2,2]].filter(([id,e,t])=>!s.used.includes(id)&&s.e>=e&&s.t>=t).map(v=>v[0]).concat(!s.recharged&&s.t>=1?["Recharge"]:[],s.e>=1&&s.t>=1?["Exit"]:[],["Stop"]);}
function stationStep(s,a){if(!stationActions(s).includes(a))return s;if(a==="Stop")return {...s,phase:"Lost"};if(a==="Exit")return {...s,e:s.e-1,t:s.t-1,phase:s.s>=6?"Won":"Lost"};let v;if(a==="Recharge")v={...s,e:Math.min(6,s.e+s.recovery),t:s.t-1,recharged:true};else{const [e,t,g]=a==="A"?[2,2,2]:a==="B"?[s.b,1,3]:[2,2,4];v={...s,e:s.e-e,t:s.t-t,s:s.s+g,used:[...s.used,a]};}return stationActions(v).some(a=>a!=="Stop")?v:{...v,phase:"Lost"};}
function stationScore(s){return s.phase!=="Won"?null:s.s+(s.score==="energy"?2*s.e:s.score==="time"?3*s.t:0);}
function stationAnalysis(s){let wins=[];function visit(v,route){if(v.phase==="Won"){wins.push({route,e:v.e,t:v.t,s:v.s,score:stationScore(v)});return;}for(const a of stationActions(v))if(a!=="Stop")visit(stationStep(v,a),[...route,a]);}visit(s,[]);return wins;}
function harborRelayStart(tokens=3){if(![3,4,5].includes(tokens))throw new RangeError("Invalid token budget");return {tokens,radio:false,pump:false,shelter:false,beacon:false,departed:false};}
function harborRelayActions(s){if(s.departed)return [];if(!s.radio)return s.tokens>=1?["radio"]:[];return ["pump","shelter","beacon"].filter(k=>!s[k]&&s.tokens>=(k==="pump"?2:1)).concat("depart");}
function harborRelayStep(s,a){if(!harborRelayActions(s).includes(a))return s;if(a==="depart")return {...s,departed:true};return {...s,[a]:true,tokens:s.tokens-(a==="pump"?2:1)};}
  function restorationComparison(elapsedMs,cancelMs=null){if(!Number.isInteger(elapsedMs)||elapsedMs<0||elapsedMs>1500||cancelMs!==null&&(!Number.isInteger(cancelMs)||cancelMs<0||cancelMs>1500))throw new RangeError("Invalid comparison time");return [1200,900].map(duration=>{const canceled=cancelMs!==null&&cancelMs<=elapsedMs&&cancelMs<duration,committed=!canceled&&elapsedMs>=duration,progress=canceled?0:Math.min(elapsedMs,duration);return {duration,phase:canceled?"Ready":committed?"Restored":"Restoring",charge:committed?0:2,exit:committed,commits:committed?1:0,progress};});}
  return Object.freeze({ restorationComparison,stationStart,stationActions,stationStep,stationScore,stationAnalysis,harborRelayStart,harborRelayActions,harborRelayStep,definitionUpdate,burstDependency,progressionSensitivity,ledgerRecoveryStart,ledgerRecoveryStep,factorialContrast,playtestEvidence,telemetryFixture,foundryStart,foundryActions,foundryStep,foundryGoal,foundryAnalysis,refineryBatch,rewardRecovery,productionPlan,coverageBudget,readinessDecision,lockStart,lockStep,gateSnapshot,previewStart,previewStep,benchStart,benchStep,festivalStart,festivalStep,festivalSummary,harborStart,harborStep,undoStart,undoStep,focusRestore,workflowCost,gridStart,gridActions,gridStep,gridGoal,gridMastery,gridAnalysis,twinStart,twinActions,twinStep,twinGoal,twinMastery,twinAnalysis,branchWatchStart,branchWatchVisible,branchWatchActions,branchWatchStep,branchWatchGoal,branchWatchMastery,branchWatchAnalysis,contractStart,contractActions,contractStep,contractGoal,contractMastery,contractAnalysis,freightStart,freightStep,freightGoal,freightMastery,freightAnalysis,workshopPlan,workshopStart,workshopActions,workshopStep,workshopGoal,workshopMastery,workshopAnalysis,circuitStart,circuitActions,circuitStep,circuitGoal,circuitMastery,circuitAnalysis,bridgeStart,bridgeActions,bridgeStep,bridgeGoal,bridgeMastery,bridgeAnalysis,cargoCapacity,watchVisible,watchStart,watchActions,watchStep,watchGoal,watchMastery,watchAnalysis,salvageStart,salvageActions,salvageStep,salvageGoal,salvageMastery,salvageAnalysis,cargoStart,cargoStep,cargoGoal,cargoMastery,cargoAnalysis,actionEconomyStart,actionEconomyActions,actionEconomyStep,awarenessStep,expeditionStart,expeditionActions,expeditionStep,expeditionForecast,correctiveEconomy,seasonalAllowance,directorStep,directorLifetimeStep,transactionStep,eligibleWeights,encounterResponses,progressionStart,progressionActions,progressionAction,progressionCanFinish,transferAnswer,constraintPaths,coordination,playtestInterpretation,clueKnowledge,traversalExposure,branchConvergence,sensorFrequency,damageBreakpoints,cohortMix,authoringValidation,questDependencies,resourceCapacity,effectStacking,transitionPriority,waveTrigger,upgradePayback,cueBudget,projection,falloff,halfLife,approach,clues,investment,threshold,reinforcing,signalBench,missingOutcomes,switchStart,switchGoal,switchActions,switchAction,switchRemaining,annexStart,annexActions,annexAction,annexWins,labs,places,names,routeStart,routeAction,shortestRoute,relayStart,relayAction,attackPhase,weights,ticket,sample,economy,benefit,effectiveHealth,stopping,directional,interpolate });
});
