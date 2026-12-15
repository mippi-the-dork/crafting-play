import { describe, expect, it } from "vitest";
import MarkdownIt from "markdown-it";
import models from "../site/scripts/play-lab-models.js";
import plugin from "./playLabPlugin.js";

const M = models;
describe("Interactive lesson registry", () => {
  const md = new MarkdownIt().use(plugin);
  it.each(Object.keys(M.labs))("renders registered lesson %s", id => {
    const html = md.render("\x60\x60\x60play-lab\n"+id+"\n\x60\x60\x60");
    expect(html).toContain('data-play-lab="'+id+'"');
    expect(html).toContain('class="cp-lab-fallback"');
    expect(html).toContain("use the written example in this section");
  });
  it.each(["unknown","__proto__",'<img onerror="alert(1)">'])("rejects invalid ID %s", id => {
    expect(()=>md.render("\x60\x60\x60play-lab\n"+id+"\n\x60\x60\x60")).toThrow("Unknown play-lab");
  });
  it("preserves ordinary fences",()=>expect(md.render("\x60\x60\x60markdown\n# Title\n\x60\x60\x60")).toContain('class="language-markdown"'));
});
describe("Signal Crossing routes",()=>{
  it.each([[1,false,6],[2,false,4],[1,true,7],[2,true,4]])("matches route for %s charge, shortcut %s",(charge,cost,length)=>{
    const start=M.routeStart(charge);
    const path=M.shortestRoute(start,cost);
    expect(path).toHaveLength(length);
    let s=start;for(const action of path)s=M.routeAction(s,action,cost).state;
    expect(s.place).toBe("E");expect(s.restored).toBe(true);expect(s.actions).toBe(length);
  });
  it("rejects invalid actions without mutation",()=>{
    const s={place:"R",charge:1,restored:false,actions:2};
    for(const action of ["restore","E","C","recharge"])expect(M.routeAction(s,action).state).toEqual(s);
  });
  it("charges in both directions and rejects zero",()=>{
    expect(M.routeAction({place:"W",charge:2,restored:false,actions:0},"R",true).state.charge).toBe(1);
    expect(M.routeAction({place:"R",charge:1,restored:false,actions:0},"W",true).state.charge).toBe(0);
    expect(M.routeAction({place:"R",charge:0,restored:false,actions:0},"W",true).state.place).toBe("R");
  });
  it("all reachable states have a path to completion",()=>{
    for(const start of [M.routeStart(1),M.routeStart(2)])for(const cost of [false,true]){
      const queue=[start],seen=new Set();
      while(queue.length){
        const s=queue.shift(),k=[s.place,s.charge,s.restored].join(":");
        if(seen.has(k))continue;seen.add(k);
        expect(M.shortestRoute(s,cost)).not.toBeNull();
        expect(s.charge).toBeGreaterThanOrEqual(0);expect(s.charge).toBeLessThanOrEqual(2);
        for(const a of [...M.places[s.place],"restore","recharge"])queue.push(M.routeAction(s,a,cost).state);
      }
    }
  });
});
describe("Relay restoration",()=>{
  const act=(s,a)=>M.relayAction(s,a).state;
  const ready=M.relayStart(2), restoring=act(ready,"start");
  it("rejects low charge",()=>expect(act(M.relayStart(1),"start")).toEqual(M.relayStart(1)));
  it("recharges before attempt",()=>expect(act(M.relayStart(1),"recharge")).toEqual(ready));
  it("accepts without spending",()=>expect(restoring).toEqual({phase:"Restoring",charge:2,elapsed:0,commits:0}));
  it("does not restart duplicate start",()=>{const s=act(restoring,"step");expect(act(s,"start")).toEqual(s);});
  it.each(["cancel","leave"])("cancels via %s without spend",a=>expect(act(act(restoring,"step"),a)).toEqual(ready));
  it("commits exactly once after four steps",()=>{
    let s=restoring;for(let i=0;i<3;i++){s=act(s,"step");expect(s.charge).toBe(2);expect(s.commits).toBe(0);}
    s=act(s,"step");expect(s).toEqual({phase:"Restored",charge:0,elapsed:4,commits:1});
    for(const a of ["start","step","recharge","leave"])expect(act(s,a)).toEqual(s);
  });
});
describe("Attack timing",()=>{
  it.each([[0,"Windup"],[599,"Windup"],[600,"Active hit"],[799,"Active hit"],[800,"Recovery"],[1299,"Recovery"],[1300,"Complete"]])("phase at %s ms",(t,phase)=>expect(M.attackPhase(600,200,500,t).phase).toBe(phase));
});
describe("Weighted rewards",()=>{
  it("computes normalized probabilities",()=>expect(M.weights([6,3,1])).toEqual({total:10,probabilities:[.6,.3,.1]}));
  it("handles all zero",()=>{expect(M.weights([0,0,0]).probabilities).toEqual([0,0,0]);expect(M.ticket([0,0,0],0)).toBe(-1);expect(M.sample([0,0,0],100,1)).toEqual([0,0,0]);});
  it.each([[-1,2],[.5,1],[NaN,1]])("rejects invalid weights %s %s",(...v)=>expect(()=>M.weights(v)).toThrow());
  it("covers exact integer tickets",()=>expect(Array.from({length:10},(_,i)=>M.ticket([6,3,1],i))).toEqual([0,0,0,0,0,0,1,1,1,2]));
  it("never selects zero-weight reward",()=>expect(M.sample([0,8,0],100,2)).toEqual([0,100,0]));
  it("same seed returns same counts; all draws accounted for",()=>{
    const a=M.sample([6,3,1],100,5);expect(a).toEqual(M.sample([6,3,1],100,5));expect(a.reduce((x,y)=>x+y,0)).toBe(100);
  });
});
describe("Economy balance",()=>{
  it("models a surplus",()=>expect(M.economy(20,12,10,10).at(-1).balance).toBe(40));
  it("clamps spending to available resources and records unfilled demand",()=>expect(M.economy(3,1,10,1).at(-1)).toEqual({round:1,balance:0,spent:4,shortfall:6}));
  it("preserves accounting across varied rounds",()=>{
    for(const initial of [0,10,100])for(const income of [0,5,10])for(const cost of [0,5,20]){
      const rows=M.economy(initial,income,cost,20);
      expect(rows.at(-1).balance+rows.reduce((a,b)=>a+b.spent,0)).toBe(initial+20*income);
      expect(rows.every(r=>r.balance>=0&&r.spent+r.shortfall===(r.round?cost:0))).toBe(true);
    }
  });
});
describe("Growth, motion and directional models",()=>{
  it.each([[0,0],[50,50],[100,100*100/150],[150,75],[200,80]])("benefit at %s", (x,b)=>expect(M.benefit(x,50)).toBeCloseTo(b));
  it("effective health is linear under the stated reduction rule",()=>expect(M.effectiveHealth(100,50)).toBe(300));
  it("matches stopping example",()=>expect(M.stopping(4,10)).toEqual({time:.4,distance:.8}));
  it("doubling speed quadruples distance",()=>expect(M.stopping(8,10).distance).toBeCloseTo(4*M.stopping(4,10).distance));
  it.each([[45,45,5,6,true],[50,45,5,6,false],[-45,45,6,6,true],[0,45,7,6,false],[0,45,0,6,false],[180,90,3,6,false]])("angle %s half %s distance %s range %s",(a,h,d,r,e)=>expect(M.directional(a,h,d,r).eligible).toBe(e));
  it.each([[0,0],[.25,.15625],[.5,.5],[.75,.84375],[1,1]])("smoothstep at %s",(t,y)=>expect(M.interpolate(t)).toEqual({linear:t,smoothstep:y}));
});

