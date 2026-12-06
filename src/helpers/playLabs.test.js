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
    expect(html).toContain("Interactive tool requires JavaScript");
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