describe("Expanded educational models",()=>{
  it.each([[-2,0,0,2],[4,3,4,3],[8,1,6,Math.sqrt(5)]])("projects %s,%s",(x,y,q,d)=>{expect(M.projection(x,y).q).toBe(q);expect(M.projection(x,y).distance).toBeCloseTo(d);});
  it.each([[0,40,40],[2,30,22.5],[4,20,10],[6,10,2.5],[8,0,0]])("falloff at %s",(d,a,b)=>expect(M.falloff(d)).toEqual({linear:a,quadratic:b}));
  it("half-life and approach",()=>{expect(M.halfLife(1,.5)).toBe(2.5);expect(M.approach(6,4,3)).toEqual({required:4.5,speed:Math.sqrt(24)});});
  it("clue redundancy",()=>{expect(M.clues(true,false,false)).toEqual(["B","C"]);expect(M.clues(true,true,false)).toEqual(["B","C"]);expect(M.clues(true,true,true)).toEqual(["C"]);});
  it("break-even",()=>{expect(M.investment(30,4,8,3)).toEqual({manual:330,tool:330,breakEven:30});});
  it.each([[0,0,.5],[2,1,.5],[8,1,1]])("reward threshold %s",(s,g,v)=>expect(M.threshold(s)).toEqual({guaranteed:g,variable:v}));
  it("reinforcing stock",()=>{expect(M.reinforcing(0).at(-1)[1]).toBe(50);expect(M.reinforcing(10,4).at(-1)[1]).toBeCloseTo(37.846);});
  it("enumerates timing windows",()=>{for(const opening of [4,5])for(const buffer of [0,3])for(const delay of [0,2])for(let p=0;p<=8;p++){const r=M.signalBench(p,buffer,delay,opening);const expected=p>=opening-buffer&&p<=6;expect(Boolean(r)).toBe(expected);if(r)expect(r.confirmed-r.accepted).toBe(delay);}});
  it("handles missing observations",()=>{const r=M.missingOutcomes(12,3);expect(r.lower).toBe(.6);expect(r.upper).toBe(.75);expect(r.completeCase).toBeCloseTo(12/17);expect(M.missingOutcomes(0,20).completeCase).toBeNull();expect(()=>M.missingOutcomes(12,9)).toThrow();});
  it("switchyard original route and detour",()=>{let s=M.switchStart();expect(M.switchRemaining(s)).toBe(9);expect(M.switchAction(s,"2")).toBe(s);for(const a of ["3","6","7","4"])s=M.switchAction(s,a);expect(M.switchRemaining(s)).toBe(5);expect(M.switchRemaining(M.switchAction(s,"3"))).toBe(6);for(const a of ["toggle","5","2","5","8"])s=M.switchAction(s,a);expect(M.switchGoal(s)).toBe(true);expect(s.actions).toBe(9);expect(M.switchActions(s)).toEqual([]);});
  it.each([[5,0,0],[6,1,0],[7,2,0],[8,4,0],[9,7,0],[10,13,1]])("annex budget %s",(t,w,s)=>expect(M.annexWins(M.annexStart(t))).toEqual({wins:w,salvageWins:s}));
  it("annex exact cost salvage route",()=>{let s=M.annexStart();expect(M.annexAction(s,"X")).toBe(s);for(const a of ["J","H","S","collect","H","R","activate","X"])s=M.annexAction(s,a);expect(s).toEqual({p:"X",time:0,energy:3,active:true,salvage:true});expect(M.annexActions(s)).toEqual([]);});
});

describe("Mathematical domains and boundaries",()=>{
  it.each([[0,0],[-1,1],[1,-1],[NaN,1],[1,Infinity]])("rejects undefined smoothing %s %s",(t,h)=>expect(()=>M.halfLife(t,h)).toThrow());
  it.each([[0,1,0],[6,4,0],[6,4,4.5],[6,4,8]])("checks movement limits %s %s %s",(v,a,d)=>{const r=M.approach(v,a,d);expect(r.speed).toBeCloseTo(Math.min(v,Math.sqrt(2*a*d)));});
  it("rejects invalid movement and braking",()=>{for(const p of [[6,0,3],[-1,4,3],[6,4,-1],[Infinity,4,3]])expect(()=>M.approach(...p)).toThrow();expect(()=>M.stopping(4,0)).toThrow();expect(M.stopping(0,4)).toEqual({time:0,distance:0});});
  it("rejects invalid saturation domains",()=>{expect(()=>M.benefit(0,0)).toThrow();expect(()=>M.effectiveHealth(100,0)).toThrow();expect(M.benefit(0,50)).toBe(0);});
  it("handles zero savings without dividing by zero",()=>{expect(M.investment(10,4,0,3).breakEven).toBeNull();expect(M.investment(10,0,0,3).breakEven).toBe(0);expect(()=>M.investment(1.5,4,8,3)).toThrow();});
  it("rejects noninteger or nonfinite observation counts",()=>{for(const p of [[1.5,2,20],[1,NaN,20],[1,2,Infinity],[1,2,0]])expect(()=>M.missingOutcomes(...p)).toThrow();});
});

describe("Timing and investment comparisons",()=>{
  it.each([[6,10,2,4,4],[10,10,2,0,2],[14,10,2,-4,2]])("compares wave triggers", (c,s,r,f,h)=>expect(M.waveTrigger(c,s,r)).toEqual({fixed:f,onClear:0,hybrid:h}));
  it("compares upgrade horizon",()=>{expect(M.upgradePayback(30,5,3,8)).toEqual({payback:10,baseline:40,upgraded:34,net:-6});expect(M.upgradePayback(30,5,3,10).net).toBe(0);expect(M.upgradePayback(30,5,0,10).payback).toBeNull();});
  it("compares cue boundaries",()=>{expect(M.cueBudget(700,250,200,200)).toEqual({available:450,required:400,margin:50});expect(M.cueBudget(600,200,200,200).margin).toBe(0);expect(M.cueBudget(300,400,100,100).margin).toBe(-300);});
});

describe("Interactive rule comparisons",()=>{
  it("finds circular prerequisites and permits seeded facts",()=>{const g={Key:["Power"],Power:["Key"],Exit:["Key","Power"]};expect(M.questDependencies(g)).toEqual({available:[],order:[],blocked:["Key","Power","Exit"]});expect(M.questDependencies(g,["Key"])).toEqual({available:["Power"],order:["Power","Exit"],blocked:[]});});
  it("rejects unknown prerequisites",()=>expect(()=>M.questDependencies({Exit:["Missing"]})).toThrow());
  it("distinguishes spending order and reconciles the ledger",()=>{for(const first of [false,true])for(const cap of [1,10,20]){const r=M.resourceCapacity(0,8,6,cap,8,first);expect(r.at(-1).balance+r.reduce((a,x)=>a+x.overflow+x.spent,0)).toBe(64);expect(r.every(x=>x.balance>=0&&x.balance<=cap)).toBe(true);}});
  it("tracks lost income and unmet spending separately",()=>{expect(M.resourceCapacity(0,8,6,5,1).at(-1)).toEqual({round:1,balance:0,overflow:3,spent:5,shortfall:1});expect(M.resourceCapacity(0,8,6,5,1,true).at(-1)).toEqual({round:1,balance:5,overflow:3,spent:0,shortfall:6});});
  it("checks effect intervals at start, overlap and expiry",()=>{for(const [t,a,b] of [[0,2,2],[3,4,2],[5,2,2],[8,0,0]])expect(M.effectStacking(5,3,2,t)).toEqual({independent:a,refresh:b});});
  it("checks coincident and separated applications",()=>{expect(M.effectStacking(5,0,2,0)).toEqual({independent:4,refresh:2});expect(M.effectStacking(5,8,2,6)).toEqual({independent:0,refresh:0});});
  it("checks competing transitions",()=>{for(const priority of [false,true])for(const stun of [false,true])for(const complete of [false,true]){const v=M.transitionPriority(stun,complete,priority);expect(v.state).toBe(stun?"Stunned":complete?"Ready":"Reloading");expect(v.transferred).toBe(complete&&(!stun||!priority)?6:0);}});
});

describe("Cross-discipline comparison models",()=>{
  it("calculates exposure at constant speed",()=>{expect(M.traversalExposure(12,4,2.5)).toEqual({exposure:3,margin:-.5,maxDistance:10});expect(M.traversalExposure(10,4,2.5).margin).toBe(0);});
  it("counts full trees separately from shared scenes",()=>{expect(M.branchConvergence(2,4)).toEqual({profiles:16,treeScenes:30,sharedScenes:4,localVariants:8});expect(M.branchConvergence(3,1).treeScenes).toBe(3);});
  it("calculates workload and ideal sampling bound",()=>{expect(M.sensorFrequency(120,10,6)).toEqual({queries:1200,interval:.1,distance:.6});expect(M.sensorFrequency(120,20,6).distance).toBe(.3);});
  it("checks damage breakpoints",()=>{expect(M.damageBreakpoints(60,19,.5)).toEqual({hits:4,time:1.5,overkill:16});expect(M.damageBreakpoints(60,20,.5)).toEqual({hits:3,time:1,overkill:0});});
  it("standardizes cohort composition",()=>{expect(M.cohortMix([80,20],[90,30],80,20,50)).toEqual({rawA:68,rawB:42,adjustedA:50,adjustedB:60});});
  it("separates errors and warnings",()=>{expect(M.authoringValidation(3,12,8,true)).toEqual({errors:[],warnings:[]});expect(M.authoringValidation(12,3,8,false).errors).toHaveLength(2);expect(M.authoringValidation(3,12,3,true).warnings).toHaveLength(1);expect(M.authoringValidation(3,12,13,true).errors).toHaveLength(1);});
});

describe("Decision and consequence labs",()=>{
 it("combines response restrictions",()=>{expect(M.encounterResponses(true,true,true).filter(x=>x.legal)).toHaveLength(0);expect(M.encounterResponses(false,false,false).filter(x=>x.legal)).toHaveLength(4);});
 it("finds progression dead ends and valid routes",()=>{const s=M.progressionStart();expect(M.progressionCanFinish(s)).toBe(true);expect(M.progressionAction(s,"Gate")).toBe(s);expect(M.progressionCanFinish(M.progressionAction(s,"Power"))).toBe(false);expect(M.progressionAction(M.progressionAction(s,"Mobility"),"Gate")).toEqual({budget:0,owned:["Mobility","Gate"]});});
 it("distinguishes guided from transfer targets",()=>{expect(M.transferAnswer(0,"Triangle")).toBe(true);expect(M.transferAnswer(1,"Triangle")).toBe(false);expect(M.transferAnswer(1,"Circle")).toBe(true);});
 it("enumerates constraint completions and impossible prefixes",()=>{expect(M.constraintPaths(true,true,4)).toEqual([["Key","Rest","Gate"],["Rest","Key","Gate"]]);expect(M.constraintPaths(true,true,3)).toEqual([]);expect(M.constraintPaths(true,true,4,["Gate"])).toEqual([]);});
 it("requires a cooperating holder",()=>{for(const a of ["Hold","Cross","Wait"])for(const b of ["Hold","Cross","Wait"]){const r=M.coordination(a,b);expect(r.crossedA).toBe(a==="Cross"&&b==="Hold");expect(r.crossedB).toBe(b==="Cross"&&a==="Hold");}});
 it("identifies an investigation rather than a premature fix",()=>expect(M.playtestInterpretation("Observe recognition and execution separately")).toBe(true));
 it("separates known facts from candidate answers",()=>{expect(M.clueKnowledge(false,false)).toEqual(["A","B","C"]);expect(M.clueKnowledge(true,true)).toEqual(["C"]);});
});

describe("Multi-step simulation fixtures",()=>{
 it("resolves action economy and terminal victory",()=>{let s=M.actionEconomyStart();for(const a of ["Move","Attack","End turn","Attack"])s=M.actionEconomyStep(s,a);expect(s.enemy).toBe(0);expect(s.hp).toBe(2);expect(M.actionEconomyActions(s)).toEqual([]);});
 it("retains awareness until evidence reaches zero",()=>{let s={evidence:0,alert:false,tick:0};for(let i=0;i<3;i++)s=M.awarenessStep(s,true);expect(s.alert).toBe(true);for(let i=0;i<5;i++)s=M.awarenessStep(s,false);expect(s.alert).toBe(true);expect(M.awarenessStep(s,false).alert).toBe(false);});
 it("enforces expedition return fuel",()=>{let s={depth:0,fuel:8,loot:0,banked:0,status:"Exploring"};for(let i=0;i<4;i++)s=M.expeditionStep(s,"Explore");expect(M.expeditionStep(s,"Return").banked).toBe(10);expect(M.expeditionStep(s,"Explore").status).toBe("Stranded");});
 it("converges under moderate correction",()=>{const r=M.correctiveEconomy(60,10,30,.5,10);expect(Math.abs(r.at(-1).stock-30)).toBeLessThan(1);expect(M.correctiveEconomy(60,10,30,0,10).at(-1).stock).toBe(60);});
 it("compares expiring and accumulated allowance",()=>{expect(M.seasonalAllowance([true,false,true,true],false).at(-1).total).toBe(30);expect(M.seasonalAllowance([true,false,true,true],true).at(-1).total).toBe(40);});
 it("enforces director recovery",()=>{let s={active:0,rest:0,spawned:false,tick:0};s=M.directorStep(s,true,2,2);expect(s.spawned).toBe(true);s=M.directorStep(s,true,2,2);expect(s.spawned).toBe(false);expect(s.rest).toBe(2);s=M.directorStep(s,true,2,2);expect(s.spawned).toBe(false);expect(M.directorStep(s,true,2,2).spawned).toBe(true);});
 it("commits a transaction exactly once",()=>{let s={phase:"Ready",balance:4,grants:0};for(const a of ["Request","Request","Cancel","Request","Commit","Commit","Request"])s=M.transactionStep(s,a);expect(s).toEqual({phase:"Committed",balance:2,grants:1});});
 it("renormalizes only eligible weights",()=>{expect(M.eligibleWeights([6,3,1],[false,true,true]).probabilities).toEqual([0,.75,.25]);expect(M.eligibleWeights([6,3,1],[false,false,false]).total).toBe(0);});
});

describe("Director lifetime and capacity",()=>{
 it("blocks requests at capacity and permits them after expiry",()=>{let s={enemies:[],rest:0,tick:0};s=M.directorLifetimeStep(s,true,2,2,4);s=M.directorLifetimeStep(s,true,2,2,4);expect(s.active).toBe(2);s=M.directorLifetimeStep(s,true,2,2,4);expect(s.reason).toBe("Capacity");s=M.directorLifetimeStep(s,true,2,2,4);expect(s.reason).toBe("Capacity");s=M.directorLifetimeStep(s,true,2,2,4);expect(s.reason).toBe("Accepted");});
 it("starts recovery only when the last enemy expires",()=>{let s=M.directorLifetimeStep({enemies:[],rest:0,tick:0},true,2,2,1);s=M.directorLifetimeStep(s,true,2,2,1);expect(s.reason).toBe("Recovery");expect(s.rest).toBe(2);s=M.directorLifetimeStep(s,true,2,2,1);expect(s.reason).toBe("Recovery");expect(M.directorLifetimeStep(s,true,2,2,1).reason).toBe("Accepted");});
});

describe("Playable challenges",()=>{
it("enumerates cargo allocations",()=>expect(M.cargoAnalysis(M.cargoStart())).toEqual({"wins":147,"mastery":9}));
it("conserves cargo and rejects invalid or terminal allocations",()=>{let s=M.cargoStart();expect(M.cargoStep(s,4)).toBe(s);for(const a of [2,1,2,1])s=M.cargoStep(s,a);expect(s.a+s.b+s.waste).toBe(12);expect(M.cargoMastery(s)).toBe(true);expect(M.cargoStep(s,2)).toBe(s);});
it("enumerates Watchtower and verifies mastery",()=>{expect(M.watchAnalysis(M.watchStart())).toEqual({"wins":58,"mastery":4});let s=M.watchStart();for(const a of ["Advance","Advance","Wait","Advance","Collect","Advance","Advance"])s=M.watchStep(s,a);expect(M.watchMastery(s)).toBe(true);expect(M.watchStep(s,"Wait")).toBe(s);});
it("enumerates Salvage Station and verifies mastery",()=>{expect(M.salvageAnalysis(M.salvageStart())).toEqual({"wins":26,"mastery":13});let s=M.salvageStart();expect(M.salvageStep(s,"Ship")).toBe(s);for(const a of ["Harvest","Harvest","Harvest","Buy permit","Ship"])s=M.salvageStep(s,a);expect(M.salvageMastery(s)).toBe(true);expect(M.salvageStep(s,"Harvest")).toBe(s);});
});

describe("Circuit Works and Signal Bridge",()=>{it("counts circuit continuations",()=>expect(M.circuitAnalysis(M.circuitStart())).toEqual({"wins":34,"mastery":4}));it("charges without overload",()=>{let s=M.circuitStart();for(const a of ["Toggle cooling","Toggle feed","Toggle pump","Wait","Wait"])s=M.circuitStep(s,a);expect(M.circuitMastery(s)).toBe(true);});it("trips without cooling",()=>{let s=M.circuitStep(M.circuitStart(),"Toggle feed");s=M.circuitStep(s,"Toggle pump");expect(s.feed).toBe(false);expect(s.trips).toBe(1);expect(s.charge).toBe(0);});it("counts bridge continuations",()=>expect(M.bridgeAnalysis(M.bridgeStart())).toEqual({"wins":3006,"mastery":6}));it("requires complementary actions before the latch opens",()=>{let s=M.bridgeStep(M.bridgeStart(),"Advance","Advance");expect(M.bridgeStep(s,"Advance","Advance")).toMatchObject({turn:2,a:1,b:1});s=M.bridgeStep(s,"Hold","Advance");s=M.bridgeStep(s,"Advance","Wait");expect(M.bridgeMastery(s)).toBe(true);});});

describe("Encounter Workshop",()=>{it("enumerates the full five-beat space",()=>expect(M.workshopAnalysis(M.workshopStart())).toEqual({"wins":24,"mastery":6}));it("achieves mastery",()=>{let s=M.workshopStart();for(const a of ["Ranged","Rush","Rest","Rest","Heavy"])s=M.workshopStep(s,a);expect(M.workshopMastery(s)).toBe(true);expect(M.workshopStep(s,"Rest")).toBe(s);});it("counts overlapping pressure and expires threats",()=>{let s=M.workshopStep(M.workshopStart(),"Heavy");s=M.workshopStep(s,"Rush");expect(s.peak).toBe(5);s=M.workshopStep(s,"Rest");expect(s.enemies.map(e=>e.role)).toEqual(["Rush"]);});});

describe("Workshop rule variants",()=>{it("detects an impossible pressure budget",()=>expect(M.workshopAnalysis(M.workshopStart({cap:2}))).toEqual({wins:0,mastery:0}));it("retains selected rules across turns",()=>{const s=M.workshopStep(M.workshopStart({heavy:1,cap:5,recovery:0}),"Heavy");expect(s.enemies[0].pressure).toBe(1);expect(s.config).toMatchObject({heavy:1,cap:5,recovery:0});});});

describe("Playable rule experiments",()=>{it("preserves cargo conservation and detects insufficient mastery capacity",()=>{let s=M.cargoStart({capacityA:1,capacityB:1});expect(M.cargoAnalysis(s)).toEqual({"wins":16,"mastery":0});for(let i=0;i<4;i++)s=M.cargoStep(s,2);expect(s.a+s.b+s.waste).toBe(12);});it("honors the patrol phase and short deadline",()=>{expect(M.watchAnalysis(M.watchStart({limit:4}))).toEqual({wins:0,mastery:0});expect(M.watchVisible(M.watchStart({phase:2}),1)).toBe(false);});it("honors altered investment and contract constraints",()=>{const s=M.salvageStart({rigCost:7,limit:3,shipments:3});expect(M.salvageActions(s)).not.toContain("Buy rig");expect(M.salvageAnalysis(s)).toEqual({wins:0,mastery:0});expect(M.salvageAnalysis(M.salvageStart({limit:6}))).toEqual({"wins":83,"mastery":30});});});

describe("Systemic rule experiments",()=>{it("detects insufficient circuit power",()=>expect(M.circuitAnalysis(M.circuitStart({power:1}))).toEqual({wins:0,mastery:0}));it("stalls unsafe load without a trip when configured",()=>{let s=M.circuitStart({trip:false});s=M.circuitStep(s,"Toggle feed");s=M.circuitStep(s,"Toggle pump");expect(s.feed).toBe(true);expect(s.trips).toBe(0);expect(s.charge).toBe(0);});it("requires a recoverable bridge dependency",()=>{expect(M.bridgeAnalysis(M.bridgeStart({latch:false}))).toEqual({wins:0,mastery:0});let s=M.bridgeStart({latch:false,remote:true});for(const [a,b] of [["Advance","Advance"],["Hold","Advance"],["Advance","Hold"]])s=M.bridgeStep(s,a,b);expect(M.bridgeMastery(s)).toBe(true);});it("honors edited threat lifetimes",()=>{let s=M.workshopStart({rushLife:1});s=M.workshopStep(s,"Rush");s=M.workshopStep(s,"Rest");expect(s.enemies).toEqual([]);expect(s.recovery).toBe(1);expect(M.workshopAnalysis(M.workshopStart({rushLife:1,rangedLife:1,heavyLife:1}))).toEqual({"wins":240,"mastery":240});});});

describe("Buffered freight and encounter planning",()=>{it("enumerates buffered freight and conserves cargo",()=>{expect(M.freightAnalysis(M.freightStart())).toEqual({"wins":197,"mastery":14});let s=M.freightStart();for(const n of [1,2,0,2,0]){s=M.freightStep(s,n);expect(s.a+s.b+s.qa+s.qb+s.ta+s.tb+s.lost).toBe(Math.min(s.tick,4)*3);}expect(M.freightMastery(s)).toBe(true);});it("credits arrivals one tick after launch",()=>{const s=M.freightStep(M.freightStart(),1);expect(s.a+s.b).toBe(0);expect(s.ta+s.tb).toBe(3);expect(M.freightStep(s,1).a+M.freightStep(s,1).b).toBe(3);});it("replays edited encounter plans without stale threats",()=>{const a=M.workshopPlan({},["Heavy","Rush","Rest"]);expect(a.state.peak).toBe(5);const b=M.workshopPlan({},["Rest","Rush","Rest"]);expect(b.state.peak).toBe(2);expect(b.trace[0].enemies).toEqual([]);});});

describe("Alternate stealth and contract scenarios",()=>{it("enumerates branchWatch and verifies mastery",()=>{let s=M.branchWatchStart();expect(M.branchWatchAnalysis(s)).toEqual({wins:156,mastery:14});for(const a of ["Walkway","Start","Walkway","Intel","Collect","Walkway","Exit"])s=M.branchWatchStep(s,a);expect(M.branchWatchMastery(s)).toBe(true);expect(M.branchWatchStep(s,"Wait")).toBe(s);});
it("enumerates contract and verifies mastery",()=>{let s=M.contractStart();expect(M.contractAnalysis(s)).toEqual({wins:20,mastery:14});for(const a of ["Harvest","Harvest","Local contract","Harvest","Harvest","Export contract"])s=M.contractStep(s,a);expect(M.contractMastery(s)).toBe(true);expect(M.contractStep(s,"Wait")).toBe(s);});it("rejects nonadjacent movement and late local contracts",()=>{const s=M.branchWatchStart();expect(M.branchWatchStep(s,"Exit")).toBe(s);let c=M.contractStart();for(let i=0;i<3;i++)c=M.contractStep(c,"Harvest");expect(M.contractActions(c)).not.toContain("Local contract");});});

describe("Advanced system scenarios",()=>{it("enumerates allocation and verifies mastery",()=>{let s=M.gridStart();expect(M.gridAnalysis(s)).toEqual({wins:1774,mastery:86});for(const a of ["Pump + cooling","Pump + cooling","Pump + cooling","Signal + cooling","Signal + cooling"])s=M.gridStep(s,a);expect(M.gridMastery(s)).toBe(true);});it("enumerates twin gates and verifies mastery",()=>{let s=M.twinStart();expect(M.twinAnalysis(s)).toEqual({wins:366,mastery:6});for(const [a,b] of [["Advance","Advance"],["Advance","Hold"],["Advance","Advance"],["Advance","Hold"],["Advance","Advance"],["Hold","Advance"]])s=M.twinStep(s,a,b);expect(M.twinMastery(s)).toBe(true);});it("rejects invalid allocations and does not cross closed gates simultaneously",()=>{const s=M.gridStart();expect(M.gridStep(s,"Pump")).toBe(s);let t=M.twinStep(M.twinStart(),"Advance","Advance");expect(M.twinStep(t,"Advance","Advance")).toMatchObject({a:1,b:1});});});

describe("UX and workflow teaching fixtures",()=>{it("rejects undo when ownership changes",()=>{let s=M.undoStep(M.undoStart(),"Equip B");expect(M.undoStep(s,"Undo").equipped).toBe("A");s=M.undoStep(s,"Sell A");expect(M.undoStep(s,"Undo").equipped).toBe("B");expect(M.undoStep(M.undoStep(s,"Close"),"Undo").previous).toBe(null);});it("restores stable focus or a declared fallback",()=>{expect(M.focusRestore(["A","B","C"],["A","C"],"B")).toBe("C");expect(M.focusRestore(["A","B","C"],["A","B"],"C")).toBe("B");expect(M.focusRestore(["A"],[],"A")).toBe("Empty action");});it("includes downstream work and handles zero outputs",()=>{expect(M.workflowCost(90,60,100,10)).toEqual({total:250,perCorrect:25});expect(M.workflowCost(90,60,100,0).perCorrect).toBe(null);});});


describe("Level design model parity",()=>{
  it("supports the eleven-unit exercise variant",()=>expect(M.annexWins(M.annexStart(11))).toEqual({wins:23,salvageWins:1}));
  it.each([10,11])("checks optional commitment at budget %s",budget=>{
    let s=M.annexStart(budget);for(const a of ["J","H","S","collect"])s=M.annexAction(s,a);
    expect(s).toEqual({p:"S",time:budget-5,energy:5,active:false,salvage:true});
    expect(M.annexWins(s)).toEqual({wins:1,salvageWins:1});expect(M.annexAction(s,"collect")).toBe(s);
    s=M.annexAction(s,"H");expect(M.annexWins(s)).toEqual({wins:1,salvageWins:1});
    expect(M.annexWins(M.annexAction(s,"J"))).toEqual({wins:0,salvageWins:0});
    for(const a of ["R","activate"])s=M.annexAction(s,a);expect(M.annexAction(s,"activate")).toBe(s);
    s=M.annexAction(s,"X");expect(s).toEqual({p:"X",time:budget-10,energy:3,active:true,salvage:true});expect(M.annexActions(s)).toEqual([]);
  });
  it("allows exact-cost exit and rejects unpaid travel",()=>{
    const s={p:"R",time:1,energy:1,active:true,salvage:false};expect(M.annexAction(s,"X")).toEqual({...s,p:"X",time:0,energy:0});
    const blocked={...s,active:false};expect(M.annexAction(blocked,"X")).toBe(blocked);
    const unpaid={...s,energy:0};expect(M.annexAction(unpaid,"X")).toBe(unpaid);
  });
  it.each([[12,4,2.5,3,-.5,10],[10,4,2.5,2.5,0,10],[0,4,0,0,0,0],[30,1,8,30,-22,8],[30,10,8,3,5,80]])("checks traversal exposure %s %s %s",(d,v,w,e,m,md)=>expect(M.traversalExposure(d,v,w)).toEqual({exposure:e,margin:m,maxDistance:md}));
  it.each([[-1,4,2],[1,0,2],[1,-1,2],[1,4,-1],[Infinity,4,2],[1,NaN,2]])("rejects invalid exposure parameters %s %s %s",(...args)=>expect(()=>M.traversalExposure(...args)).toThrow(RangeError));
});


describe("Combat model boundary contracts",()=>{
  it.each([[0,"Windup"],[599,"Windup"],[600,"Active hit"],[799,"Active hit"],[800,"Recovery"],[1299,"Recovery"],[1300,"Complete"],[3000,"Complete"]])("preserves attack phase at %s",(t,phase)=>expect(M.attackPhase(600,200,500,t)).toEqual({phase,hitStart:600,hitEnd:800,end:1300}));
  it("rejects invalid combat timing and damage inputs",()=>{
    expect(()=>M.attackPhase(100,50,100,-1)).toThrow(RangeError);
    expect(()=>M.attackPhase(100,50.5,100,0)).toThrow(RangeError);
    expect(()=>M.cueBudget(700,-1,200,200)).toThrow(RangeError);
    expect(()=>M.waveTrigger(14,10,-2)).toThrow(RangeError);
    expect(()=>M.damageBreakpoints(60,0,.5)).toThrow(RangeError);
    expect(()=>M.damageBreakpoints(0,20,.5)).toThrow(RangeError);
  });
  it("keeps a legitimate negative timing margin",()=>{expect(M.cueBudget(300,400,100,100).margin).toBe(-300);expect(M.waveTrigger(18,10,2).fixed).toBe(-8);});
  it("distinguishes all eight threat combinations",()=>{for(let mask=0;mask<8;mask++){const r=Boolean(mask&1),f=Boolean(mask&2),a=Boolean(mask&4);expect(M.encounterResponses(r,f,a).filter(v=>v.legal).map(v=>v.action)).toEqual([...(r?[]:["Block"]),...(a?[]:["Dodge"]),...(f?[]:["Retreat"]),...(f||a?[]:["Interrupt"])]);}});
  it("preserves guard recovery and terminal defeat",()=>{let s=M.actionEconomyStart();for(const a of ["Move","Guard","End turn"])s=M.actionEconomyStep(s,a);expect(s).toEqual({ap:3,hp:4,enemy:4,near:true,guard:false,turn:2});s=M.actionEconomyStart();for(const a of ["End turn","End turn"])s=M.actionEconomyStep(s,a);expect(M.actionEconomyActions(s)).toEqual([]);});
});


describe("AI model verification boundaries",()=>{
  it("rejects invalid sensing parameters while permitting zero agents and speed",()=>{for(const args of [[-1,1,1],[.5,1,1],[1,0,1],[1,-1,1],[1,1,-1],[1,Infinity,1],[NaN,1,1],[1,1,Infinity]])expect(()=>M.sensorFrequency(...args)).toThrow(RangeError);expect(M.sensorFrequency(0,5,0)).toEqual({queries:0,interval:.2,distance:0});});
  it("preserves linear Watchtower continuation counts and input state",()=>{let s=M.watchStart();for(const a of ["Advance","Advance","Wait"])s=M.watchStep(s,a);const before=JSON.stringify(s);expect(M.watchAnalysis(s)).toEqual({"wins":13,"mastery":2});expect(JSON.stringify(s)).toBe(before);expect(M.watchAnalysis(M.watchStart({limit:9,threshold:6,phase:2}))).toEqual({"wins":374,"mastery":21});});
  it("allows immediate director replacement when recovery is zero",()=>{let s=M.directorLifetimeStep({enemies:[],rest:0,tick:0},true,1,0,1);s=M.directorLifetimeStep(s,true,1,0,1);expect(s.enemies).toEqual([1]);expect(s.reason).toBe("Accepted");});
});


describe("Expedition return lifecycle",()=>{
  it("matches every reachable depth and exposes the exact return margin",()=>{
    let s=M.expeditionStart();
    for(let d=0;d<=5;d++){
      expect(s).toEqual({depth:d,fuel:8-d,loot:d*(d+1)/2,banked:0,status:d===5?"Stranded":"Exploring"});
      expect(M.expeditionForecast(s)).toEqual({margin:8-2*d,nextMargin:d===5?null:6-2*d,returnCost:d});
      expect(M.expeditionActions(s)).toEqual(d===5?[]:["Explore","Return"]);
      const snapshot=JSON.stringify(s);
      const returned=M.expeditionStep(s,"Return");
      expect(JSON.stringify(s)).toBe(snapshot);
      if(d===5){expect(returned).toBe(s);expect(M.expeditionStep(s,"Explore")).toBe(s);}
      else{
        expect(returned).toEqual({depth:0,fuel:8-2*d,loot:0,banked:d*(d+1)/2,status:"Returned"});
        expect(M.expeditionForecast(returned)).toEqual({margin:null,nextMargin:null,returnCost:0});
        expect(M.expeditionActions(returned)).toEqual([]);
        for(const action of ["Explore","Return","Unknown"])expect(M.expeditionStep(returned,action)).toBe(returned);
      }
      if(d<5)s=M.expeditionStep(s,"Explore");
    }
  });
  it("rejects an unaffordable return without creating negative fuel",()=>{
    const s={depth:3,fuel:2,loot:6,banked:0,status:"Exploring"};
    expect(M.expeditionActions(s)).toEqual(["Explore"]);
    expect(M.expeditionStep(s,"Return")).toBe(s);
  });
});


describe("Procedural lesson contract coverage",()=>{
  const prefixes=[[]];
  for(let length=1;length<=3;length++)prefixes.push(...prefixes.filter(p=>p.length===length-1).flatMap(p=>["Key","Rest","Gate"].map(room=>[...p,room])));
  it("matches every supported constraint setting and prefix against an independent complete list",()=>{
    const complete=[["Key","Key","Gate"],["Key","Rest","Gate"],["Rest","Key","Gate"],["Rest","Rest","Gate"]];
    for(const key of [false,true])for(const rest of [false,true])for(const budget of [3,4,5,6])for(const prefix of prefixes){
      const expected=complete.filter(p=>prefix.every((room,i)=>p[i]===room)&&(!key||p.includes("Key"))&&(!rest||p.includes("Rest"))&&3+p.filter(room=>room==="Rest").length<=budget);
      expect(M.constraintPaths(key,rest,budget,prefix)).toEqual(expected);
    }
  });
  it("normalizes every eligibility mask including the empty set",()=>{
    for(let mask=0;mask<8;mask++){
      const flags=[0,1,2].map(i=>Boolean(mask&(1<<i))),effective=[6,3,1].map((w,i)=>flags[i]?w:0),total=effective.reduce((a,b)=>a+b,0);
      expect(M.eligibleWeights([6,3,1],flags)).toEqual({effective,total,probabilities:effective.map(w=>total?w/total:0)});
    }
  });
  it.each([[[-1,3],[false,true]],[[6,3,1],[true]],[[6,3,1],[true,true,true,false]],[[6,3,1],[1,true,true]]])("rejects malformed configured weights or eligibility", (weights,flags)=>expect(()=>M.eligibleWeights(weights,flags)).toThrow(RangeError));
});


describe("Puzzle lesson exhaustive contracts",()=>{
  const edges=["AB","AD","BC","BE","CF","DE","DG","EF","EH","FI","GH","HI"],gates={BC:1,CF:1,DG:0,GH:0},cells="ABCDEFGHI";
  const key=s=>[s.p,s.mode,s.seals].join(":");
  const goal=s=>s.p===8&&s.seals===3;
  function actions(s){if(goal(s))return [];const p=cells[s.p];return edges.filter(e=>e.includes(p)&&(!(e in gates)||gates[e]===s.mode)).map(e=>String(cells.indexOf(e[0]===p?e[1]:e[0]))).concat(p==="E"?["toggle"]:[]).sort();}
  function step(s,a){if(!actions(s).includes(a))return s;if(a==="toggle")return {...s,mode:1-s.mode,actions:s.actions+1};const p=Number(a);return {...s,p,seals:s.seals|(p===2?1:p===6?2:0),actions:s.actions+1};}
  function distance(s){const q=[[s,0]],seen=new Set([key(s)]);for(let i=0;i<q.length;i++){const [x,d]=q[i];if(goal(x))return d;for(const a of actions(x)){const n=step(x,a);if(!seen.has(key(n))){seen.add(key(n));q.push([n,d+1]);}}}return null;}
  it("matches published transitions, rejected actions and remaining distance for all reachable states",()=>{
    const q=[{p:0,mode:0,seals:0,actions:0}],seen=new Set([key(q[0])]);expect(M.switchStart()).toEqual(q[0]);
    for(let i=0;i<q.length;i++){const s=q[i];expect(M.switchGoal(s)).toBe(goal(s));expect(M.switchActions(s).sort()).toEqual(actions(s));expect(M.switchRemaining(s)).toBe(distance(s));for(const a of [...Array.from({length:9},(_,j)=>String(j)),"toggle","invalid"]){const n=step(s,a);expect(M.switchAction(s,a)).toEqual(n);if(n===s)expect(M.switchAction(s,a)).toBe(s);else if(!seen.has(key(n))){seen.add(key(n));q.push(n);}}}expect(q.length).toBe(60);
  });
  it("matches all clue subsets",()=>{for(let mask=0;mask<8;mask++){const [a,b,c]=[0,1,2].map(i=>Boolean(mask&(1<<i)));expect(M.clues(a,b,c)).toEqual(["A","B","C"].filter(x=>(!a||x!=="A")&&(!b||x==="B"||x==="C")&&(!c||x!=="B")));}for(let mask=0;mask<4;mask++){const a=Boolean(mask&1),b=Boolean(mask&2);expect(M.clueKnowledge(a,b)).toEqual(["A","B","C"].filter(x=>!(a&&x==="A")&&!(b&&x==="B")));}});
});


describe("Narrative lesson model contracts",()=>{
  it("enumerates all supported full tree configurations",()=>{for(let c=2;c<=4;c++)for(let n=1;n<=6;n++){let histories=[""],prefixes=[];for(let i=0;i<n;i++){histories=histories.flatMap(h=>Array.from({length:c},(_,j)=>h+String(j)));prefixes.push(...histories);}expect(M.branchConvergence(c,n)).toEqual({profiles:histories.length,treeScenes:prefixes.length,sharedScenes:n,localVariants:c*n});}});
  it("matches exhaustive prerequisite reachability for every rule and supplied-fact mask",()=>{for(let mask=0;mask<8;mask++){const g={Key:mask&1?["Power"]:[],Power:mask&2?["Key"]:[],Salvage:["Key"],Exit:mask&4?["Key","Power","Salvage"]:["Key","Power"]};const ids=Object.keys(g);for(let seed=0;seed<16;seed++){const done=ids.filter((_,i)=>seed&(1<<i)),q=[done],seen=new Set([done.slice().sort().join(",")]);const legal=s=>ids.filter(a=>!s.includes(a)&&g[a].every(p=>s.includes(p)));for(let i=0;i<q.length;i++)for(const a of legal(q[i])){const n=[...q[i],a],k=n.slice().sort().join(",");if(!seen.has(k)){seen.add(k);q.push(n);}}const reachable=new Set(q.flat()),r=M.questDependencies(g,done);expect(r.available).toEqual(legal(done));expect(r.blocked).toEqual(ids.filter(a=>!reachable.has(a)));const s=[...done];for(const a of r.order){expect(legal(s)).toContain(a);s.push(a);}expect(s.slice().sort()).toEqual([...reachable].sort());}}});
  it("rejects invalid branching counts and unknown supplied facts",()=>{for(const args of [[0,4],[2,0],[2,1.5],[2,54],[NaN,2]])expect(()=>M.branchConvergence(...args)).toThrow(RangeError);expect(()=>M.questDependencies({Key:[]},["Unknown"])).toThrow(RangeError);});
});


 describe("Multiplayer embedded model parity",()=>{
  it("matches every reachable position and continuation count for single and twin gates",()=>{
    const actions=["Advance","Hold","Wait"],pairs=actions.flatMap(a=>actions.map(b=>[a,b]));
    const verify=(M,assert)=>{for(const [a,b,expected] of [["Hold","Hold",[false,false,2]],["Hold","Cross",[false,true,1]],["Hold","Wait",[false,false,1]],["Cross","Hold",[true,false,1]],["Cross","Cross",[false,false,0]],["Cross","Wait",[false,false,0]],["Wait","Hold",[false,false,1]],["Wait","Cross",[false,false,0]],["Wait","Wait",[false,false,0]]]){const r=M.coordination(a,b);assert([r.crossedA,r.crossedB,r.holders],expected);}
const scenarios=[];for(let limit=3;limit<=6;limit++)for(const latch of [false,true])for(const remote of [false,true])scenarios.push({limit,latch,remote,twin:false});scenarios.push({limit:7,twin:true});
let stateCount=0;for(const cfg of scenarios){const {limit,latch,remote,twin}=cfg,end=twin?4:2,master=twin?6:3,start=twin?M.twinStart():M.bridgeStart(cfg),step=twin?M.twinStep:M.bridgeStep,legal=twin?M.twinActions:M.bridgeActions,goal=twin?M.twinGoal:M.bridgeGoal,mastery=twin?M.twinMastery:M.bridgeMastery,analysis=twin?M.twinAnalysis:M.bridgeAnalysis;
function reference(p,q,a,b){let next=[p,q];for(let i=0;i<2;i++){const pos=i?q:p,partner=i?p:q,action=i?b:a,other=i?a:b;if(action!=="Advance")continue;if(twin){if(pos===0||pos===2)next[i]++;else if(pos===1&&(partner>=2||(partner===1&&other==="Hold")))next[i]++;else if(pos===3&&[2,4].includes(partner)&&other==="Hold")next[i]++;}else{if(pos===0)next[i]++;else if(pos===1&&((partner===1&&other==="Hold")||(partner===2&&(latch||remote&&other==="Hold"))))next[i]++;}}return next;}
const layers=[[start]];for(let n=0;n<=limit;n++){const next=new Map();for(const s of layers[n]){stateCount++;const done=s.turn===limit||s.a===end&&s.b===end;assert(legal(s),done?[]:actions);assert(goal(s),s.a===end&&s.b===end);assert(mastery(s),s.a===end&&s.b===end&&s.turn<=master);for(const [a,b] of pairs){const r=step(s,a,b);if(done){assert(r===s,true);continue;}const [x,y]=reference(s.a,s.b,a,b);assert([r.turn,r.a,r.b],[n+1,x,y]);next.set(x+","+y,r);}assert(step(s,"Invalid","Wait")===s,true);assert(step(s,"Wait","Invalid")===s,true);}if(n<limit)layers.push([...next.values()]);}
const cache=new Map();function count(turn,p,q){const key=[turn,p,q].join(",");if(cache.has(key))return cache.get(key);let result={wins:0,mastery:0};if(p===end&&q===end)result={wins:1,mastery:Number(turn<=master)};else if(turn<limit)for(const [a,b] of pairs){const [x,y]=reference(p,q,a,b),r=count(turn+1,x,y);result.wins+=r.wins;result.mastery+=r.mastery;}cache.set(key,result);return result;}
for(const layer of layers)for(const s of layer)assert(analysis(s),count(s.turn,s.a,s.b));}
return stateCount;};
    expect(verify(M,(a,b)=>expect(a).toEqual(b))).toBe(532);
  });
  it("rejects unrecognized coordination requests",()=>{expect(()=>M.coordination("Invalid","Wait")).toThrow(RangeError);expect(()=>M.coordination("Hold","Invalid")).toThrow(RangeError);});
 });

describe("Harbor Crew",()=>{
  it("matches independent reachable-state model and rejects invalid actions",()=>{
    const verify=function verifyHarbor(start,step,assert){
 let states=0,comparisons=0;
 const check=(a,b)=>{assert(a,b);comparisons++;};
 for(const threshold of [2,3])for(const recovery of [false,true]){
 const initial={present:[true,true,true],accepted:[false,false,false],tokens:[false,false,false],outcome:"open"};
 const queue=[[start(threshold,recovery),initial]],seen=new Set();
 while(queue.length){const [actual,ref]=queue.shift();const key=JSON.stringify(ref);if(seen.has(key))continue;seen.add(key);states++;
 const mask=a=>a.reduce((m,v,i)=>m+(v?2**i:0),0);
 check([actual.present,actual.contributors,actual.tokens,actual.outcome],[mask(ref.present),mask(ref.accepted),mask(ref.tokens),ref.outcome]);
 for(const player of [-1,0,1,2,3])for(const action of ["contribute","leave","invalid"]){
 const next=step(actual,player,action);
 const valid=ref.outcome==="open"&&player>=0&&player<3&&ref.present[player]&&(action==="leave"||action==="contribute"&&!ref.accepted[player]);
 if(!valid){check(next===actual,true);continue;}
 const r={present:ref.present.slice(),accepted:ref.accepted.slice(),tokens:ref.tokens.slice(),outcome:ref.outcome};
 if(action==="leave")r.present[player]=false;else r.accepted[player]=true;
 if(r.accepted.filter(Boolean).length===threshold){r.outcome="complete";r.tokens=r.accepted.slice();}
 else if(recovery&&r.present.filter((v,i)=>v||r.accepted[i]).length<threshold)r.outcome="incomplete";
 check([next.present,next.contributors,next.tokens,next.outcome],[mask(r.present),mask(r.accepted),mask(r.tokens),r.outcome]);queue.push([next,r]);
 }
 }
 }
 return {states,comparisons};
};
    expect(verify(M.harborStart,M.harborStep,(a,b)=>expect(a).toEqual(b))).toEqual({"states":215,"comparisons":3440});
  });
  it("preserves departed contributor's token and rejects duplicate contribution",()=>{
    let s=M.harborStep(M.harborStart(),0,"contribute");
    expect(M.harborStep(s,0,"contribute")).toBe(s);
    s=M.harborStep(s,0,"leave");s=M.harborStep(s,1,"contribute");
    expect(s.tokens).toBe(3);expect(s.present).toBe(6);expect(s.outcome).toBe("complete");
    expect(M.harborStep(s,2,"contribute")).toBe(s);
  });
  it("rejects unsupported rule settings",()=>{expect(()=>M.harborStart(1)).toThrow(RangeError);expect(()=>M.harborStart(2,"yes")).toThrow(RangeError);});
});

describe("Harbor Festival",()=>{
 it("reproduces the original incident and preserves excess through rollback",()=>{
  let s=M.festivalStart();const act=(op,a,d)=>{s=M.festivalStep(s,op,a,d);};
  act("complete",0,1);act("claim",0,1);act("complete",1,1);act("claim",1,1);act("complete",2,1);act("claim",2,1);
  act("advance");act("v2");act("complete",0,2);act("claim",0,2);act("complete",1,2);act("v1");act("claim",0,2);act("complete",2,2);act("claim",2,2);act("close");act("recover",1,2);act("recover",1,2);
  expect(M.festivalSummary(s)).toEqual({balances:[45,40,30],total:115,settled:5,excess:5});
 });
 it("exhausts recovery eligibility and repeated settlement",()=>{
  let allowed=0;for(let a=0;a<3;a++)for(const d of [1,2])for(const complete of [false,true])for(const granted of [false,true]){
   const k=a*2+d-1,grants=Array(6).fill(0);if(granted)grants[k]=10;
   const s={...M.festivalStart(),phase:"closed",evidence:complete?1<<k:0,grants};
   const n=M.festivalStep(s,"recover",a,d),valid=(a!==2||d===2)&&complete&&!granted;
   expect(n!==s).toBe(valid);if(valid){allowed++;expect(n.grants[k]).toBe(10);}
   expect(M.festivalStep(n,"recover",a,d)).toBe(n);
  }expect(allowed).toBe(5);
 });
 it("preserves verified completion while suspended and blocks ordinary grants after closure",()=>{
  let s=M.festivalStart();s=M.festivalStep(s,"suspend");s=M.festivalStep(s,"complete",1,1);
  expect(M.festivalStep(s,"claim",1,1)).toBe(s);s=M.festivalStep(s,"close");
  expect(M.festivalStep(s,"claim",1,1)).toBe(s);expect(M.festivalStep(s,"resume")).toBe(s);expect(M.festivalStep(s,"recover",2,2)).toBe(s);
  s=M.festivalStep(s,"recover",1,1);expect(M.festivalSummary(s).balances).toEqual([20,30,20]);
 });
});

describe("UX interaction fixtures",()=>{
 it("enumerates Equipment Bench configurations and preview boundaries",()=>{
 const verify=function verifyUx(M,assert){
 let checks=0;const check=(a,b)=>{checks++;assert(a,b);};
 for(const immediate of [false,true]){
 const initial=M.benchStart(immediate),queue=[initial],seen=new Set(),actions=["Next","Previous","Activate","Back"];let pairs=0;
 while(queue.length){const s=queue.shift(),k=JSON.stringify(s);if(seen.has(k))continue;seen.add(k);for(const a of actions){pairs++;const n=M.benchStep(s,a);check(n.equipped!==2,true);const canChange=a==="Activate"&&(immediate?s.screen==="Detail"&&s.item!==2&&s.item!==s.equipped:s.screen==="Confirm"&&s.choice===1);check(n.equipped!==s.equipped,canChange);if(s.screen==="Closed")check(n,s);queue.push(n);}}
 check(seen.size,immediate?14:18);check(pairs,immediate?56:72);
 let s=initial;for(const a of immediate?["Next","Activate","Activate"]:["Next","Activate","Activate","Next","Activate"])s=M.benchStep(s,a);check([s.screen,s.equipped],["List",1]);
 }
 for(let t=0;t<=15;t++){let s=M.previewStart();s=M.previewStep(s,"request");check(s.remaining,0);check(M.previewStep(s,"tick"),s);s=M.previewStep(s,"applied");for(let i=0;i<t;i++)s=M.previewStep(s,"tick");check(s.phase,t===15?"idle":"preview");check(M.previewStep(s,"confirm").confirmed,t===15?"A":"B");check(M.previewStep(s,"restart").effective,"A");}
 let s=M.previewStep(M.previewStart(),"request");check(M.previewStep(s,"fail"),M.previewStart());s=M.previewStep(s,"applied");check(M.previewStep(s,"cancel"),M.previewStart());s=M.previewStep(s,"confirm");check(M.previewStep(s,"restart").effective,"B");return checks;
};
 expect(verify(M,(a,b)=>expect(a).toEqual(b))).toBe(361);
 });
});


describe("Technical design fixtures",()=>{
 it("enumerates all lock states and commands with an independent transition table",()=>{
 const table={
 "2,0,false":["1,1,false","2,0,false","2,0,false","2,0,false"],
 "1,0,false":["0,1,false","1,0,false","2,0,false","1,0,false"],
 "0,0,false":["0,0,false","0,0,false","1,0,false","0,0,false"],
 "1,1,false":["1,0,true","1,0,false","1,0,true","1,0,true"],
 "0,1,false":["0,0,true","0,0,false","0,0,true","0,0,true"],
 "1,0,true":Array(4).fill("1,0,true"),"0,0,true":Array(4).fill("0,0,true")};
 const key=s=>[s.charge,s.remaining,s.unlocked].join(",");let events=0,spends=0;
 expect(key(M.lockStart())).toBe("2,0,false");
 for(const [k,targets] of Object.entries(table)){const [c,t,u]=k.split(","),s={charge:+c,remaining:+t,unlocked:u==="true"};for(const [i,cmd] of ["Start","Cancel","Recharge","Wait"].entries()){const r=M.lockStep(s,cmd);expect(key(r.state)).toBe(targets[i]);expect(r.accepted).toBe(cmd==="Wait"||!s.unlocked&&(cmd==="Start"&&s.remaining===0&&s.charge>0||cmd==="Cancel"&&s.remaining>0||cmd==="Recharge"&&s.remaining===0));expect(r.event).toBe(!s.unlocked&&r.state.unlocked);expect(r.spent).toBe(Number(cmd==="Start"&&r.accepted));expect(M.lockStep(JSON.parse(JSON.stringify(s)),cmd)).toEqual(r);events+=Number(r.event);spends+=r.spent;}}
 expect([events,spends]).toEqual([6,2]);expect(()=>M.lockStep(M.lockStart(),"invalid")).toThrow(RangeError);
 });
 it("checks all nine save boundary combinations",()=>{
 const expected={atomic:[[1,false,true],[1,false,true],[0,true,true]],"key-first":[[1,false,true],[0,false,false],[0,true,true]],"gate-first":[[1,false,true],[1,true,false],[0,true,true]]};
 for(const [p,rows] of Object.entries(expected))for(const [cut,row] of rows.entries()){const s=M.gateSnapshot(p,cut);expect([s.key,s.open,s.valid]).toEqual(row);}
 expect(()=>M.gateSnapshot("invalid",1)).toThrow(RangeError);expect(()=>M.gateSnapshot("atomic",3)).toThrow(RangeError);
 });
});


describe("Production planning fixtures",()=>{
 it("checks all 18 schedule variants, prerequisite order and specialist capacity",()=>{for(const scope of ["baseline","diagnostics","lockpicking"])for(const engineers of [1,2])for(const day of [4,5,6]){const r=M.productionPlan(scope,engineers,day),expected=scope==="baseline"?day+3:scope==="diagnostics"?Math.max(day,engineers===1?5:4)+3:10;expect(r.finish).toBe(expected);expect(r.effort).toBe({baseline:11,diagnostics:12,lockpicking:14}[scope]);const usage={};for(const t of r.tasks){for(const id of t.requires)expect(r.tasks.find(x=>x.id===id).end).toBeLessThan(t.start);for(let d=t.start;d<=t.end;d++){const k=t.owner+":"+d;usage[k]=(usage[k]||0)+1;expect(usage[k]).toBeLessThanOrEqual(t.owner==="Engineering"?engineers:1);if(t.owner==="Audio")expect(d).toBeGreaterThanOrEqual(day);}}}});
 it("keeps supported and unreviewed content distinct",()=>{expect(M.coverageBudget(3,4,2,20,false,8)).toEqual({possible:24,supported:24,reviewed:8,unreviewed:16,fullMinutes:480,sampleMinutes:160});expect(M.coverageBudget(3,4,2,20,true,512)).toEqual({possible:24,supported:22,reviewed:22,unreviewed:0,fullMinutes:440,sampleMinutes:440});expect(M.coverageBudget(1,1,1,20,true,8).supported).toBe(0);});
 it("checks all 512 review combinations without turning a waiver into a pass",()=>{const options=["Pass","Fail","Not tested","Retest required"];for(const a of options)for(const b of options)for(const c of options)for(const d of options)for(const limited of [false,true]){const s=[a,b,c,d],r=M.readinessDecision(s,limited),ready=s.every(x=>x==="Pass");expect(r.ready).toBe(ready);expect(r.passed).toBe(s.filter(x=>x==="Pass").length);expect(r.decision).toBe(ready?"Ready for acceptance decision":limited&&a==="Pass"&&b==="Pass"?"Limited internal demonstration only":"Hold review");}});
});

 describe("Economy practice fixtures",()=>{
 it("reproduces Foundry Dispatch enumeration and example paths",()=>{const b=M.foundryAnalysis(M.foundryStart()),l=M.foundryAnalysis(M.foundryStart(2)),h=M.foundryAnalysis(M.foundryStart(3,24));expect(b.levels.map(x=>x.states)).toEqual([1,2,4,9,21,47,96,179,310]);expect(b.levels.map(x=>x.histories)).toEqual([1,2,5,17,66,269,1111,4618,19236]);expect([b.winningStates,b.winningHistories,l.winningStates,l.winningHistories,l.installedWinningHistories]).toEqual([19,2004,3,81,0]);expect([h.winningStates,h.winningHistories,h.installedWinningHistories]).toEqual([1,28,0]);for(const [seq,expected] of [["DDDDWCDD",[2,24,1,false]],["DWIDDCDD",[11,16,1,true]],["WCSCSCSC",[8,21,1,false]]]){let s=M.foundryStart();for(const a of seq)s=M.foundryStep(s,a);expect([s.scrap,s.credits,s.kits,s.installed]).toEqual(expected);expect(M.foundryGoal(s)).toBe(true);expect(M.foundryStep(s,"W")).toBe(s);}const s=M.foundryStart();expect(M.foundryStep(s,"C")).toBe(s);expect(M.foundryStep(s,"D").scrap).toBe(3);});
 it("checks batch conservation and capacity",()=>{for(const o of [0,2,3,9,30])for(const p of [0,1,2,6,30])for(const s of [0,1,2,30])for(const n of [0,1,3,30])for(const partial of [false,true]){const r=M.refineryBatch(o,p,s,n,partial);expect(r.ore).toBeGreaterThanOrEqual(0);expect(r.ore+3*r.accepted).toBe(o);expect(r.plates).toBeLessThanOrEqual(p);expect(r.slag).toBeLessThanOrEqual(s);expect(r.accepted).toBeLessThanOrEqual(n);if(!partial)expect([0,n]).toContain(r.accepted);}expect(M.refineryBatch(9,6,2,3,false).accepted).toBe(0);expect(M.refineryBatch(9,6,2,3,true).accepted).toBe(2);});
 it("compares every recovery threshold against explicit binary histories",()=>{for(let r=1;r<=8;r++)for(let t=0;t<=64;t++){const v=M.rewardRecovery(r,t);let count=0;for(let k=0;k<2**r;k++){let n=0;for(let j=0;j<r;j++)n+=(k>>j)&1;if(n*8>=t)count++;}expect(v.variable).toBe(count/2**r);expect(v.outcomes.reduce((n,x)=>n+x.probability,0)).toBe(1);expect(v.outcomes.reduce((n,x)=>n+x.units*x.probability,0)).toBe(v.expected);}});
 });

 describe("Playtesting evidence fixtures",()=>{it("checks all 14641 factorial count combinations",()=>{for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++)for(let d=0;d<=10;d++){const r=M.factorialContrast(a,b,c,d);expect(r.interaction).toBe(r.long-r.short);expect(r.combined).toBe(r.short+10*(d-c));}expect(M.factorialContrast(3,4,4,8)).toEqual({short:10,long:40,interaction:30,combined:50});});it("preserves the original synthetic rows and missing classification",()=>{for(const include of [false,true])for(const group of ["All","A","B"]){const r=M.playtestEvidence(include,group);expect(r.starts).toBe(r.independent+r.assisted+r.loss+r.unknown);expect(r.lower).toBeLessThanOrEqual(r.upper);}const a=M.playtestEvidence(false,"A"),b=M.playtestEvidence(false,"B"),m=M.playtestEvidence(true,"B");expect([a.correct,a.independent,a.invalid,b.correct,b.independent,b.invalid]).toEqual([2,3,6,5,5,2]);expect([m.lower,m.upper,m.knownRate]).toEqual([5/7,6/7,5/6]);expect(m.unknown).toBe(1);});it("deduplicates identity and preserves outcomes under reversed arrival",()=>{for(const d of [false,true])for(const l of [false,true])for(const r of [false,true]){const v=M.telemetryFixture(d,l,r);expect([v.accepted,v.duplicates,v.complete,v.unknown,v.cancelled]).toEqual([4,Number(d),2+Number(l),1-Number(l),1]);}});});

describe("Design tooling contract models",()=>{it("compares durability update policies",()=>{expect(M.definitionUpdate(100,60,80)).toEqual({newOnly:{current:60,max:100},amount:{current:60,max:80},proportion:{current:48,max:80},damage:{current:40,max:80}});for(const max of [1,10,100])for(let current=0;current<=max;current++)for(const next of [1,20,100])for(const v of Object.values(M.definitionUpdate(max,current,next))){expect(v.current).toBeGreaterThanOrEqual(0);expect(v.current).toBeLessThanOrEqual(v.max);}});it("distinguishes burst overlap and boundaries",()=>{expect(M.burstDependency(3,2,3,false).classification).toBe("Overlap");expect(M.burstDependency(3,2,4,false).classification).toBe("Same-time boundary");expect(M.burstDependency(3,2,3,true)).toEqual({duration:4,startInterval:7,gap:3,classification:"Separated"});});it("handles unreachable and zero-price progression",()=>{expect(M.progressionSensitivity(120,30,10).runs).toBe(6);expect(M.progressionSensitivity(120,10,10).runs).toBeNull();expect(M.progressionSensitivity(0,0,10).runs).toBe(0);});it("preserves atomic accepted state across recovery",()=>{const s=M.ledgerRecoveryStart();expect(M.ledgerRecoveryStep(s,"fail").state).toBe(s);const v=M.ledgerRecoveryStep(s,"lost").state;expect([v.revision,v.coil]).toEqual([5,30]);for(const a of ["retry","conflict","stale","fail","publish","lost"])expect(M.ledgerRecoveryStep(v,a).state).toBe(v);expect(M.ledgerRecoveryStep(v,"retry").message).toContain("Original result");});});

describe("Core mechanics paper prototypes",()=>{it("preserves Signal Station winning route counts and score-only variants",()=>{for(const b of [3,4])for(const r of [0,1,2,3]){const counts=["salvage","energy","time"].map(p=>M.stationAnalysis(M.stationStart(b,r,p)).length);expect(counts).toEqual(Array(3).fill(b===3?10:r===0?2:6));}let s=M.stationStart();for(const a of ["B","C","Recharge","Exit"])s=M.stationStep(s,a);expect([s.e,s.t,s.s,s.phase]).toEqual([2,0,7,"Won"]);expect(M.stationStep(s,"A")).toBe(s);});it("preserves Harbor Relay required work and departure",()=>{let s=M.harborRelayStart();expect(M.harborRelayStep(s,"pump")).toBe(s);s=M.harborRelayStep(s,"radio");s=M.harborRelayStep(s,"pump");expect([s.tokens,s.pump,s.shelter]).toEqual([0,true,false]);expect(M.harborRelayStep(s,"shelter")).toBe(s);s=M.harborRelayStep(s,"depart");expect(M.harborRelayActions(s)).toEqual([]);});});

describe("Restoration change contract",()=>{it("preserves one commit and charge across both completion thresholds",()=>{expect(M.restorationComparison(1000).map(v=>[v.phase,v.charge,v.commits])).toEqual([["Restoring",2,0],["Restored",0,1]]);expect(M.restorationComparison(1200).map(v=>v.commits)).toEqual([1,1]);});it("cancels before completion and declares same-time completion precedence",()=>{expect(M.restorationComparison(1500,800).map(v=>[v.phase,v.charge,v.exit])).toEqual([["Ready",2,false],["Ready",2,false]]);expect(M.restorationComparison(1500,900).map(v=>v.phase)).toEqual(["Ready","Restored"]);expect(M.restorationComparison(1500,1200).map(v=>v.commits)).toEqual([1,1]);});});
