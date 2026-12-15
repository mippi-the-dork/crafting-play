/* Small, independent interactive examples for Crafting Play. */
(function () {
  "use strict";
  const M = window.CraftingPlayLabModels;
  if (!M) return;
  const svgNS = "http://www.w3.org/2000/svg";
  const fmt = (v,d=2) => Number(v.toFixed(d)).toString();
  function el(tag, parent, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    if (parent) parent.append(node);
    return node;
  }
  function svgEl(tag, parent, attrs) {
    const node = document.createElementNS(svgNS,tag);
    Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k,String(v)));
    parent.append(node);
    return node;
  }
  function button(parent,text,fn) {
    const b=el("button",parent,text); b.type="button"; b.addEventListener("click",fn); return b;
  }
  function result(parent,text) { return el("p",parent,text,"cp-lab-result"); }
  function rows(parent,data) {
    const dl=el("dl",parent,undefined,"cp-lab-values");
    data.forEach(([name,value])=>{el("dt",dl,name);el("dd",dl,String(value));});
    return dl;
  }
  function plot(parent,label,series,xMax,yMax,point,yMin=0) {
    const s=svgEl("svg",parent,{viewBox:"0 0 272 164",role:"img","aria-label":label,class:"cp-lab-plot"});
    const x=v=>40+v/xMax*216, y=v=>140-(v-yMin)/(yMax-yMin)*120;
    svgEl("path",s,{d:"M40 20 V140 H256",fill:"none",stroke:"currentColor","stroke-opacity":".4"});
    for (const [i,t] of [[0,0],[1,0.5],[2,1]]) {
      const xx=x(t*xMax), yy=y(yMin+t*(yMax-yMin));
      if(i) svgEl("path",s,{d:"M40 "+yy+" H256",stroke:"currentColor","stroke-opacity":".12"});
      const tx=svgEl("text",s,{x:xx,y:156,"text-anchor":"middle","font-size":13,fill:"currentColor"});tx.textContent=fmt(t*xMax,1);
      const ty=svgEl("text",s,{x:36,y:yy+4,"text-anchor":"end","font-size":13,fill:"currentColor"});ty.textContent=fmt(yMin+t*(yMax-yMin),1);
    }
    if(yMin<0&&yMax>0)svgEl("line",s,{x1:40,x2:256,y1:y(0),y2:y(0),stroke:"currentColor","stroke-opacity":".45","stroke-dasharray":"3 3"});series.forEach((data,i)=>svgEl("polyline",s,{points:data.map(([a,b])=>x(a)+","+y(b)).join(" "),fill:"none",stroke:i?"currentColor":"var(--text-accent)", "stroke-width":2.4,"stroke-dasharray":i?"5 4":""}));
    if(point) svgEl("circle",s,{cx:x(point[0]),cy:y(point[1]),r:4,fill:"var(--text-accent)",stroke:"var(--background-primary)","stroke-width":1.5});
    return s;
  }
  function bar(parent,label,value,fraction) {
    const row=el("div",parent,undefined,"cp-lab-bar-row");
    el("span",row,label);el("span",row,value,"cp-lab-bar-value");
    const track=el("div",row,undefined,"cp-lab-track");track.setAttribute("aria-hidden","true");
    el("div",track,undefined,"cp-lab-fill").style.width=Math.max(0,Math.min(100,fraction*100))+"%";
  }
  // Native buttons remain the interaction surface; SVG supplies decorative connections.
  function decisionGraph(parent,positions,edges,nodes,onAction){
    const board=el("div",parent,undefined,"cp-decision-graph");
    const svg=svgEl("svg",board,{viewBox:"0 0 320 260",preserveAspectRatio:"none","aria-hidden":"true",class:"cp-decision-links"});
    for(const [a,b,bend] of edges){const [x,y]=positions[a],[u,v]=positions[b];const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1;const start=[x+dx/len*34,y+dy/len*30],end=[u-dx/len*38,v-dy/len*33];const mid=[(start[0]+end[0])/2+(bend||0),(start[1]+end[1])/2];svgEl("path",svg,{d:"M"+start.join(" ")+" Q"+mid.join(" ")+" "+end.join(" "),fill:"none",stroke:"currentColor","stroke-opacity":".6","stroke-width":1.8});const angle=Math.atan2(end[1]-mid[1],end[0]-mid[0]);svgEl("path",svg,{d:"M"+end.join(" ")+" L"+(end[0]-8*Math.cos(angle-.5))+" "+(end[1]-8*Math.sin(angle-.5))+" M"+end.join(" ")+" L"+(end[0]-8*Math.cos(angle+.5))+" "+(end[1]-8*Math.sin(angle+.5)),fill:"none",stroke:"currentColor","stroke-width":1.8});}
    for(const n of nodes){const b=button(board,n.name,()=>onAction(n.name));b.className="cp-decision-node";b.dataset.state=n.state;b.dataset.node=n.name;b.setAttribute("aria-label",n.name+", "+n.detail+", "+n.state);b.style.left=positions[n.name][0]/320*100+"%";b.style.top=positions[n.name][1]/260*100+"%";b.disabled=n.state!=="Available";el("span",b,n.detail,"cp-decision-detail");el("span",b,n.state,"cp-decision-state");}
    return board;
  }
  function roomTile(parent,room){const tile=el("div",parent,undefined,"cp-room-tile");const s=svgEl("svg",tile,{viewBox:"0 0 40 40","aria-hidden":"true"});const attrs={fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"};if(room==="Key"){svgEl("circle",s,{cx:13,cy:13,r:7,...attrs});svgEl("path",s,{d:"M18 18 L32 32 M25 25 L30 20 M29 29 L34 24",...attrs});}else if(room==="Rest"){svgEl("path",s,{d:"M5 31 V13 M5 25 H35 V31 M9 25 V17 H20 V25 M20 18 H31 Q35 18 35 23 V25",...attrs});}else if(room==="Gate"){svgEl("path",s,{d:"M8 34 V6 H32 V34 M15 34 V13 H25 V34 M21 24 H22",...attrs});}else svgEl("path",s,{d:"M14 20 H26 M20 14 V26",...attrs});el("span",tile,room);if(room!=="Empty")el("small",tile,(room==="Rest"?2:1)+" cost");return tile;}
  function header(root,id) {
    const body=el("div",root,undefined,"cp-lab-body");
    const title=el("p",body,M.labs[id],"cp-lab-title"); title.setAttribute("role","heading");title.setAttribute("aria-level","3");
    return body;
  }
  // A range control updates its visible value and native accessible value.
  function slider(parent,name,min,max,step,initial,unit,onChange,format=v=>fmt(v)) {
    const label=el("label",parent,undefined,"cp-lab-control");
    const head=el("span",label,undefined,"cp-lab-control-head");
    el("span",head,name);const read=el("span",head,"","cp-lab-readout");
    const input=el("input",label); input.type="range";input.min=min;input.max=max;input.step=step;input.value=initial;
    input.setAttribute("aria-label",name);
    function sync(){const v=Number(input.value);read.textContent=format(v)+unit;input.setAttribute("aria-valuetext",read.textContent);return v;}
    input.addEventListener("input",()=>onChange(sync()));
    sync();
    return { input, reset(){input.value=initial;sync();},value:()=>Number(input.value) };
  }
  function numerical(root,id,specs,draw,extra) {
    const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"), inputs=[];
    const actions=el("div",body,undefined,"cp-lab-actions");
    const output=el("div",body,undefined,"cp-lab-output");
    output.setAttribute("aria-label","Model results");
    const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
    function update(){output.replaceChildren();const summary=draw(output,inputs.map(i=>i.value()));live.textContent=summary||"";}
    specs.forEach(s=>inputs.push(slider(controls,...s.slice(0,6),()=>{if(extra?.changed)extra.changed();update();},s[6])));
    if(extra?.setup)extra.setup(actions,update);
    button(actions,"Reset",()=>{inputs.forEach(i=>i.reset());if(extra?.changed)extra.changed();if(extra?.reset)extra.reset();update();});
    update();
    return body;
  }
  function route(root,id) {
    const body=header(root,id);let s=M.routeStart(1),shortcut=false,message="Choose a route.";
    const opts=el("div",body,undefined,"cp-lab-controls");
    const chargeLabel=el("label",opts,"Starting charge ","cp-lab-control");
    const charge=el("select",chargeLabel);charge.setAttribute("aria-label","Starting charge");
    [1,2].forEach(n=>{const o=el("option",charge,String(n));o.value=n;});
    const costLabel=el("label",opts,undefined,"cp-lab-check");
    const check=el("input",costLabel);check.type="checkbox";el("span",costLabel,"Workshop to Relay costs one charge");
    const view=el("div",body,undefined,"cp-lab-output");
    const actions=el("div",body,undefined,"cp-lab-actions");
    const move={};Object.entries(M.names).forEach(([key,name])=>move[key]=button(actions,"Go to "+name,()=>act(key)));
    const recharge=button(actions,"Recharge",()=>act("recharge")),restore=button(actions,"Restore",()=>act("restore"));
    const status=el("p",body,"","cp-lab-result");status.setAttribute("role","status");
    const reset=button(body,"Reset",start);
    function start(){shortcut=check.checked;s=M.routeStart(Number(charge.value));message="Choose a route.";draw();}
    charge.addEventListener("change",start);check.addEventListener("change",start);
    function act(action){const r=M.routeAction(s,action,shortcut);s=r.state;message=r.message;draw();}
    function draw(){
      view.replaceChildren();
      const map=svgEl("svg",view,{viewBox:"0 0 272 214",role:"img","aria-label":"Signal Crossing connections; current location "+M.names[s.place],class:"cp-lab-plot"});const positions={C:[136,20],F:[136,63],W:[55,117],R:[217,117],E:[217,184]};for(const [a,b] of [["C","F"],["F","W"],["F","R"],["W","R"],["R","E"]]){const [x1,y1]=positions[a],[x2,y2]=positions[b];svgEl("line",map,{x1,y1,x2,y2,stroke:"currentColor","stroke-opacity":b==="E"&&!s.restored?".35":".7","stroke-dasharray":b==="E"&&!s.restored?"4 4":""});}svgEl("text",map,{x:136,y:110,"text-anchor":"middle","font-size":11,fill:"currentColor"}).textContent=shortcut?"1 charge":"Free";for(const [key,[x,y]] of Object.entries(positions)){const g=svgEl("g",map,{"data-location":key,"data-current":String(key===s.place)});svgEl("rect",g,{x:x-40,y:y-13,width:80,height:26,rx:5,fill:key===s.place?"var(--text-accent)":"var(--background-primary)",stroke:"currentColor","stroke-opacity":".65","fill-opacity":key===s.place?".3":"1"});svgEl("text",g,{x,y:y+4,"text-anchor":"middle","font-size":11,fill:"currentColor"}).textContent=M.names[key];}el("p",view,"Exit: "+(s.restored?"unlocked":"requires restoration")+". Current location is highlighted.","cp-lab-legend");rows(view,[["Location",M.names[s.place]],["Charge",s.charge+" / 2"],["Relay",s.restored?"Restored":"Not restored"],["Actions taken",s.actions]]);
      const best=M.shortestRoute(s,shortcut);
      result(view,best===null?"No route to completion.":best.length===0?"Objective complete.":"Shortest remaining path: "+best.length+" actions.");
      Object.keys(move).forEach(key=>{move[key].disabled=!M.places[s.place].includes(key);});
      recharge.disabled=s.place!=="W";restore.disabled=s.place!=="R";
      status.textContent=message;
    }
    draw();
  }
  function relay(root,id) {
    const body=header(root,id);let s=M.relayStart(1),message="Start with one charge.";
    const view=el("div",body,undefined,"cp-lab-output");
    const actions=el("div",body,undefined,"cp-lab-actions");
    [["Recharge","recharge"],["Start","start"],["Advance 0.3 s","step"],["Cancel","cancel"],["Leave range","leave"]].forEach(([label,action])=>button(actions,label,()=>{const r=M.relayAction(s,action);s=r.state;message=r.message;draw();}));
    button(actions,"Reset",()=>{s=M.relayStart(1);message="Start with one charge.";draw();});
    const status=el("p",body,"","cp-lab-result");status.setAttribute("role","status");
    function draw(){
      view.replaceChildren();
      rows(view,[["State",s.phase],["Charge",s.charge+" / 2"],["Exit",s.phase==="Restored"?"Available":"Locked"],["Commits",s.commits]]);
      const steps=el("div",view,undefined,"cp-sim-slots");for(let i=1;i<=4;i++){const cell=el("div",steps,undefined,"cp-sim-slot");cell.dataset.active=String(i<=s.elapsed);el("strong",cell,"Step "+i);el("small",cell,i<=s.elapsed?"Complete":"Pending");}bar(view,"Progress",fmt(s.elapsed*0.3,1)+" / 1.2 s",s.elapsed/4);
      status.textContent=message;
    }
    draw();
  }
  function attack(root,id) {
    numerical(root,id,[["Windup",100,1200,50,600," s",v=>fmt(v/1000)],["Active window",50,600,50,200," s",v=>fmt(v/1000)],["Recovery",100,1200,50,500," s",v=>fmt(v/1000)],["Inspect time",0,3000,50,600," s",v=>fmt(v/1000)]],(out,[w,a,r,t])=>{
      const p=M.attackPhase(w,a,r,t),intervals=[["Windup",w],["Active",a],["Recovery",r]];
      const line=el("div",out,undefined,"cp-lab-timeline");line.setAttribute("aria-hidden","true");
      intervals.forEach(([label,value],i)=>{const part=el("div",line,"",i===1?"cp-lab-active":"");part.style.flexGrow=value;});
      const extent=Math.max(p.end,t,1);if(extent>p.end){const complete=el("div",line,"");complete.style.flexGrow=extent-p.end;complete.style.opacity=".3";}const cursor=el("span",line,undefined,"cp-lab-cursor");cursor.style.left=t/extent*100+"%";
      rows(out,[["Current phase",p.phase],["Hit window",fmt(w/1000)+" to "+fmt(p.hitEnd/1000)+" s"],["Total duration",fmt(p.end/1000)+" s"]]);
      result(out,"The hit window includes its start but excludes its end.");
      return p.phase+" at "+fmt(t/1000)+" seconds.";
    });
  }
  function weighted(root,id) {
    let seed=1,drawn=false;
    numerical(root,id,[["Wood weight",0,20,1,6,""],["Ore weight",0,20,1,3,""],["Crystal weight",0,20,1,1,""]],(out,v)=>{
      const {total,probabilities}=M.weights(v);
      const counts=drawn&&total?M.sample(v,100,seed):null;
      ["Wood","Ore","Crystal"].forEach((name,i)=>bar(out,name+" expected",fmt(probabilities[i]*100,1)+"%",probabilities[i]));if(counts){for(const [i,name] of ["Wood","Ore","Crystal"].entries())bar(out,name+" observed",counts[i]+" / 100",counts[i]/100);rows(out,["Wood","Ore","Crystal"].map((name,i)=>[name+" count difference (observed minus expected)",fmt(counts[i]-100*probabilities[i],2)]));}
      result(out,total?(drawn?"Sample 100 independent draws (seed "+seed+"). Expected bars show exact chances; observed bars show this sample.":"Total eligible weight: "+total+"."):"No eligible reward. A draw returns no item.");
      return "Wood "+fmt(probabilities[0]*100,1)+"%, ore "+fmt(probabilities[1]*100,1)+"%, crystal "+fmt(probabilities[2]*100,1)+"%.";
    },{changed(){drawn=false;seed=1;},setup(actions,update){button(actions,"Sample 100 draws",()=>{if(drawn)seed++;drawn=true;update();});}});
  }
  function economy(root,id) {
    numerical(root,id,[["Starting credits",0,100,5,20,""],["Income per round",0,40,1,12,""],["Spend target per round",0,40,1,10,""],["Rounds",1,20,1,10,""]],(out,[start,income,cost,n])=>{
      const data=M.economy(start,income,cost,n),last=data.at(-1),max=Math.max(1,...data.map(d=>d.balance));
      plot(out,"Balance by round, credits", [data.map(d=>[d.round,d.balance])],n,max);
      el("p",out,"Balance (credits) by round","cp-lab-legend");
      rows(out,[["Ending balance",last.balance+" credits"],["Total income",income*n+" credits"],["Actual spending",data.reduce((a,d)=>a+d.spent,0)+" credits"],["Unmet spending",data.reduce((a,d)=>a+d.shortfall,0)+" credits"]]);
      return "Ending balance "+last.balance+" credits.";
    });
  }
  function growth(root,id) {
    numerical(root,id,[["Investment",0,200,5,50,""],["Half-benefit cost",10,100,5,50,""]],(out,[x,k])=>{
      const b=M.benefit(x,k),data=Array.from({length:41},(_,i)=>[i*5,M.benefit(i*5,k)]);
      plot(out,"Benefit percentage by investment",[data],200,100,[x,b]);el("p",out,"Benefit (%) by investment","cp-lab-legend");
      const healthData=Array.from({length:41},(_,i)=>[i*5,M.effectiveHealth(i*5,k)]);plot(out,"Effective health against investment", [healthData],200,M.effectiveHealth(200,k),[x,M.effectiveHealth(x,k)]);el("p",out,"Effective health (base 100) by investment","cp-lab-legend");rows(out,[["Benefit",fmt(b)+"%"],["Effective health",fmt(M.effectiveHealth(x,k))],["Next 10 investment",fmt(M.benefit(x+10,k)-b)+" percentage points"]]);
      return fmt(b)+" percent reduction; effective health "+fmt(M.effectiveHealth(x,k))+".";
    });
  }
  function stopping(root,id) {
    numerical(root,id,[["Movement speed",1,10,0.5,4," m/s"],["Braking magnitude",2,20,1,10," m/s²"]],(out,[v,b])=>{
      const r=M.stopping(v,b);
      const data=Array.from({length:21},(_,i)=>[i/2,M.stopping(i/2,b).distance]);
      plot(out,"Stopping distance in meters against speed", [data],10,M.stopping(10,b).distance,[v,r.distance]);
      el("p",out,"Distance (m) by starting speed (m/s)","cp-lab-legend");
      rows(out,[["Stopping distance",fmt(r.distance)+" m"],["Stopping time",fmt(r.time)+" s"]]);
      return "Stopping distance "+fmt(r.distance)+" meters; time "+fmt(r.time)+" seconds.";
    });
  }
  function direction(root,id) {
    numerical(root,id,[["Target direction",-180,180,5,45,"°"],["Half-angle",5,90,5,45,"°"],["Target distance",0,10,0.5,5," m"],["Maximum range",1,10,0.5,6," m"]],(out,[angle,half,d,r])=>{
      const p=M.directional(angle,half,d,r),s=svgEl("svg",out,{viewBox:"0 0 272 238",role:"img","aria-label":"Top-down angular and distance test",class:"cp-lab-plot"});
      const cx=136,cy=119,scale=10.5,rad=t=>t*Math.PI/180,xy=(a,len)=>[cx+Math.cos(rad(a))*len*scale,cy-Math.sin(rad(a))*len*scale];
      const a=xy(half,r),b=xy(-half,r),target=xy(angle,d);
      svgEl("path",s,{d:"M"+cx+" "+cy+" L"+a.join(" ")+" A"+r*scale+" "+r*scale+" 0 0 1 "+b.join(" ")+" Z",fill:"var(--text-accent)","fill-opacity":".14",stroke:"var(--text-accent)","stroke-width":1.5});
      svgEl("path",s,{d:"M"+cx+" "+cy+" H"+(cx+r*scale),stroke:"currentColor","stroke-dasharray":"4 3","stroke-opacity":".6"});
      svgEl("circle",s,{cx,cy,r:4,fill:"currentColor"});
      svgEl("line",s,{x1:cx,y1:cy,x2:target[0],y2:target[1],stroke:"currentColor","stroke-opacity":".5"});
      svgEl("circle",s,{cx:target[0],cy:target[1],r:5,fill:"var(--background-primary)",stroke:"currentColor","stroke-width":2});
      rows(out,[["Dot product",d===0?"Undefined (zero distance)":fmt(p.dot,4)],["Threshold",fmt(p.threshold,4)],["Within angle",p.angular?"Yes":"No"],["Angular margin",d===0?"Undefined":fmt(half-Math.abs(angle))+"°"],["Within range",p.inRange?"Yes":"No"],["Range margin",fmt(r-d)+" m"],["Eligible",p.eligible?"Yes":"No"]]);
      result(out,"This checks angle and distance only. Walls and other eligibility rules are separate.");
      return p.eligible?"Target eligible.":"Target not eligible.";
    });
  }
  function interpolation(root,id) {
    numerical(root,id,[["Elapsed fraction",0,1,0.05,0.25,""]],(out,[t])=>{
      const v=M.interpolate(t),samples=Array.from({length:41},(_,i)=>i/40);
      plot(out,"Smoothstep and linear fractions against normalized time",[samples.map(x=>[x,M.interpolate(x).smoothstep]),samples.map(x=>[x,x])],1,1,[t,v.smoothstep]);
      el("p",out,"Solid: smoothstep. Dashed: linear.","cp-lab-legend");
      bar(out,"Linear path position",fmt(2*v.linear,4)+" / 2 m",v.linear);bar(out,"Smoothstep path position",fmt(2*v.smoothstep,4)+" / 2 m",v.smoothstep);rows(out,[["Linear position",fmt(2*v.linear,4)+" m"],["Smoothstep position",fmt(2*v.smoothstep,4)+" m"]]);
      return "Linear "+fmt(2*v.linear,4)+" meters; smoothstep "+fmt(2*v.smoothstep,4)+" meters.";
    });
  }

  function newLabs(root,id) {
    let referencePresent=true,referenceControl;
    const defs={
      "corrective-economy":[[["Starting stock",0,100,5,60,""],["Income per round",0,20,1,10,""],["Target stock",0,100,5,30,""],["Correction strength",0,2,.1,.5,""],["Rounds",1,20,1,10,""]],(out,[s,i,t,g,n])=>{const r=M.correctiveEconomy(s,i,t,g,n),max=Math.max(t,1,...r.map(x=>x.stock));plot(out,"Stock by round",[r.map(x=>[x.round,x.stock]),[[0,t],[n,t]]],n,max);rows(out,[["Final stock",fmt(r.at(-1).stock)],["Target",t],["Final spending",fmt(r.at(-1).spend)]]);result(out,"Solid: stock. Dashed: target. Spending is bounded by available resources.");return "Final stock "+fmt(r.at(-1).stock);}],

      "traversal-exposure":[[["Uncovered distance",0,30,1,12," m"],["Movement speed",1,10,.5,4," m/s"],["Safe interval",0,8,.5,2.5," s"]],(out,[d,v,w])=>{const r=M.traversalExposure(d,v,w);const max=Math.max(r.exposure,w,1);bar(out,"Crossing time",fmt(r.exposure)+" s",r.exposure/max);bar(out,"Safe interval",fmt(w)+" s",w/max);rows(out,[["Time margin",fmt(r.margin)+" s"],["Distance within interval",fmt(r.maxDistance)+" m"]]);result(out,"Constant speed, straight route, no acceleration or cover entry delay.");return "Time margin "+fmt(r.margin)+" seconds.";}],
      "branch-convergence":[[["Choices per stage",2,4,1,2,""],["Decision stages",1,6,1,4,""]],(out,[c,n])=>{const r=M.branchConvergence(c,n);const max=r.treeScenes;bar(out,"Distinct tree scenes",r.treeScenes,r.treeScenes/max);bar(out,"Shared scenes",r.sharedScenes,r.sharedScenes/max);rows(out,[["Possible choice histories",r.profiles],["Local response variants if one per choice",r.localVariants]]);result(out,"Assumes every choice sequence is possible. Counts exclude the initial scene; local responses, shared scenes and full-tree scenes are different units of work. Cross-stage conditional content and testing still need budgeting.");return r.profiles+" histories; "+r.treeScenes+" distinct tree scenes."; }],
      "sensor-frequency":[[["Active agents",1,300,1,120,""],["Samples per second per agent",1,60,1,10," Hz"],["Player speed",0,12,.5,6," m/s"]],(out,[a,h,v])=>{const r=M.sensorFrequency(a,h,v);const xs=Array.from({length:60},(_,i)=>i+1);plot(out,"Sampling delay travel bound by frequency",[xs.map(x=>[x,M.sensorFrequency(a,x,v).distance])],60,Math.max(v,1),[h,r.distance]);rows(out,[["Queries per second",r.queries],["Ideal maximum sampling delay",fmt(r.interval*1000,1)+" ms"],["Additional travel bound",fmt(r.distance)+" m"]]);result(out,"Workload count is not CPU time. Assumes regular sampling and immediate detection at the next sample.");return r.queries+" queries per second."; }],
      "damage-breakpoints":[[["Target health",10,200,5,60,""],["Damage per hit",1,50,1,19,""],["Attack interval",.25,2,.25,.5," s"]],(out,[h,d,i])=>{const a=M.damageBreakpoints(h,d,i),b=M.damageBreakpoints(h,d+1,i);const points=Array.from({length:51},(_,j)=>j+1).flatMap(x=>x===1?[[1,M.damageBreakpoints(h,1,i).hits]]:[[x,M.damageBreakpoints(h,x-1,i).hits],[x,M.damageBreakpoints(h,x,i).hits]]);plot(out,"Hits required by integer damage", [points],51,h,[d,a.hits]);rows(out,[["Current hits",a.hits],["With one more damage",b.hits],["First hit to defeat",fmt(a.time)+" s"],["With one more damage",fmt(b.time)+" s"],["Overkill",a.overkill],["Next lower hit count requires",a.hits===1?"Already one hit":Math.ceil(h/(a.hits-1))+" damage"]]);return a.hits+" hits versus "+b.hits+" hits."; }],
      "cohort-mix":[[["A: experienced share",0,100,5,80,"%"],["B: experienced share",0,100,5,20,"%"],["Reference experienced share",0,100,5,50,"%"]],(out,[a,b,w])=>{const r=M.cohortMix([80,20],[90,30],a,b,w);for(const [label,value] of [["A observed",r.rawA],["B observed",r.rawB],["A standardized",r.adjustedA],["B standardized",r.adjustedB]])bar(out,label,fmt(value)+"%",value/100);const signed=v=>(v>0?"+":"")+fmt(v)+" percentage points";rows(out,[["Observed difference (B minus A)",signed(r.rawB-r.rawA)],["Standardized difference (B minus A)",signed(r.adjustedB-r.adjustedA)]]);result(out,"Fixed fictional completion rates: A 80% / 20%; B 90% / 30% (experienced / new). Standardization is descriptive, not causal.");return "Observed A "+fmt(r.rawA)+" percent, B "+fmt(r.rawB)+" percent."; }],
      "authoring-validation":[[["Minimum",0,20,1,3,""],["Maximum",0,20,1,12,""],["Default",0,20,1,8,""]],(out,[a,b,v])=>{const r=M.authoringValidation(a,b,v,referencePresent);if(a<=b){const graph=svgEl("svg",out,{viewBox:"0 0 272 76",role:"img","aria-label":"Supported range from "+a+" to "+b+"; default "+v,class:"cp-lab-plot"});const x=n=>20+n/20*232;svgEl("line",graph,{x1:20,y1:34,x2:252,y2:34,stroke:"currentColor","stroke-opacity":".35","stroke-width":2});svgEl("line",graph,{x1:x(a),y1:34,x2:x(b),y2:34,stroke:"var(--text-accent)","stroke-width":7,"stroke-linecap":"round"});svgEl("circle",graph,{cx:x(v),cy:34,r:6,fill:"var(--background-primary)",stroke:"currentColor","stroke-width":2});for(const [n,y] of [[0,62],[20,62],[v,16]])svgEl("text",graph,{x:x(n),y,"text-anchor":"middle","font-size":11,fill:"currentColor"}).textContent=String(n);}else result(out,"Invalid range: minimum exceeds maximum.");rows(out,[["Errors",r.errors.join("; ")||"None"],["Warnings",r.warnings.join("; ")||"None"],["Publish eligibility",r.errors.length?"Blocked":"Allowed by these checks"]]);result(out,"Boundary defaults are warnings under this fictional project policy, not universal errors.");return r.errors.length+" errors, "+r.warnings.length+" warnings."; },{setup(actions,update){const l=el("label",actions,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=true;referenceControl=c;el("span",l,"Required reference assigned");c.addEventListener("change",()=>{referencePresent=c.checked;update();});},reset(){referencePresent=true;referenceControl.checked=true;}}],

      "resource-capacity":[[["Capacity",1,30,1,10,""],["Income per round",0,20,1,8,""],["Desired spending",0,20,1,6,""],["Rounds",1,20,1,8,""]],(out,[cap,inc,spend,n])=>{
        const a=M.resourceCapacity(0,inc,spend,cap,n),b=M.resourceCapacity(0,inc,spend,cap,n,true),sum=(arr,key)=>arr.reduce((s,r)=>s+r[key],0);
        plot(out,"Stored resources by round",[a.map(r=>[r.round,r.balance]),b.map(r=>[r.round,r.balance])],n,cap);
        el("p",out,"Solid: earn then spend. Dashed: spend then earn.","cp-lab-legend");
        rows(out,[["Earn first: overflow",sum(a,"overflow")],["Earn first: unmet spending",sum(a,"shortfall")],["Spend first: overflow",sum(b,"overflow")],["Spend first: unmet spending",sum(b,"shortfall")],["Earn first: final stock",a.at(-1).balance],["Spend first: final stock",b.at(-1).balance]]);
        return "Overflow "+sum(a,"overflow")+" versus "+sum(b,"overflow")+".";
      }],
      "effect-stacking":[[["Duration",1,10,1,5," ticks"],["Second application",0,12,1,3," ticks"],["Magnitude per effect",1,10,1,2,""],["Inspect tick",0,22,1,4,""]],(out,[d,r,m,t])=>{
        const v=M.effectStacking(d,r,m,t),end=Math.max(d,r+d,t,1),samples=Array.from({length:end+1},(_,i)=>i);
        const stair=key=>samples.flatMap(i=>i===0?[[0,M.effectStacking(d,r,m,0)[key]]]:[[i,M.effectStacking(d,r,m,i-1)[key]],[i,M.effectStacking(d,r,m,i)[key]]]);
        plot(out,"Effect magnitude by tick",[stair("independent"),stair("refresh")],end,2*m,[t,v.independent]);
        el("p",out,"Solid: independent additive instances. Dashed: one refreshed instance.","cp-lab-legend");
        rows(out,[["Independent magnitude",v.independent],["Refreshed magnitude",v.refresh],["Independent total magnitude-ticks",2*d*m],["Refreshed total magnitude-ticks",(d+Math.min(r,d))*m],["Overlap duration",Math.max(0,d-r)+" ticks"],["Independent peak",r<d?2*m:m],["Refreshed peak",m]]);
        return "At tick "+t+": independent "+v.independent+", refresh "+v.refresh+".";
      }],
      "wave-trigger":[[["First wave clear",2,24,1,14," s"],["Scheduled next wave",2,24,1,10," s"],["Minimum recovery",0,8,1,2," s"]],(out,[c,s,r])=>{const v=M.waveTrigger(c,s,r);const starts=[["Fixed",s,v.fixed],["On clear",c,v.onClear],["Hybrid",c+v.hybrid,v.hybrid]],max=Math.max(c,s,c+r,1);const g=svgEl("svg",out,{viewBox:"0 0 320 146",role:"img","aria-label":"First-wave clear and next-wave trigger times",class:"cp-lab-plot"}),x=t=>76+t/max*224;for(const [i,[name,start,gap]] of starts.entries()){const y=28+i*38;svgEl("text",g,{x:4,y:y+4,"font-size":11,fill:"currentColor"}).textContent=name;svgEl("line",g,{x1:x(0),y1:y,x2:x(c),y2:y,stroke:"var(--text-accent)","stroke-width":7,"stroke-opacity":".5"});svgEl("line",g,{x1:x(start),x2:x(start),y1:y-10,y2:y+10,stroke:"currentColor","stroke-width":2});}svgEl("line",g,{x1:x(c),x2:x(c),y1:12,y2:116,stroke:"var(--text-accent)","stroke-dasharray":"3 3"});svgEl("text",g,{x:x(c),y:130,"text-anchor":"middle","font-size":10,fill:"currentColor"}).textContent="Clear "+c+"s";rows(out,starts.flatMap(([name,start,gap])=>[[name+" start",fmt(start)+" s"],[name+" gap",fmt(gap)+" s"]]));el("p",out,"Bar: first-wave lifetime. Marker: next-wave start. Negative gap = overlap; positive gap = recovery.","cp-lab-legend");return "Fixed gap "+v.fixed+" seconds; hybrid gap "+v.hybrid+" seconds.";}],
      "upgrade-payback":[[["Upgrade price",0,100,5,30," credits"],["Base income",0,20,1,5," / turn"],["Extra income",0,10,1,3," / turn"],["Turns remaining",1,30,1,8,""]],(out,[c,b,g,n])=>{const v=M.upgradePayback(c,b,g,n);const turns=Array.from({length:n+1},(_,i)=>i),highest=Math.max(1,v.baseline,v.upgraded);plot(out,"Accumulated net income including purchase cost", [turns.map(t=>[t,b*t]),turns.map(t=>[t,(b+g)*t-c])],n,highest,null,-c);el("p",out,"Solid: no purchase. Dashed: upgrade. Negative values represent unrecovered purchase cost.","cp-lab-legend");rows(out,[["Turns to break even",v.payback===null?"Never":v.payback],["Without upgrade",v.baseline+" credits"],["With upgrade, net of cost",v.upgraded+" credits"],["Net advantage",v.net+" credits"]]);result(out,v.net<0?"Does not repay its price within this horizon.":v.net===0?"Breaks even.":"Repays its price within this horizon.");return "Net advantage "+v.net+" credits.";}],
      "cue-budget":[[["Hit time",200,1500,25,700," ms"],["Identifying cue time",0,1000,25,250," ms"],["Assumed recognition time",0,600,25,200," ms"],["Assumed response time",0,600,25,200," ms"]],(out,[h,c,r,a])=>{const v=M.cueBudget(h,c,r,a);const max=Math.max(h,c+r+a,1);const graph=svgEl("svg",out,{viewBox:"0 0 320 94",role:"img","aria-label":"Cue, recognition, response and hit timing",class:"cp-lab-plot"}),x=t=>12+t/max*296;for(const [start,duration,opacity] of [[0,c,.2],[c,r,.55],[c+r,a,.85]])svgEl("rect",graph,{x:x(start),y:30,width:duration/max*296,height:18,fill:"var(--text-accent)","fill-opacity":opacity});svgEl("line",graph,{x1:x(h),x2:x(h),y1:16,y2:61,stroke:"currentColor","stroke-width":2});svgEl("text",graph,{x:Math.min(287,Math.max(33,x(h))),y:12,"text-anchor":"middle","font-size":11,fill:"currentColor"}).textContent="Hit "+h+" ms";svgEl("text",graph,{x:12,y:80,"font-size":11,fill:"currentColor"}).textContent="Response completes: "+(c+r+a)+" ms";el("p",out,"Left to right: time before cue, recognition, response.","cp-lab-legend");rows(out,[["Time after identifying cue",v.available+" ms"],["Assumed recognition + response",v.required+" ms"],["Remaining margin",v.margin+" ms"]]);result(out,"This is a timing budget, not a prediction of human reaction or fairness. Test the assumptions with players.");return "Timing margin "+v.margin+" milliseconds.";}],
      "vector-projection":[[["Player X",-2,8,.1,4," m"],["Player Y",0,5,.1,3," m"]],(out,[x,y])=>{
        const r=M.projection(x,y),s=svgEl("svg",out,{viewBox:"0 0 272 170",role:"img","aria-label":"Player and projected point on rail",class:"cp-lab-plot"}),X=v=>60+v*23,Y=v=>145-v*23;
        svgEl("line",s,{x1:X(0),y1:Y(0),x2:X(6),y2:Y(0),stroke:"currentColor","stroke-width":5});
        svgEl("line",s,{x1:X(x),y1:Y(y),x2:X(r.q),y2:Y(0),stroke:"var(--text-accent)","stroke-dasharray":"4 3"});
        [[x,y,"P"],[r.q,0,"Q"]].forEach(([a,b,l])=>{svgEl("circle",s,{cx:X(a),cy:Y(b),r:5,fill:"var(--text-accent)"});svgEl("text",s,{x:X(a),y:Y(b)-9,fill:"currentColor","text-anchor":"middle"}).textContent=l;});
        rows(out,[["Closest point","("+fmt(r.q)+", 0)"],["Segment fraction",fmt(r.q/6,4)],["Projection classification",x<0?"Clamped to start":x>6?"Clamped to end":x===0?"At start endpoint":x===6?"At end endpoint":"Interior"],["Distance",fmt(r.distance)+" m"]]);return "Distance "+fmt(r.distance)+" meters."; }],
      "damage-falloff":[[["Distance",0,8,.1,4," m"]],(out,[d])=>{const r=M.falloff(d),xs=Array.from({length:81},(_,i)=>i/10);const graph=plot(out,"Damage by distance",[xs.map(x=>[x,M.falloff(x).linear]),xs.map(x=>[x,M.falloff(x).quadratic])],8,40,[d,r.linear]);svgEl("circle",graph,{cx:40+d/8*216,cy:140-r.quadratic/40*120,r:4,fill:"currentColor",stroke:"var(--background-primary)","stroke-width":1.5});rows(out,[["Inspected distance",fmt(d)+" m"]]);el("p",out,"Solid: linear. Dashed: quadratic.","cp-lab-legend");rows(out,[["Linear damage",fmt(r.linear)],["Quadratic damage",fmt(r.quadratic)],["Hits for 100 health, linear",r.linear?Math.ceil(100/r.linear):"Impossible"],["Hits for 100 health, quadratic",r.quadratic?Math.ceil(100/r.quadratic):"Impossible"]]);return "Linear "+fmt(r.linear)+", quadratic "+fmt(r.quadratic);}],
      "half-life":[[["Half-life",.1,1.5,.05,.5," s"],["Elapsed time",0,3,.05,1," s"]],(out,[h,t])=>{const e=M.halfLife(t,h);plot(out,"Remaining error in meters by seconds",[Array.from({length:61},(_,i)=>[i/20,M.halfLife(i/20,h)])],3,10,[t,e]);rows(out,[["Elapsed half-lives",fmt(t/h,3)],["Remaining error",fmt(e,3)+" m"],["Distance covered",fmt(10-e,3)+" m"]]);return "Remaining error "+fmt(e,3)+" meters."; }],
      "movement-approach":[[["Target speed",2,12,.5,6," m/s"],["Acceleration",1,12,.5,4," m/s²"],["Approach",0,20,.5,3," m"]],(out,[v,a,d])=>{const r=M.approach(v,a,d);bar(out,"Available distance",fmt(d)+" m",d/Math.max(d,r.required));bar(out,"Required distance",fmt(r.required)+" m",r.required/Math.max(d,r.required));rows(out,[["Entry speed",fmt(r.speed)+" m/s"],["Target supported",d>=r.required?"Yes":"No"]]);return "Entry speed "+fmt(r.speed)+" meters per second."; }],
      "tooling-investment":[[["Useful variants",1,100,1,48,""],["Setup effort",0,12,.5,4," h"],["Manual authoring",1,30,1,8," min"],["Verification",0,15,1,3," min"]],(out,[n,s,m,v])=>{const r=M.investment(n,s,m,v),max=Math.max(r.manual,r.tool,1);const horizon=Math.max(n,Math.min(100,r.breakEven||0),1),end=M.investment(horizon,s,m,v);plot(out,"Cumulative authoring and verification hours by useful variant count",[[[0,0],[horizon,end.manual/60]],[[0,s],[horizon,end.tool/60]]],horizon,Math.max(end.manual,end.tool,1)/60);el("p",out,"Solid: manual. Dashed: tool-assisted.","cp-lab-legend");bar(out,"Manual",fmt(r.manual/60)+" h",r.manual/max);bar(out,"Tool-assisted",fmt(r.tool/60)+" h",r.tool/max);rows(out,[["Break-even quantity",r.breakEven],["Net minutes saved",r.manual-r.tool]]);return "Net minutes saved "+(r.manual-r.tool);}],
      "reward-thresholds":[[["Starting currency",0,8,1,2,""]],(out,[s])=>{const r=M.threshold(s);bar(out,"Guaranteed +6",fmt(r.guaranteed*100)+"%",r.guaranteed);bar(out,"Equal chance +0 or +12",fmt(r.variable*100)+"%",r.variable);result(out,"Both expected rewards equal six. Target: eight currency.");return "Guaranteed "+r.guaranteed*100+" percent; variable "+r.variable*100+" percent."; }],
      "reinforcing-feedback":[[["Stock-dependent income",0,25,1,10,"%"]],(out,[rate])=>{const data=M.reinforcing(rate),fixed=M.reinforcing(0);plot(out,"Resource stock by turn",[data,fixed],8,Math.max(50,data.at(-1)[1]));el("p",out,"Solid: stock-dependent. Dashed: constant income.","cp-lab-legend");rows(out,[["Stock-dependent final stock",fmt(data.at(-1)[1])],["Constant final stock",50],["Additional stock",fmt(data.at(-1)[1]-50)],["Next stock-dependent income",fmt(5+data.at(-1)[1]*rate/100)],["Next constant income",5]]);return "Final stock "+fmt(data.at(-1)[1]);}],
      "signal-bench":[[["Press tick",0,8,1,2,""],["Buffer lifetime",0,3,1,3," ticks"],["Confirmation delay",0,2,1,2," ticks"],["Window opening",4,5,1,5,""]],(out,[p,b,d,o])=>{const r=M.signalBench(p,b,d,o);rows(out,[["Legal window",o+" through 6"],["Request expiry",p+b],["Accepted tick",r?r.accepted:"None"],["Confirmed tick",r?r.confirmed:"None"],["Acceptance delay",r?(r.accepted-p)*20+" ms":"Not applicable"],["Confirmation delay from press",r?(r.confirmed-p)*20+" ms":"Not applicable"]]);return r?"Accepted at "+r.accepted+", confirmed at "+r.confirmed:"Request rejected."; }],
      "missing-outcomes":[[["Recorded completions",0,20,1,12,""],["Missing outcomes",0,20,1,3,""]],(out,[c,m])=>{if(c+m>20){result(out,"Invalid counts: completions plus missing outcomes cannot exceed 20 starts. Adjust either input.");return "Invalid counts."; }const r=M.missingOutcomes(c,m);bar(out,"Known completions",c+" / 20",c/20);bar(out,"Unknown outcomes",m+" / 20",m/20);bar(out,"Known non-completions",(20-c-m)+" / 20",(20-c-m)/20);rows(out,[["Known non-completions",20-c-m],["Documented completion",fmt(r.lower*100)+"%"],["Complete-case rate",r.completeCase===null?"Undefined":fmt(r.completeCase*100,1)+"%"],["Possible completion fraction",fmt(r.lower*100)+"% to "+fmt(r.upper*100)+"%"]]);result(out,"These are bounds for this group, not a confidence interval.");return "Possible completion "+fmt(r.lower*100)+" to "+fmt(r.upper*100)+" percent."; }]
    };
    if(defs[id])return numerical(root,id,...defs[id]);
    const body=header(root,id);
    if(id==="director-cycle"){
      const controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output");
      out.setAttribute("role","status");let s,trace;
      const settings=[["Enemy lifetime (ticks)",1,8,4],["Concurrent capacity",1,4,2],["Recovery (ticks)",0,5,2]].map(([name,min,max,initial])=>slider(controls,name,min,max,1,initial,"",()=>reset()));
      function reset(){s={enemies:[],rest:0,reason:"No request",tick:0,active:0,spawned:false};trace=[];draw();}
      function advance(request){s=M.directorLifetimeStep(s,request,settings[1].value(),settings[2].value(),settings[0].value());trace.push(s);if(trace.length>8)trace.shift();draw();}
      button(actions,"Request spawn",()=>advance(true));button(actions,"No request",()=>advance(false));button(actions,"Reset",()=>{settings.forEach(x=>x.reset());reset();});
      function draw(){out.replaceChildren();const cap=settings[1].value();rows(out,[["Tick",s.tick],["Active enemies",s.active+" / "+cap],["Recovery remaining",s.rest],["Last request",s.reason],["Next request preview",M.directorLifetimeStep(s,true,cap,settings[2].value(),settings[0].value()).reason]]);
        const slots=el("div",out,undefined,"cp-sim-slots");for(let i=0;i<cap;i++){const cell=el("div",slots,undefined,"cp-sim-slot"),remaining=s.enemies[i]||0;cell.dataset.active=String(remaining>0);const icon=svgEl("svg",cell,{viewBox:"0 0 40 40","aria-hidden":"true"});if(remaining){svgEl("circle",icon,{cx:20,cy:12,r:6,fill:"currentColor"});svgEl("path",icon,{d:"M10 34 V25 Q10 19 20 19 Q30 19 30 25 V34 Z",fill:"currentColor"});}else svgEl("rect",icon,{x:8,y:8,width:24,height:24,rx:4,fill:"none",stroke:"currentColor","stroke-dasharray":"3 3"});el("span",cell,remaining?"Enemy · "+remaining+(remaining===1?" tick":" ticks"):"Empty slot");const track=el("div",cell,undefined,"cp-sim-track");el("div",track,undefined,"cp-sim-fill").style.width=(100*remaining/settings[0].value())+"%";}
        const timeline=el("div",out,undefined,"cp-sim-events");for(const v of trace.slice(-8)){const tile=el("div",timeline,undefined,"cp-sim-event");tile.dataset.reason=v.reason;el("strong",tile,String(v.tick));el("span",tile,v.reason);el("small",tile,v.active+" active");}
        result(out,"Expire enemies, decrement recovery, then evaluate the request. Changing settings restarts the trace.");}
      reset();return;
    }
    if(["action-economy","awareness-trace","expedition-return","transaction-debugger"].includes(id)){
      const configs={
        "action-economy":{start:M.actionEconomyStart,actions:["Move","Attack","Guard","End turn"],step:M.actionEconomyStep,legal:M.actionEconomyActions,display:s=>[["Turn",s.turn],["Action points",s.ap],["Health",s.hp],["Enemy health",s.enemy],["Position",s.near?"Near":"Far"],["Guard",s.guard?"Active":"Inactive"]],message:s=>s.enemy===0?"Victory.":s.hp===0?"Defeated.":"Choose an action. End turn triggers a two-damage enemy attack unless guarded."},
        "awareness-trace":{start:()=>({evidence:0,alert:false,tick:0}),actions:["Visible sample","Hidden sample"],step:(s,a)=>M.awarenessStep(s,a==="Visible sample"),display:s=>[["Tick",s.tick],["Evidence",s.evidence+" / 6"],["Awareness",s.alert?"Alert":"Not alert"]],message:s=>s.alert?"Alert persists until evidence reaches zero.":"Detection occurs at six evidence.",meter:s=>[s.evidence,6]},
        "expedition-return":{start:M.expeditionStart,actions:["Explore","Return"],step:M.expeditionStep,legal:M.expeditionActions,display:s=>[["Depth",s.depth],["Fuel remaining",s.fuel],["Return fuel needed",s.depth],["Unbanked loot",s.status==="Returned"?0:s.loot],["Banked loot",s.banked],["Status",s.status]],message:s=>s.status==="Stranded"?"Insufficient fuel to return. Unbanked loot cannot be recovered in this fixture.":s.status==="Returned"?"Expedition complete.":"Each exploration step costs one fuel; returning costs one per depth."},
        "director-cycle":{start:()=>({active:0,rest:0,spawned:false,tick:0}),actions:["Request spawn","No request"],step:(s,a)=>M.directorStep(s,a==="Request spawn",2,2),display:s=>[["Tick",s.tick],["Active enemies",s.active+" / 2"],["Recovery remaining",s.rest],["Spawn accepted",s.spawned?"Yes":"No"]],message:s=>"Each tick removes one active enemy before evaluating the request. Clearing the last starts recovery."},
        "transaction-debugger":{start:()=>({phase:"Ready",balance:4,grants:0}),actions:["Request","Commit","Cancel"],step:M.transactionStep,display:s=>[["Phase",s.phase],["Balance",s.balance],["Grants",s.grants]],message:s=>"One operation identity. Duplicate requests or commits cannot grant another item."}
      };
      const c=configs[id],actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");let s=c.start(),history=[],trace=[s];
      function act(a){const n=c.step(s,a);history.push(a+(n===s?" (ignored)":""));s=n;trace.push(s);if(history.length>8)history.shift();if(trace.length>15)trace.shift();draw();}
      const buttons=c.actions.map(a=>button(actions,a,()=>act(a)));
      function draw(){out.replaceChildren();
        if(id==="action-economy"){
          const field=el("div",out,undefined,"cp-combat-field"),legal=c.legal(s);
          for(let i=0;i<5;i++){const cell=el("div",field,undefined,"cp-combat-cell");
            if(i===(s.near?3:0)){const token=el("span",cell,"P","cp-lab-token");if(s.guard)token.dataset.guarded="true";el("small",cell,"Player");}
            else if(i===3&&!s.near){const b=button(cell,"Move",()=>act("Move"));b.setAttribute("aria-label","Move to attack range (1 AP)");b.disabled=!legal.includes("Move");el("small",cell,"1 AP");}
            else if(i===4){const b=button(cell,s.enemy?"E":"×",()=>act("Attack"));b.className="cp-lab-token cp-lab-enemy";b.setAttribute("aria-label","Attack enemy (2 AP)");b.disabled=!legal.includes("Attack");el("small",cell,s.enemy?"Enemy":"Defeated");}
          }
          bar(out,"Player health",s.hp+" / 4",s.hp/4);bar(out,"Enemy health",s.enemy+" / 4",s.enemy/4);bar(out,"Action points",s.ap+" / 3",s.ap/3);
        }
        if(id==="awareness-trace"){
          const scene=svgEl("svg",out,{viewBox:"0 0 320 110",class:"cp-lab-plot cp-awareness-scene",role:"img","aria-label":s.tick===0?"No sample yet":history.at(-1)==="Visible sample"?"Player visible to guard":"Player behind cover"});
          svgEl("path",scene,{d:"M55 55 L245 10 L245 100 Z",fill:"var(--text-accent)","fill-opacity":".12"});
          svgEl("circle",scene,{cx:55,cy:55,r:17,fill:"var(--background-secondary)",stroke:"var(--text-accent)","stroke-width":2});
          const visible=history.at(-1)==="Visible sample";const label=(x,y,t)=>{svgEl("text",scene,{x,y,fill:"currentColor","font-size":12,"text-anchor":"middle"}).textContent=t;};
          label(55,59,"G");label(55,87,s.alert?"Alert":"Guard");svgEl("rect",scene,{x:180,y:65,width:16,height:37,rx:2,fill:"currentColor","fill-opacity":".55"});
          if(s.tick){svgEl("circle",scene,{cx:visible?210:220,cy:visible?38:88,r:13,fill:"var(--background-primary)",stroke:"currentColor","stroke-width":2});label(visible?210:220,visible?42:92,"P");}else label(220,55,"No sample");
          const recent=trace.slice(-15);plot(out,"Recent awareness samples",[recent.map((v,i)=>[i,v.evidence])],Math.max(14,recent.length-1),6,[recent.length-1,s.evidence]);
        }
        if(id==="expedition-return"){
          const forecast=M.expeditionForecast(s);bar(out,"Remaining fuel",s.fuel+" / 8",s.fuel/8);bar(out,"Return requirement",forecast.returnCost+" / 8",forecast.returnCost/8);rows(out,[["Return margin",forecast.margin===null?"Not applicable":String(forecast.margin)+" fuel"],["After next exploration",forecast.nextMargin===null?"Not applicable":String(forecast.nextMargin)+" fuel"]]);
          const map=el("div",out,undefined,"cp-expedition-map");for(let i=0;i<=5;i++){const row=el("div",map,undefined,"cp-expedition-stop");const here=s.status==="Returned"?i===0:i===s.depth;const marker=el("span",row,here?"P":String(i),"cp-expedition-marker");marker.dataset.here=String(here);const label=el("div",row);el("strong",label,i===0?"Base camp":"Depth "+i);el("small",label,i===0?"Bank loot":i+" loot · "+i+" fuel to return");if(i===s.depth+1||i===0){const action=i===0?"Return":"Explore";if(c.legal(s).includes(action)){button(row,i===0?"Return to base":"Explore here",()=>act(action));}}}
        }
        if(id==="transaction-debugger"){
          const graph=el("div",out,undefined,"cp-tx-graph");for(const [i,phase] of ["Ready","Pending","Committed"].entries()){if(i)el("span",graph,i===1?"Request ↓   ↑ Cancel":"Commit ↓","cp-lab-legend");const node=el("div",graph,phase+(s.phase===phase?" · Current":""),"cp-lab-phase");node.dataset.active=String(s.phase===phase);}
          const ledger=el("div",out,undefined,"cp-tx-ledger");ledger.dataset.balance=s.balance;ledger.dataset.grants=s.grants;for(const [label,value,max] of [["Currency",s.balance,4],["Items",s.grants,1]]){const cell=el("div",ledger);el("strong",cell,label+" · "+value);const pips=el("div",cell,undefined,"cp-tx-pips");for(let i=0;i<max;i++){const pip=el("span",pips,i<value?"●":"○");pip.dataset.active=String(i<value);}}
        }
        if(id==="action-economy")rows(out,[["Turn",s.turn],["Guard",s.guard?"Active":"Inactive"],["Damage if ending turn now",s.hp===0||s.enemy===0?"Not applicable":s.guard?0:Math.min(2,s.hp)]]);else if(id==="expedition-return")rows(out,[["Unbanked loot",s.status==="Returned"?0:s.loot],["Banked loot",s.banked],["Status",s.status]]);else if(id==="awareness-trace")rows(out,[["Tick",s.tick],["Awareness",s.alert?"Alert":"Not alert"],[s.alert?"Hidden samples to clear alert":"Visible samples to alert",s.alert?s.evidence:Math.ceil((6-s.evidence)/2)]]);else if(id!=="transaction-debugger")rows(out,c.display(s));if(c.meter){const [v,m]=c.meter(s);bar(out,"Evidence",v+" / "+m,v/m);}result(out,c.message(s));el("p",out,history.slice(-6).join(" → ")||"No actions yet.","cp-lab-legend");if(c.legal){const allowed=c.legal(s);buttons.forEach((b,i)=>b.disabled=!allowed.includes(c.actions[i]));}}
      button(body,"Reset",()=>{s=c.start();history=[];trace=[s];draw();});draw();return;
    }
    if(id==="seasonal-allowance"||id==="eligible-weights"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const defaults=id==="seasonal-allowance"?[true,false,true,true]:[true,true,true];
      const inputs=defaults.map((v,i)=>{const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=v;el("span",l,id==="seasonal-allowance"?"Play week "+(i+1):["Common room (weight 6)","Rare room (weight 3)","Special room (weight 1)"][i]);c.addEventListener("change",draw);return c;});
      function draw(){out.replaceChildren();const v=inputs.map(c=>c.checked);if(id==="seasonal-allowance"){const a=M.seasonalAllowance(v,false),b=M.seasonalAllowance(v,true);plot(out,"Cumulative seasonal progress by week",[[[0,0],...a.map(x=>[x.week,x.total])],[[0,0],...b.map(x=>[x.week,x.total])]],4,40);el("p",out,"Solid: expiry. Dashed: carry.","cp-lab-legend");rows(out,a.map((x,i)=>["Week "+x.week+" earned (expire / carry)",x.earned+" / "+b[i].earned]));rows(out,b.map(x=>["Week "+x.week+" unused carried allowance",x.bank]));rows(out,[["Expiring total",a.at(-1).total],["Carried total",b.at(-1).total]]);result(out,"Ten allowance per week; up to twenty earned per attended week.");}else{const r=M.eligibleWeights([6,3,1],v);r.probabilities.forEach((p,i)=>bar(out,["Common","Rare","Special"][i]+(v[i]?"":" (excluded)"),fmt(p*100,1)+"%",p));rows(out,[["Eligible rooms",v.filter(Boolean).length+" / 3"],["Effective weight total",r.total]]);result(out,r.total?"Probabilities are normalized over eligible rooms only.":"No eligible candidate. Do not sample.");}}
      button(body,"Reset",()=>{inputs.forEach((c,i)=>c.checked=defaults[i]);draw();});draw();return;
    }
    if(id==="constraint-builder"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const checks=["Require key before gate","Require rest before gate"].map(name=>{const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=true;el("span",l,name);c.addEventListener("change",draw);return c;});
      const label=el("label",controls,"Total budget ","cp-lab-control"),budget=el("select",label);for(const v of [3,4,5,6]){const o=el("option",budget,String(v));o.value=v;}budget.value=4;budget.addEventListener("change",draw);
      let prefix=[],show=false;
      const actions=el("div",body,undefined,"cp-lab-actions");
      const roomButtons=["Key","Rest","Gate"].map(name=>button(actions,"Add "+name,()=>{prefix.push(name);show=false;draw();}));
      const undo=button(actions,"Undo room",()=>{prefix.pop();show=false;draw();});
      const reveal=button(actions,"Show valid completions",()=>{show=!show;draw();});
      button(body,"Reset",()=>{checks.forEach(c=>c.checked=true);budget.value=4;prefix=[];show=false;draw();});
      function sequence(parent,items){const strip=el("div",parent,undefined,"cp-room-sequence");items.forEach((room,i)=>{if(i)el("span",strip,"→","cp-room-arrow");roomTile(strip,room);});}
      function draw(){out.replaceChildren();const cost=prefix.reduce((n,r)=>n+(r==="Rest"?2:1),0),limit=Number(budget.value),valid=M.constraintPaths(checks[0].checked,checks[1].checked,limit,prefix);
        bar(out,"Budget used",cost+" / "+limit,cost/limit);sequence(out,[...prefix,...Array(3-prefix.length).fill("Empty")]);
        roomButtons.forEach(b=>b.disabled=prefix.length===3);undo.disabled=!prefix.length;reveal.textContent=show?"Hide valid completions":"Show valid completions";reveal.setAttribute("aria-expanded",String(show));
        result(out,prefix.length===3?(valid.length?"Valid sequence.":"Invalid sequence."):valid.length?"Valid completions remaining: "+valid.length:"No valid completion remains for this prefix.");
        if(show){el("p",out,"All valid completions of the current prefix","cp-lab-legend");for(const p of valid)sequence(out,p);if(!valid.length)el("p",out,"None.");}
      }
      draw();return;
    }
    if(id==="cooperative-coordination"){
      const choices=["Hold","Cross","Wait"],selected=["Hold","Cross"];let resolved=null;
      const controls=el("div",body,undefined,"cp-lab-controls"),groups=[];
      for(let i=0;i<2;i++){const group=el("div",controls,undefined,"cp-coop-actions");el("p",group,"Player "+(i?"B":"A"));const buttons=choices.map(a=>{const b=button(group,a,()=>{selected[i]=a;resolved=null;draw();});b.setAttribute("aria-label","Player "+(i?"B":"A")+": "+a);return b;});groups.push(buttons);}
      const out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const commands=el("div",body,undefined,"cp-lab-actions");
      button(commands,"Resolve",()=>{resolved=M.coordination(...selected);draw();});
      button(commands,"Reset",()=>{selected.splice(0,2,"Hold","Cross");resolved=null;draw();});
      function draw(){out.replaceChildren();groups.forEach((g,i)=>g.forEach((b,j)=>b.setAttribute("aria-pressed",String(selected[i]===choices[j]))));
        const s=svgEl("svg",out,{viewBox:"0 0 320 150",class:"cp-lab-plot cp-coop-scene",role:"img","aria-label":resolved?"Gate "+(resolved.holders?"open":"closed")+", player A "+(resolved.crossedA?"crossed":"at start")+", player B "+(resolved.crossedB?"crossed":"at start"):"Both players at start; actions not resolved"});
        const text=(x,y,value)=>{const t=svgEl("text",s,{x,y,"text-anchor":"middle",fill:"currentColor","font-size":11});t.textContent=value;};
        for(const y of [25,85])svgEl("rect",s,{x:12,y,width:296,height:49,rx:4,fill:"currentColor","fill-opacity":".045",stroke:"currentColor","stroke-opacity":".2"});
        svgEl("path",s,{d:resolved?.holders?"M160 24 V43 M160 115 V135":"M160 24 V135",stroke:"currentColor","stroke-width":6,"stroke-linecap":"round"});
        text(160,14,resolved?(resolved.holders?"Gate open":"Gate closed"):"Gate unresolved");
        for(let i=0;i<2;i++){const y=49+i*60,crossed=resolved&&(i?resolved.crossedB:resolved.crossedA),held=resolved&&selected[i]==="Hold";svgEl("rect",s,{x:22,y:y-13,width:27,height:26,rx:4,fill:held?"var(--text-accent)":"none",stroke:"currentColor","stroke-opacity":".7"});const x=crossed?263:held?35:87;svgEl("circle",s,{cx:x,cy:y,r:14,fill:"var(--background-primary)",stroke:"var(--text-accent)","stroke-width":3});text(x,y+4,i?"B":"A");}
        if(resolved)rows(out,[["Holders",resolved.holders],["Player A crossed",resolved.crossedA?"Yes":"No"],["Player B crossed",resolved.crossedB?"Yes":"No"]]);result(out,resolved?(resolved.crossedA||resolved.crossedB?"One player crosses while the other holds.":"No player crosses this tick."):"Choose both actions, then resolve the tick.");
      }
      draw();return;
    }
    if(id==="encounter-responses"||id==="clue-knowledge"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const inputs=[];
      function check(name,initial){const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=initial;el("span",l,name);c.addEventListener("change",draw);inputs.push({value:()=>c.checked,reset:()=>c.checked=initial});}
      function select(name,values,initial){const l=el("label",controls,name,"cp-lab-control"),s=el("select",l);for(const v of values){const o=el("option",s,String(v));o.value=v;}s.value=initial;s.addEventListener("change",draw);inputs.push({value:()=>s.value,reset:()=>s.value=initial});}
      if(id==="encounter-responses"){check("Melee rush",true);check("Ranged fire",true);check("Area denial",false);}
      if(id==="clue-knowledge"){check("Reveal clue: A is not safe",false);check("Reveal clue: B is not safe",false);}
      if(id==="cooperative-coordination"){select("Player A action",["Hold","Cross","Wait"],"Hold");select("Player B action",["Hold","Cross","Wait"],"Cross");}
      if(id==="constraint-builder"){check("Require key before gate",true);check("Require rest before gate",true);select("Total budget",[3,4,5,6],4);select("First room",["Any","Key","Rest","Gate"],"Any");}
      function draw(){out.replaceChildren();const v=inputs.map(i=>i.value());
        if(id==="encounter-responses"){const r=M.encounterResponses(...v),slots=el("div",out,undefined,"cp-sim-slots");for(const x of r){const cell=el("div",slots,undefined,"cp-sim-slot");cell.dataset.active=String(x.legal);el("strong",cell,x.action);el("small",cell,x.legal?"Available":"Blocked by "+x.reasons.join(", "));}result(out,r.filter(x=>x.legal).length+" available responses under these authored rules.");}
        if(id==="clue-knowledge"){const r=M.clueKnowledge(...v);const doors=el("div",out,undefined,"cp-sim-slots");for(const name of ["A","B","C"]){const cell=el("div",doors,undefined,"cp-sim-slot");cell.dataset.active=String(r.includes(name));const door=svgEl("svg",cell,{viewBox:"0 0 40 40","aria-hidden":"true"});svgEl("rect",door,{x:10,y:4,width:20,height:32,rx:2,fill:"none",stroke:"currentColor","stroke-width":2});svgEl("circle",door,{cx:25,cy:21,r:1.8,fill:"currentColor"});if(!r.includes(name))svgEl("path",door,{d:"M8 7 L32 34 M32 7 L8 34",stroke:"currentColor","stroke-width":3});el("strong",cell,"Door "+name);el("small",cell,r.includes(name)?"Possible":"Ruled out");}rows(out,[["Possible safe choices",r.join(", ")],["Number consistent with clues",r.length],["Actual safe choice","C"]]);result(out,r.length===1?"The clues uniquely identify the answer.":"The answer exists, but the revealed clues do not uniquely establish it.");}
        if(id==="cooperative-coordination"){const r=M.coordination(...v);const scene=el("div",out,undefined,"cp-lab-coop");for(const [name,action,crossed] of [["A",v[0],r.crossedA],["B",v[1],r.crossedB]]){const lane=el("div",scene,undefined,"cp-lab-coop-lane");el("span",lane,crossed?"Start":name+": "+action,"cp-lab-phase");el("span",lane,r.holders?"Open gate":"Closed gate","cp-lab-phase");el("span",lane,crossed?name+": Crossed":"Far side","cp-lab-phase");}rows(out,[["Player A crosses",r.crossedA?"Yes":"No"],["Player B crosses",r.crossedB?"Yes":"No"],["Players holding switch",r.holders]]);result(out,r.crossedA||r.crossedB?"One player crosses while the other holds.":"No player crosses this tick.");}
        if(id==="constraint-builder"){const r=M.constraintPaths(v[0],v[1],Number(v[2]),v[3]==="Any"?[]:[v[3]]);rows(out,[["Valid completions",r.length]]);for(const path of r){const strip=el("div",out,undefined,"cp-lab-phase-strip");for(const room of path)el("span",strip,room+" ("+(room==="Rest"?2:1)+")","cp-lab-phase");}result(out,r.length?"A valid completion exists.":"No amount of retrying this prefix can satisfy these constraints.");}
      }
      button(body,"Reset",()=>{inputs.forEach(i=>i.reset());draw();});draw();return;
    }
    if(id==="progression-route"){
      let s=M.progressionStart();const out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      function draw(){out.replaceChildren();const won=s.owned.includes("Gate"),legal=M.progressionActions(s);
        bar(out,"Investment points",s.budget+" / 5",s.budget/5);
        decisionGraph(out,{Mobility:[58,55],Power:[160,55],Bridge:[262,55],Gate:[160,204]},[["Mobility","Gate"],["Bridge","Gate"]],Object.entries({Mobility:2,Power:2,Bridge:2,Gate:3}).map(([name,cost])=>({name,detail:cost+" points",state:s.owned.includes(name)?"Owned":!won&&legal.includes(name)?"Available":"Locked"})),a=>{s=M.progressionAction(s,a);draw();});
        el("p",out,"Gate requires Mobility OR Bridge. Power is optional.","cp-lab-legend");const safe=won?[]:legal.filter(a=>M.progressionCanFinish(M.progressionAction(s,a)));rows(out,[["Purchases preserving completion",won?"Complete":safe.join(", ")||"None"]]);
        result(out,won?"Gate reached.":M.progressionCanFinish(s)?"A route to the gate remains.":"No route remains within this budget.");
      }
      button(body,"Reset",()=>{s=M.progressionStart();draw();});draw();return;
    }
    if(id==="onboarding-transfer"||id==="playtest-interpretation"){
      const onboarding=id==="onboarding-transfer",out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");let stage=0,feedback="";
      const actions=el("div",body,undefined,"cp-lab-actions");
      const options=onboarding?["Triangle","Circle"]:["Increase damage resistance","Observe recognition and execution separately","Remove the attack"];
      const buttons=options.map(a=>button(actions,a,()=>{if(onboarding){if(M.transferAnswer(stage,a)){stage++;feedback=stage===2?"Both tasks completed.":"Guided task completed. Apply the rule to a new target.";}else feedback="That choice does not match the target. Try again.";}else feedback=M.playtestInterpretation(a)?"This separates two plausible explanations without committing to a fix. Record cue recognition and the accepted defensive input separately.":"That change assumes a cause the observation has not established. Check whether the player recognized the cue, whether the request was eligible, and when contact resolved.";draw();}));
      if(onboarding){actions.classList.add("cp-shape-actions");buttons.forEach((b,i)=>{const shape=svgEl("svg",b,{viewBox:"0 0 64 64","aria-hidden":"true"});if(i===0)svgEl("path",shape,{d:"M32 6 L58 54 H6 Z",fill:"currentColor"});else svgEl("circle",shape,{cx:32,cy:32,r:24,fill:"currentColor"});shape.style.cssText="display:block!important;width:44px!important;height:44px!important;flex:none";b.prepend(shape);});}
      function draw(){out.replaceChildren();if(onboarding){if(stage<2){const shape=svgEl("svg",out,{viewBox:"0 0 120 90",class:"cp-lab-plot cp-lab-shape",role:"img","aria-label":stage===0?"Triangle":"Circle"});if(stage===0)svgEl("path",shape,{d:"M60 8 L100 78 H20 Z",fill:"var(--text-accent)"});else svgEl("circle",shape,{cx:60,cy:45,r:35,fill:"var(--text-accent)"});}el("p",out,stage===0?"Guided task · Choose Triangle":stage===1?"Independent task · Match the target shape":"Both tasks completed.","cp-lab-legend");buttons.forEach(b=>b.disabled=stage===2);}else rows(out,[["Observation","Players were hit while trying to dodge."],["Question","What is the next useful investigation?"]]);result(out,feedback||"Choose an action.");}
      button(body,"Reset",()=>{stage=0;feedback="";draw();});draw();return;
    }
    if(id==="quest-dependencies"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const flags=["Key requires power","Power requires key","Exit requires optional salvage"].map((name,i)=>{const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";el("span",l,name);c.addEventListener("change",reset);return c;});
      let done=[];
      function graph(){return {Key:flags[0].checked?["Power"]:[],Power:flags[1].checked?["Key"]:[],Salvage:["Key"],Exit:flags[2].checked?["Key","Power","Salvage"]:["Key","Power"]};}
      function draw(){out.replaceChildren();const g=graph(),r=M.questDependencies(g,done);
        const edges=Object.entries(g).flatMap(([name,req])=>req.map(p=>[p,name,((p==="Key"&&name==="Power")||(p==="Power"&&name==="Key"))?(p==="Key"?24:-24):0]));
        decisionGraph(out,{Key:[75,48],Power:[245,48],Salvage:[75,140],Exit:[245,218]},edges,Object.entries(g).map(([name,req])=>({name,detail:req.length?"Needs "+req.join(" + "):"No prerequisites",state:done.includes(name)?"Completed":r.blocked.includes(name)?"Blocked":!done.includes("Exit")&&r.available.includes(name)?"Available":"Locked"})),a=>{if(done.includes("Exit")||!r.available.includes(a))return;done.push(a);draw();});
        result(out,done.includes("Exit")?"Quest completed.":r.blocked.includes("Exit")?"Exit cannot be reached under these prerequisites.":"Exit remains reachable under these prerequisites.");
        rows(out,[["Available now",done.includes("Exit")?"None (quest ended)":r.available.join(", ")||"None"],["Blocked by prerequisites",r.blocked.join(", ")||"None"],["Unfinished after exit",done.includes("Exit")?Object.keys(g).filter(a=>!done.includes(a)).join(", ")||"None":"Not applicable"]]);
        el("p",out,"Arrows point from prerequisite to objective. All incoming prerequisites are required. Dependency analysis assumes permanent facts and ignores the terminal Exit rule; the playable quest ends at Exit.","cp-lab-legend");
      }
      function reset(){done=[];draw();}
      button(body,"Reset",()=>{flags.forEach(c=>c.checked=false);reset();});reset();return;
    }
    if(id==="transition-priority"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const inputs=["Stun arrives","Reload completes","Resolve stun first"].map((name,i)=>{const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=true;el("span",l,name);c.addEventListener("change",draw);return c;});
      function draw(){out.replaceChildren();const v=M.transitionPriority(...inputs.map(c=>c.checked));rows(out,[["Starting state","Reloading"],["Ending state",v.state],["Magazine gain",v.transferred],["Spare ammunition",6-v.transferred]]);result(out,v.transferred?"Reload committed once before any stun.":"No ammunition transferred.");}
      button(body,"Reset",()=>{inputs.forEach(c=>c.checked=true);draw();});draw();return;
    }
    if(id==="clue-sufficiency"){
      const controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output");out.setAttribute("role","status");
      const inputs=["A is off","B and C differ","B is off"].map((label,i)=>{const l=el("label",controls,undefined,"cp-lab-check"),c=el("input",l);c.type="checkbox";c.checked=i<2;el("span",l,label);c.addEventListener("change",draw);return c;});
      function draw(){const r=M.clues(...inputs.map(c=>c.checked));out.replaceChildren();el("p",out,"Exactly one switch must be on.","cp-lab-legend");const candidates=el("div",out,undefined,"cp-sim-slots");for(const name of ["A","B","C"]){const cell=el("div",candidates,undefined,"cp-sim-slot");cell.dataset.active=String(r.includes(name));el("strong",cell,name+" only on");el("small",cell,r.includes(name)?"Possible":"Ruled out");}rows(out,[["Valid assignments",r.map(x=>x+" only on").join(", ")||"None"],["Count",r.length]]);result(out,r.length===1?"Unique answer.":r.length===0?"No valid answer.":"The answer is not unique.");}
      button(body,"Reset",()=>{inputs.forEach((c,i)=>c.checked=i<2);draw();});draw();return;
    }
    const puzzle=id==="switchyard-nine",start=puzzle?M.switchStart:M.annexStart,act=puzzle?M.switchAction:M.annexAction,legal=puzzle?M.switchActions:M.annexActions;
    const opts=el("div",body,undefined,"cp-lab-controls"),label=el("label",opts,puzzle?"Action limit ":"Starting time ","cp-lab-control"),select=el("select",label);
    const values=puzzle?[0,8,9,10,11,12]:[5,6,7,8,9,10,11];values.forEach(v=>{const o=el("option",select,v===0?"Unlimited":String(v));o.value=v;});select.value=puzzle?"0":"10";
    let state,history=[],message="";
    const view=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),status=el("p",body,"","cp-lab-result");status.setAttribute("role","status");
    const names=puzzle?Object.fromEntries(Array.from({length:9},(_,i)=>[String(i),String.fromCharCode(65+i)])): {E:"Entry",J:"Junction",Y:"Yard",H:"Hall",R:"Relay",S:"Store",X:"Exit"};
    // Native buttons on a responsive schematic preserve keyboard and touch input.
    const board=el("div",body,undefined,"cp-puzzle-board");
    board.classList.add(puzzle?"cp-switchyard-board":"cp-annex-board");
    board.setAttribute("role","group");board.setAttribute("aria-label",puzzle?"Switchyard Nine board":"Relay Annex map");
    body.insertBefore(board,view);
    const positions=puzzle?Object.fromEntries(Array.from({length:9},(_,i)=>[String(i),[16+34*(i%3),16+34*Math.floor(i/3)]])):{E:[50,7],J:[50,27],Y:[19,47],H:[81,47],R:[35,72],S:[81,72],X:[35,93]};
    const edges=puzzle?[[0,1],[0,3],[1,2],[1,4],[2,5],[3,4],[3,6],[4,5],[4,7],[5,8],[6,7],[7,8]].map(([a,b])=>[String(a),String(b)]):[["E","J","1T"],["J","Y","1T"],["J","H","2T"],["Y","R","2T / 3E"],["H","R","2T / 1E"],["H","S","1T"],["R","X","1T / 1E"]];
    const map=svgEl("svg",board,{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",class:"cp-puzzle-links"});
    const lines=edges.map(([a,b,cost])=>{
      const [x1,y1]=positions[a],[x2,y2]=positions[b];
      const gate=puzzle?(a==="2"||b==="2"?"triangle":a==="6"||b==="6"?"circle":""):a==="R"&&b==="X"?"exit":"";
      const line=svgEl("line",map,{x1,y1,x2,y2,class:"cp-puzzle-edge","data-gate":gate});
      if(cost){const anchors={"EJ":[64,17],"JY":[29,36],"JH":[72,36],"YR":[15,59],"HR":[57,58],"HS":[85,60],"RX":[51,83]};const [x,y]=anchors[a+b];const t=el("span",board,cost,"cp-annex-cost");t.style.left=x+"%";t.style.top=y+"%";t.setAttribute("aria-hidden","true");}
      return {line,gate};
    });
    const move={},marks={};
    Object.entries(names).forEach(([a,n])=>{
      const b=move[a]=button(board,n,()=>step(a));b.className="cp-puzzle-node";b.dataset.node=a;b.setAttribute("aria-label","Go to "+n);
      b.style.left=positions[a][0]+"%";b.style.top=positions[a][1]+"%";
      marks[a]=el("span",b,"","cp-puzzle-marker");marks[a].setAttribute("aria-hidden","true");
    });
    const legend=el("p",body,puzzle?"Solid routes are open. Dashed routes require the matching mode. C and G hold seals; E switches mode; I is the exit.":"T = time, E = energy. Outlined locations are reachable; the filled location is yours. Dashed exit requires an active relay. Route costs are paid on each traversal.","cp-lab-legend");
    body.insertBefore(legend,view);
    function updateBoard(allowed){
      for(const [a,b] of Object.entries(move)){
        if(!Object.hasOwn(marks,a))continue;
        const current=String(state.p)===a;
        b.disabled=!allowed.includes(a);
        b.dataset.current=String(current);
        if(current)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current");
        let mark="";
        if(puzzle){if(a==="2")mark=state.seals&1?"Seal ✓":"△ Seal";if(a==="6")mark=state.seals&2?"Seal ✓":"○ Seal";if(a==="4")mark="Switch";if(a==="8")mark="Exit";if(a==="0")mark="Start";}
        else{if(a==="R"&&state.active)mark="✓";if(a==="S"&&state.salvage)mark="✓";}
        marks[a].textContent=mark;
        b.setAttribute("aria-label",(current?"Current location: ":"Go to ")+names[a]+(puzzle&&a==="2"?(state.seals&1?", northern seal collected":", northern seal available"):puzzle&&a==="6"?(state.seals&2?", southern seal collected":", southern seal available"):puzzle&&a==="4"?", mode switch":puzzle&&a==="8"?", exit":!puzzle&&a==="R"?(state.active?", active":", inactive"):!puzzle&&a==="S"?(state.salvage?", salvage collected":", salvage available"):""));
      }
      lines.forEach(({line,gate})=>{line.dataset.closed=String(gate==="triangle"&&state.mode!==1||gate==="circle"&&state.mode!==0||gate==="exit"&&!state.active);});
    }
    const extras=puzzle?["toggle"]:["activate","collect"];extras.forEach(a=>move[a]=button(actions,a==="toggle"?"Toggle mode":a==="activate"?"Activate relay (1T)":"Collect salvage (1T)",()=>step(a)));
    const analysis=el("label",opts,undefined,"cp-lab-check"),show=el("input",analysis);show.type="checkbox";el("span",analysis,"Show solution analysis");show.addEventListener("change",draw);
    function reset(){state=puzzle?start():start(Number(select.value));history=[names[state.p]];message="Choose an action.";draw();}
    function done(){return puzzle?(M.switchGoal(state)||(Number(select.value)>0&&state.actions>=Number(select.value))):state.p==="X";}
    function step(a){if(done())return;const next=act(state,a);if(next===state){message="Action rejected.";draw();return;}state=next;history.push(names[a]||a);message="Action accepted.";draw();}
    function draw(){view.replaceChildren();const allowed=done()?[]:legal(state);Object.entries(move).forEach(([a,b])=>b.disabled=!allowed.includes(a));updateBoard(allowed);
      if(!puzzle){move.activate.hidden=state.p!=="R"||state.active;move.collect.hidden=state.p!=="S"||state.salvage;actions.hidden=move.activate.hidden&&move.collect.hidden;}
      if(puzzle){const limit=Number(select.value);rows(view,[["Cell",names[state.p]],["Mode",state.mode?"Triangle":"Circle"],["Northern seal",state.seals&1?"Collected":"Not collected"],["Southern seal",state.seals&2?"Collected":"Not collected"],["Actions",state.actions+(limit?" / "+limit:"")]]);result(view,M.switchGoal(state)?"Completed.":done()?"Action limit reached. Reset to try again.":"Attempt in progress.");const gateRows=edges.filter(([a,b])=>a==="2"||b==="2"||a==="6"||b==="6").map(([a,b])=>[names[a]+" to "+names[b],(a==="2"||b==="2"?state.mode===1:state.mode===0)?"Open":"Closed"]);rows(view,gateRows);if(show.checked){const r=M.switchRemaining(state);rows(view,[["Minimum remaining actions",r===null?"No solution":r],["Winning continuation",r!==null&&(!limit||r<=limit-state.actions)?"Exists":"None within budget"],["Remaining budget",limit?Math.max(0,limit-state.actions):"Unlimited"],["Spare actions after shortest completion",!limit?"Unlimited":r===null?"No solution":limit-state.actions-r]]);}}
      else{rows(view,[["Location",names[state.p]],["Time",state.time],["Energy",state.energy],["Relay",state.active?"Active":"Inactive"],["Salvage",state.salvage?"Collected":"Not collected"]]);result(view,state.p==="X"?"Completed.":allowed.length?"Attempt in progress.":"No legal actions remain; restart to try another route.");if(show.checked){const r=M.annexWins(state);rows(view,[["Winning continuations",r.wins],["With salvage",r.salvageWins],["Exit still achievable",r.wins?"Yes":"No"],["Exit with salvage achievable",r.salvageWins?"Yes":"No"]]);}}
      if(!puzzle){const list=el("div",view,undefined,"cp-annex-routes");el("p",list,"Available moves");const routes=edges.filter(([a,b])=>a===state.p||b===state.p).filter(([a,b])=>!(state.p==="X")).map(([a,b,cost])=>[a===state.p?b:a,cost]);for(const [dest,cost] of routes){const b=button(list,names[dest]+" · "+cost,()=>step(dest));b.disabled=!allowed.includes(dest);}}el("p",view,history.join(" → "),"cp-lab-legend");status.textContent=message;
    }
    select.addEventListener("change",reset);button(body,"Reset",reset);reset();
  }

  function experimentSettings(body,out,definitions,onChange){
    const panel=el("details",body,undefined,"cp-experiment-settings");body.insertBefore(panel,out);el("summary",panel,"Experiment with rules");
    const grid=el("div",panel,undefined,"cp-experiment-grid");
    const fields=definitions.map(([label,key,options,initial])=>{const l=el("label",grid,label),select=el("select",l);select.setAttribute("aria-label",label);for(const [value,name] of options){const o=el("option",select,name);o.value=String(value);}select.value=String(initial);select.addEventListener("change",()=>onChange(read()));return {key,select,initial};});
    function read(){return Object.fromEntries(fields.map(f=>[f.key,f.select.value==="true"?true:f.select.value==="false"?false:Number(f.select.value)]));}
    el("p",panel,"Changing a rule restarts the run. Reset restores the authored scenario.","cp-lab-legend");return {reset(){fields.forEach(f=>f.select.value=String(f.initial));panel.open=false;}};
  }
  const numericOptions=values=>values.map(v=>[v,String(v)]);
  function freightChallenge(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");out.setAttribute("role","status");let s=M.freightStart(),pick=null,show=false;
    const picks=[0,1,2,3].map(n=>button(actions,n+" to A / "+(3-n)+" to B",()=>{pick=n;draw();}));
    const dispatch=button(actions,"Dispatch freight",()=>{if(s.tick<4&&pick===null)return;s=M.freightStep(s,s.tick===4?0:pick);pick=null;draw();});
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{s=M.freightStart();pick=null;show=false;draw();});
    function draw(){out.replaceChildren();const done=s.tick===5,caps=[[1,2],[2,0],[0,2],[2,1],[0,0]][s.tick]||[0,0];el("p",out,"Deliver 8 cargo, at least 3 per depot. Mastery: deliver 10 with no loss. Four production rounds plus a final arrival tick.","cp-lab-legend");
      bar(out,"Ticks resolved",s.tick+" / 5",s.tick/5);const board=el("div",out,undefined,"cp-cargo-branches");
      for(const [i,name,q,t,d] of [[0,"A",s.qa,s.ta,s.a],[1,"B",s.qb,s.tb,s.b]]){const lane=el("div",board,undefined,"cp-cargo-lane");el("strong",lane,"Route "+name);el("small",lane,"Next launch capacity: "+caps[i]);for(const [label,n,max] of [["Waiting",q,2],["In transit",t,2],["Delivered",d,Math.max(3,d)]]){el("span",lane,label+" · "+n);const strip=el("div",lane,undefined,"cp-freight-tokens");for(let j=0;j<max;j++){const tile=el("span",strip,j<n?"■":"□");tile.dataset.filled=String(j<n);}}}
      rows(out,[["Delivered",s.a+s.b],["Lost",s.lost],["Waiting",s.qa+s.qb],["In transit",s.ta+s.tb]]);if(pick!==null&&!done&&s.tick<4){const next=M.freightStep(s,pick);el("p",out,"Preview: "+(next.ta+next.tb)+" launch, "+(next.qa+next.qb)+" wait, "+(next.lost-s.lost)+" overflow lost.","cp-lab-legend");}
      picks.forEach((b,i)=>{b.disabled=s.tick>=4;b.setAttribute("aria-pressed",String(i===pick));});dispatch.disabled=done||(s.tick<4&&pick===null);dispatch.textContent=s.tick===4?"Resolve final arrivals":"Dispatch freight";
      result(out,done?M.freightMastery(s)?"Mastery achieved.":M.freightGoal(s)?"Objective completed.":"Objective failed.":s.tick===4?"No more production. Resolve cargo already in transit.":"Arrivals resolve first, then production, launch and buffer overflow.");
      analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=M.freightAnalysis(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");}
    }draw();
  }
  function cargoJunction(root,id){
    const scenario=el('div',root,undefined,'cp-lab-actions cp-scenario-picker');const basic=button(scenario,'Immediate delivery',()=>switchMode(false)),buffered=button(scenario,'Buffered freight',()=>switchMode(true));const host=el('div',root);function switchMode(mode){host.replaceChildren();basic.setAttribute('aria-pressed',String(!mode));buffered.setAttribute('aria-pressed',String(mode));if(mode)freightChallenge(host,id);else cargoImmediate(host,id);}switchMode(false);
  }
  function cargoImmediate(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions");out.setAttribute("role","status");let s=M.cargoStart(),tokens=[null,null,null],history=[],show=false;
    const settings=experimentSettings(body,out,[["Route A capacity (first round)","capacityA",numericOptions([1,2,3]),2],["Route B capacity (first round)","capacityB",numericOptions([1,2,3]),1],["Capacity schedule","alternate",[[true,"Alternating"],[false,"Fixed"]],true],["Minimum per depot","minimum",numericOptions([2,3,4,5,6]),3]],config=>{s=M.cargoStart(config);tokens=[null,null,null];history=[];draw();});
    const run=button(actions,"Dispatch",()=>{if(tokens.includes(null))return;const next=M.cargoStep(s,tokens.filter(x=>x==="A").length);if(next!==s){history.push({a:next.a-s.a,b:next.b-s.b,waste:next.waste-s.waste});s=next;tokens=[null,null,null];draw();}});
    const footer=el("div",body,undefined,"cp-lab-footer");
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});
    button(footer,"Reset",()=>{settings.reset();s=M.cargoStart();tokens=[null,null,null];history=[];show=false;draw();});
    function draw(){out.replaceChildren();const done=s.tick===4,[ca,cb]=M.cargoCapacity(s.tick,s.config),a=tokens.filter(x=>x==="A").length,b=tokens.filter(x=>x==="B").length;
      el("p",out,"Dispatch "+s.tick+" / 4 · Deliver 8 total and "+s.config.minimum+" per depot. Mastery: 11 total.","cp-lab-legend");
      const source=el("div",out,undefined,"cp-cargo-source");el("strong",source,"Assign three cargo");
      const picks=el("div",source,undefined,"cp-cargo-picks");tokens.forEach((route,i)=>{const btn=button(picks,route||"?",()=>{tokens[i]=route===null?"A":route==="A"?"B":null;draw();});btn.disabled=done;btn.setAttribute("aria-label","Cargo "+(i+1)+": "+(route||"unassigned")+". Cycle assignment");btn.dataset.route=route||"none";});
      el("small",source,"Select each cargo to cycle Unassigned → A → B.");
      const paths=el("div",out,undefined,"cp-cargo-branches");
      for(const [name,n,cap,total] of [["A",a,ca,s.a],["B",b,cb,s.b]]){const lane=el("div",paths,undefined,"cp-cargo-lane");el("strong",lane,"Route "+name);el("span",lane,done?"Dispatches complete":"Capacity "+cap);const strip=el("div",lane,undefined,"cp-cargo-picks");for(let i=0;i<n;i++){const box=el("span",strip,i<cap?"✓":"×","cp-cargo-token");box.dataset.loss=String(i>=cap);box.setAttribute("aria-label",i<cap?"Will deliver":"Will be lost");}el("span",lane,"↓");el("strong",lane,"Depot "+name+" · "+total+" delivered");el("small",lane,total>=s.config.minimum?"Minimum met":"Needs "+(s.config.minimum-total)+" more");}
      bar(out,"Total delivered",s.a+s.b+" / 8",(s.a+s.b)/8);el("p",out,"Mastery: "+(s.a+s.b)+" / 11 · Lost: "+s.waste,"cp-lab-legend");
      if(history.length){const strip=el("div",out,undefined,"cp-sim-events");history.forEach((h,i)=>{const tile=el("div",strip,undefined,"cp-sim-event");el("strong",tile,"Dispatch "+(i+1));el("span",tile,"A "+h.a+" · B "+h.b);el("small",tile,h.waste+" lost");});}
      result(out,done?M.cargoMastery(s)?"Mastery achieved.":M.cargoGoal(s)?"Objective completed.":"Objective failed.":tokens.includes(null)?"Assign all three cargo before dispatch.":s.config.alternate?"Ready to dispatch. Capacity changes next round.":"Ready to dispatch. Capacity remains fixed.");
      run.disabled=done||tokens.includes(null);analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=M.cargoAnalysis(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations (before committing the next allocation).","cp-lab-legend");}
    }draw();
  }
  function alternateChallenge(root,id){
    const watch=id==="watchtower",body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");out.setAttribute("role","status");
    const start=watch?M.branchWatchStart:M.contractStart,legal=watch?M.branchWatchActions:M.contractActions,step=watch?M.branchWatchStep:M.contractStep,goal=watch?M.branchWatchGoal:M.contractGoal,master=watch?M.branchWatchMastery:M.contractMastery,analyze=watch?M.branchWatchAnalysis:M.contractAnalysis;let s=start(),show=false,history=[];
    function act(a){const n=step(s,a);if(n!==s){s=n;history.push(a);draw();}}
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{s=start();history=[];show=false;draw();});
    function draw(){out.replaceChildren();actions.replaceChildren();const allowed=legal(s),done=!allowed.length;
      if(watch){el("p",out,"Escape within 7 ticks without detection. Mastery: collect intel and peak evidence ≤ 2.","cp-lab-legend");bar(out,"Ticks used",s.tick+" / 7",s.tick/7);bar(out,"Evidence",s.evidence+" / 4",s.evidence/4);
        const positions={Start:[50,130],Walkway:[145,48],Cover:[145,210],Alcove:[270,210],Intel:[270,48],Exit:[395,130]},edges=[["Start","Walkway"],["Start","Cover"],["Walkway","Intel"],["Walkway","Exit"],["Cover","Alcove"],["Alcove","Intel"],["Intel","Exit"]];
        const map=el("div",out,undefined,"cp-branch-map"),svg=svgEl("svg",map,{viewBox:"0 0 445 260",preserveAspectRatio:"none","aria-hidden":"true"});for(const [a,b] of edges){const [x,y]=positions[a],[u,v]=positions[b];svgEl("line",svg,{x1:x,y1:y,x2:u,y2:v,stroke:"currentColor","stroke-opacity":".35","stroke-width":2});}
        for(const [name,[x,y]] of Object.entries(positions)){const b=button(map,name,()=>act(name));b.className="cp-branch-node";b.style.left=x/445*100+"%";b.style.top=y/260*100+"%";b.disabled=!allowed.includes(name);b.dataset.here=String(s.pos===name);const watched=M.branchWatchVisible(s,name);b.dataset.visible=String(watched&&!done);b.setAttribute("aria-label","Move to "+name);el("small",b,s.pos===name?"Player":watched&&!done?"Watched":name==="Intel"&&s.intel?"Collected":"Clear");}
        for(const a of ["Wait","Collect"]){const b=button(actions,a,()=>act(a));b.disabled=!allowed.includes(a);}rows(out,[["Peak evidence",s.peak],["Intel",s.intel?"Collected":"Not collected"]]);}
      else{el("p",out,"Finish six turns with at least one contract and 9 credits. Mastery: both contracts and 12 credits.","cp-lab-legend");bar(out,"Turns used",s.turn+" / 6",s.turn/6);rows(out,[["Credits",s.cash],["Stock",s.stock],["Rig",s.rig?"Owned":"Not owned"]]);const board=el("div",out,undefined,"cp-contract-board");
        for(const [name,detail,status] of [["Harvest",s.rig?"+3 stock":"+2 stock","Production"],["Buy rig","Costs 4 credits","Investment"],["Local contract","2 stock → 4 credits","Due by turn 3"],["Export contract","4 stock; 2-credit fee → 9 credits","Due by turn 6"]]){const b=button(board,name,()=>act(name));b.className="cp-system-tile";b.disabled=!allowed.includes(name);b.setAttribute("aria-label",name);el("span",b,detail);el("small",b,name==="Local contract"&&s.local||name==="Export contract"&&s.exported?"Completed":status);}}
      result(out,done?master(s)?"Mastery achieved.":goal(s)?"Objective completed.":watch&&s.detected?"Detected. Objective failed.":"Objective failed.":watch?"Select an adjacent location, or wait. Visibility applies to the destination this tick.":"Each action consumes one turn; contract rewards are credited immediately.");
      el("p",out,history.join(" → ")||"No actions yet.","cp-lab-legend");analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=analyze(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");}
    }draw();
  }
  function playableChallenge(root,id){
    const watch=id==='watchtower',picker=el('div',root,undefined,'cp-lab-actions cp-scenario-picker');const basic=button(picker,watch?'Linear patrol':'Original station',()=>switchMode(false)),advanced=button(picker,watch?'Branching patrol':'Competing contracts',()=>switchMode(true));const host=el('div',root);function switchMode(mode){host.replaceChildren();basic.setAttribute('aria-pressed',String(!mode));advanced.setAttribute('aria-pressed',String(mode));if(mode)alternateChallenge(host,id);else originalChallenge(host,id);}switchMode(false);
  }
  function originalChallenge(root,id){
    const watch=id==="watchtower",body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions");out.setAttribute("role","status");
    const start=watch?M.watchStart:M.salvageStart,legal=watch?M.watchActions:M.salvageActions,step=watch?M.watchStep:M.salvageStep,goal=watch?M.watchGoal:M.salvageGoal,mastery=watch?M.watchMastery:M.salvageMastery,analyze=watch?M.watchAnalysis:M.salvageAnalysis;
    let s=start(),show=false,history=[];const settings=experimentSettings(body,out,watch?[["Tick limit","limit",numericOptions([4,5,6,7,8,9]),8],["Detection threshold","threshold",numericOptions([2,3,4,5,6]),4],["Starting patrol phase","phase",numericOptions([0,1,2]),0]]:[["Turn limit","limit",numericOptions([3,4,5,6,7]),5],["Rig price","rigCost",numericOptions([2,3,4,5,6,7]),4],["Required shipments","shipments",numericOptions([1,2,3]),1]],config=>{s=start(config);history=[];draw();});const names=watch?["Advance","Retreat","Wait","Collect"]:["Harvest","Buy rig","Buy permit","Ship"];
    const buttons=names.map(a=>button(actions,a,()=>{const n=step(s,a);if(n!==s){s=n;history.push(a);draw();}}));
    const footer=el("div",body,undefined,"cp-lab-footer");
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{settings.reset();s=start();show=false;history=[];draw();});
    function draw(){out.replaceChildren();const allowed=legal(s),done=!allowed.length;buttons.forEach((b,i)=>b.disabled=!allowed.includes(names[i]));
      if(watch){el("p",out,"Reach exit in "+s.config.limit+" ticks without detection. Mastery: collect intel and peak evidence ≤ 2.","cp-lab-legend");
        const map=el("div",out,undefined,"cp-watch-map");for(const [i,name] of ["Start","Walkway","Cover","Intel","Cover","Exit"].entries()){const cell=el("div",map,undefined,"cp-watch-cell");cell.dataset.here=String(i===s.pos);const visible=M.watchVisible(s,i);cell.dataset.visible=String(!done&&visible);el("strong",cell,name);el("span",cell,i===s.pos?"Player":i===3&&s.intel?"Collected":visible&&!done?"Watched":i===1||i===3?"Clear":"Sheltered");}
        bar(out,"Evidence",s.evidence+" / "+s.config.threshold,s.evidence/s.config.threshold);rows(out,[["Tick",s.tick+" / "+s.config.limit],["Peak evidence",s.peak],["Intel",s.intel?"Collected":"Not collected"]]);}
      else{el("p",out,"Complete "+s.config.shipments+" shipment(s) and finish with 3 credits in "+s.config.limit+" turns. Mastery: finish with 7.","cp-lab-legend");
        const board=el("div",out,undefined,"cp-sim-slots");for(const [name,value,detail] of [["Credits",s.cash,"Available"],["Rig",s.rig?"Owned":s.config.rigCost+" credits",s.rig?"Harvest +5":"Harvest +2"],["Permit",s.permit?"Owned":"3 credits","Required to ship"],["Shipments",s.shipped,"2 credits each"]]){const tile=el("div",board,undefined,"cp-sim-slot");el("strong",tile,name);el("span",tile,String(value));el("small",tile,detail);}bar(out,"Turns used",s.round+" / "+s.config.limit,s.round/s.config.limit);}
      result(out,done?mastery(s)?"Mastery achieved.":goal(s)?"Objective completed.":watch&&s.detected?"Detected. Objective failed.":"Objective failed.":watch?"Choose an action. Watch the patrol before moving.":"Choose an investment or operation. Each consumes one turn.");
      el("p",out,history.join(" → ")||"No actions yet.","cp-lab-legend");analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=analyze(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");}
    }draw();
  }
  function advancedSystem(root,id){
    const circuit=id==="circuit-works",body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");out.setAttribute("role","status");
    const start=circuit?M.gridStart:M.twinStart,legal=circuit?M.gridActions:M.twinActions,goal=circuit?M.gridGoal:M.twinGoal,master=circuit?M.gridMastery:M.twinMastery,analyze=circuit?M.gridAnalysis:M.twinAnalysis;let s=start(),selected=[null,null],allocation=null,show=false,history=[];
    const commit=button(actions,circuit?"Allocate power":"Resolve gates",()=>{const n=circuit?M.gridStep(s,allocation):M.twinStep(s,...selected);if(n!==s){history.push(circuit?allocation:selected.join(" / "));s=n;allocation=null;selected=[null,null];draw();}});
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{s=start();selected=[null,null];allocation=null;history=[];show=false;draw();});
    function draw(){out.replaceChildren();const allowed=legal(s),done=!allowed.length;bar(out,"Turns used",s.turn+" / "+(circuit?5:7),s.turn/(circuit?5:7));
      if(circuit){el("p",out,"Allocate two power units per turn. Finish with 2 charge, 2 signals and peak heat ≤ 2. Mastery: 3 charge, no unused power and peak heat ≤ 1.","cp-lab-legend");
        const board=el("div",out,undefined,"cp-contract-board");for(const [name,value,detail] of [["Pump",s.charge,"Charge target 2"],["Signal",s.signal,"Signal target 2"],["Heat",s.heat,"Peak "+s.peak],["Unused power",s.waste,"Mastery requires zero"]]){const tile=el("div",board,undefined,"cp-sim-slot");el("strong",tile,name);el("span",tile,String(value));el("small",tile,detail);}
        const picks=el("div",out,undefined,"cp-lab-actions");for(const a of ["Pump + cooling","Signal + cooling","Pump + signal","Signal only","Idle"]){const b=button(picks,a,()=>{allocation=a;draw();});b.disabled=done;b.setAttribute("aria-pressed",String(allocation===a));}
        if(allocation&&!done){const n=M.gridStep(s,allocation);el("p",out,"Preview: charge +"+(n.charge-s.charge)+", signal +"+(n.signal-s.signal)+", heat "+n.heat+", unused power +"+(n.waste-s.waste),"cp-lab-legend");}commit.disabled=done||allocation===null;
      }else{el("p",out,"Both players must cross two gates in seven turns. Mastery: six or fewer. The first gate latches; the second requires a holder on the middle platform or far side.","cp-lab-legend");
        const map=el("div",out,undefined,"cp-twin-map");for(const [i,name] of ["Start","Switch 1","Middle","Switch 2","Exit"].entries()){const tile=el("div",map,undefined,"cp-bridge-zone");el("strong",tile,name);const tokens=el("div",tile,undefined,"cp-bridge-tokens");for(const [p,pos] of [["A",s.a],["B",s.b]])if(pos===i){const token=el("span",tokens,p,"cp-bridge-token");token.dataset.player=p;token.setAttribute("aria-label","Player "+p+" at "+name);}el("small",tile,i===1?"Gate 1":i===2?"Hold gate 2":i===3?"Gate 2":i===4?"Remote hold":"Approach");}for(let i=0;i<2;i++){const row=el("div",out,undefined,"cp-lab-actions cp-bridge-choice");el("span",row,"Player "+(i?"B":"A"));for(const a of ["Advance","Hold","Wait"]){const b=button(row,a,()=>{selected[i]=a;draw();});b.disabled=done;b.setAttribute("aria-label","Player "+(i?"B":"A")+": "+a);b.setAttribute("aria-pressed",String(selected[i]===a));}}if(!selected.includes(null)&&!done){const n=M.twinStep(s,...selected);el("p",out,"Preview: A → "+["Start","Switch 1","Middle","Switch 2","Exit"][n.a]+", B → "+["Start","Switch 1","Middle","Switch 2","Exit"][n.b],"cp-lab-legend");}commit.disabled=done||selected.includes(null);}
      result(out,done?master(s)?"Mastery achieved.":goal(s)?"Objective completed.":circuit?"Objective failed.":"Turn limit reached. Reset or switch scenarios to try another plan.":circuit?"Choose an allocation and inspect the preview.":"Choose both actions before resolving.");el("p",out,history.join(" → ")||"No actions yet.","cp-lab-legend");analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=analyze(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");}
    }draw();
  }
  function systemChallenge(root,id){
    const circuit=id==='circuit-works',picker=el('div',root,undefined,'cp-lab-actions cp-scenario-picker');const basic=button(picker,circuit?'Original circuit':'Single gate',()=>switchMode(false)),advanced=button(picker,circuit?'Power allocation':'Twin gates',()=>switchMode(true));const host=el('div',root);function switchMode(mode){host.replaceChildren();basic.setAttribute('aria-pressed',String(!mode));advanced.setAttribute('aria-pressed',String(mode));if(mode)advancedSystem(host,id);else originalSystem(host,id);}switchMode(false);
  }
  function originalSystem(root,id){
    const circuit=id==="circuit-works",body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
    out.setAttribute("role","status");const start=circuit?M.circuitStart:M.bridgeStart;let s=start(),selected=[null,null],show=false,history=[];
    const settings=experimentSettings(body,out,circuit?[["Turn limit","limit",numericOptions([4,5,6,7]),6],["Charge target","target",numericOptions([2,3,4]),3],["Power capacity","power",numericOptions([1,2]),2],["Overload response","trip",[[true,"Trip feed"],[false,"Stall without tripping"]],true]]:[["Turn limit","limit",numericOptions([3,4,5,6]),5],["Permanent latch","latch",[[true,"Enabled"],[false,"Disabled"]],true],["Far-side hold","remote",[[false,"Disabled"],[true,"Enabled"]],false]],config=>{s=start(config);selected=[null,null];history=[];draw();});
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{settings.reset();s=start();selected=[null,null];show=false;history=[];draw();});
    function act(a){const n=circuit?M.circuitStep(s,a):M.bridgeStep(s,...selected);if(n!==s){history.push(circuit?a:selected.join(" / "));s=n;selected=[null,null];draw();}}
    const names=circuit?["Toggle feed","Toggle cooling","Toggle pump","Wait"]:["Advance","Hold","Wait"];
    let resolve;
    if(!circuit)resolve=button(actions,"Resolve turn",()=>act());
    function draw(){out.replaceChildren();const legal=circuit?M.circuitActions(s):M.bridgeActions(s),done=!legal.length,win=circuit?M.circuitGoal(s):M.bridgeGoal(s),master=circuit?M.circuitMastery(s):M.bridgeMastery(s);
      el("p",out,circuit?"Charge "+s.config.target+" units in "+s.config.limit+" turns. Mastery: finish within "+(s.config.limit-1)+" without tripping.":"Move both players to the far side in "+s.config.limit+" turns. Mastery: finish in 3.","cp-lab-legend");
      bar(out,"Turns used",s.turn+" / "+s.config.limit,s.turn/s.config.limit);
      if(circuit){
        const grid=el("div",out,undefined,"cp-circuit-board");Object.assign(grid.style,{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",maxWidth:"440px",margin:"0.65rem auto",gap:"0.5rem"});grid.dataset.powered=String(s.feed&&s.pump);grid.dataset.cooled=String(s.cool);
        for(const [label,on,action,detail] of [["Feed",s.feed,"Toggle feed","Supplies power"],["Cooling",s.cool,"Toggle cooling","Prevents overload"],["Pump",s.pump,"Toggle pump","Charges when powered"]]){
          const b=button(grid,label,()=>act(action));b.className="cp-system-tile";b.dataset.active=String(on);b.disabled=done;b.setAttribute("aria-label",action);const icon=svgEl("svg",b,{viewBox:"0 0 40 40","aria-hidden":"true"});const d=label==="Feed"?"M23 3 L9 23 H19 L16 37 L31 16 H21 Z":label==="Cooling"?"M20 5 V35 M7 12 L33 28 M7 28 L33 12 M15 8 L20 13 L25 8 M15 32 L20 27 L25 32":"M10 10 H30 V30 H10 Z M20 10 V3 M20 30 V37 M10 20 H3 M30 20 H37";svgEl("path",icon,{d,fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linejoin":"round"});icon.setAttribute("width","32");icon.setAttribute("height","32");icon.style.cssText="display:block!important;width:32px!important;height:32px!important;flex:none";if(label==="Pump")Object.assign(b.style,{gridRow:"3",gridColumn:"1 / -1",justifySelf:"center",width:"48%"});b.prepend(icon);el("strong",b,on?"ON":"OFF");el("small",b,detail);
        }
        const wires=svgEl("svg",grid,{viewBox:"0 0 320 62",class:"cp-circuit-wires","aria-hidden":"true"});Object.assign(wires.style,{display:"block",gridRow:"2",gridColumn:"1 / -1",width:"100%",height:"62px"});wires.setAttribute("width","320");wires.setAttribute("height","62");for(const [x,on] of [[80,s.feed],[240,s.cool]])svgEl("path",wires,{d:"M"+x+" 0 V22 L160 45 V62",fill:"none",stroke:on?"var(--text-accent)":"var(--text-muted)","stroke-width":2.5,"stroke-dasharray":on?"none":"4 4"});el("p",out,s.feed&&s.cool&&s.pump&&s.config.power>=2?"Circuit charging":s.feed&&s.pump?"Load stalled":s.feed?"Power available":"Power disconnected","cp-lab-legend");bar(out,"Stored charge",s.charge+" / "+s.config.target,s.charge/s.config.target);el("p",out,"Pump + cooling require 2 power; capacity "+s.config.power+". "+(s.config.trip?"Unsafe load trips feed.":"Unsafe load stalls."),"cp-lab-legend");el("p",out,"Overload trips: "+s.trips,"cp-lab-legend");
        const wait=button(out,"Wait",()=>act("Wait"));wait.disabled=done;
      }else{
        const map=el("div",out,undefined,"cp-bridge-map");const latched=s.config.latch&&(s.a===2||s.b===2);const held=([s.a,s.b].some((p,i)=>(p===1||(p===2&&s.config.remote))&&selected[i]==="Hold"));map.dataset.gate=latched?"open":held?"preview":"closed";
        for(const [i,label] of ["Start","Switch","Far side"].entries()){
          const tile=el("div",map,undefined,"cp-bridge-zone");el("strong",tile,label);const tokens=el("div",tile,undefined,"cp-bridge-tokens");for(const [p,pos] of [["A",s.a],["B",s.b]])if(pos===i){const token=el("span",tokens,p,"cp-bridge-token");token.dataset.player=p;token.setAttribute("aria-label","Player "+p+" at "+label);}el("small",tile,i===1?"Hold to help partner":i===2?(s.config.latch?"Permanent latch":s.config.remote?"Hold to help partner":"No latch"):"Approach");if(i===1){const gate=el("div",tile,latched?"Gate open":held?"Hold queued":"Gate closed","cp-bridge-gate");gate.dataset.open=String(latched);}
        }
        for(let i=0;i<2;i++){const row=el("div",out,undefined,"cp-lab-actions cp-bridge-choice");el("span",row,"Player "+(i?"B":"A"));for(const a of names){const b=button(row,a,()=>{selected[i]=a;draw();});b.disabled=done;b.setAttribute("aria-label","Player "+(i?"B":"A")+": "+a);b.setAttribute("aria-pressed",String(selected[i]===a));}}
        if(!done&&!selected.includes(null)){const n=M.bridgeStep(s,...selected),zones=["Start","Switch","Far side"];el("p",out,"Preview: A → "+zones[n.a]+", B → "+zones[n.b],"cp-lab-legend");}
        resolve.disabled=done||selected.includes(null);
      }
      result(out,done?master?"Mastery achieved.":win?"Objective completed.":circuit?"Objective failed.":"Turn limit reached. Reset or change the experiment settings to try another plan.":circuit?"Switches change first; then the load resolves.":"Choose both actions, then resolve together.");
      el("p",out,history.join(" → ")||"No actions yet.","cp-lab-legend");analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=circuit?M.circuitAnalysis(s):M.bridgeAnalysis(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");}
    }draw();
  }
  function encounterWorkshop(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");out.setAttribute("role","status");let s=M.workshopStart(),history=[],show=false,edit=false,config={};
    const settings=experimentSettings(body,out,[["Pressure limit","cap",numericOptions([2,3,4,5,6]),4],["Heavy pressure","heavy",numericOptions([1,2,3,4]),3],["Empty beats required","recovery",numericOptions([0,1,2]),1],["Rush lifetime","rushLife",numericOptions([1,2,3]),2],["Ranged lifetime","rangedLife",numericOptions([1,2,3]),3],["Heavy lifetime","heavyLife",numericOptions([1,2,3]),2]],next=>{config=next;s=M.workshopStart(config);history=[];draw();});
    const names=["Rush","Ranged","Heavy","Rest"];function replay(plan){const r=M.workshopPlan(config,plan);s=r.state;history=r.trace;draw();}const buttons=names.map(a=>button(actions,a,()=>replay([...history.map(v=>v.action),a])));const mode=button(actions,"Edit timeline",()=>{edit=!edit;draw();});
    const analysis=button(footer,"Show solution analysis",()=>{show=!show;draw();});button(footer,"Reset",()=>{settings.reset();config={};s=M.workshopStart();history=[];show=false;edit=false;draw();});
    function draw(){out.replaceChildren();const done=s.turn===5;el("p",out,"Use all three roles in five beats. Peak pressure ≤ "+s.config.cap+"; empty beats ≥ "+s.config.recovery+". Mastery: peak ≤ "+(s.config.cap-1)+".","cp-lab-legend");bar(out,"Beats used",s.turn+" / 5",s.turn/5);
      const board=el("div",out,undefined,"cp-sim-slots");for(const [role,p,d] of [["Rush",2,s.config.rushLife],["Ranged",1,s.config.rangedLife],["Heavy",s.config.heavy,s.config.heavyLife]]){const tile=el("div",board,undefined,"cp-sim-slot");tile.dataset.active=String(s.roles.includes(role));el("strong",tile,role+(s.roles.includes(role)?" ✓":""));el("span",tile,"Pressure "+p);el("small",tile,d+" beats active");}
      const trace=el("div",out,undefined,"cp-workshop-trace");for(let i=0;i<5;i++){const v=history[i],tile=el("div",trace,undefined,"cp-workshop-beat");tile.dataset.over=String(!!v&&v.pressure>s.config.cap);el("small",tile,"Beat "+(i+1));if(edit){const select=el("select",tile);select.setAttribute("aria-label","Beat "+(i+1)+" role");for(const name of ["—",...names]){const o=el("option",select,name);o.value=name;}select.value=v?v.action:"—";select.disabled=i>history.length;select.addEventListener("change",()=>{const plan=history.map(x=>x.action);if(select.value==="—")plan.splice(i);else plan[i]=select.value;replay(plan);});}else el("strong",tile,v?v.action:"—");const meter=el("div",tile,undefined,"cp-workshop-meter");if(v)for(let j=0;j<v.pressure;j++)el("span",meter,"","cp-workshop-pip");el("small",tile,v?"Pressure "+v.pressure:"Unplanned");if(v){const active=el("div",tile,undefined,"cp-workshop-active");for(const e of v.enemies)el("span",active,e.role+" · "+e.left);if(!v.enemies.length)el("span",active,"Recovery");}}
      rows(out,[["Active threats",s.enemies.map(e=>e.role+" ("+e.left+" left)").join(", ")||"None"],["Peak pressure",s.peak],["Empty beats",s.recovery]]);
      result(out,done?M.workshopMastery(s)?"Mastery achieved.":M.workshopGoal(s)?"Objective completed.":"Objective failed.":"Expire existing threats before adding the next role. Rest adds nothing.");buttons.forEach(b=>b.disabled=done||edit);mode.textContent=edit?"Play sequentially":"Edit timeline";analysis.textContent=show?"Hide solution analysis":"Show solution analysis";if(show){const r=M.workshopAnalysis(s);el("p",out,r.wins+" winning continuations, "+r.mastery+" mastery continuations.","cp-lab-legend");if(!r.wins)el("p",out,"No valid continuation under the current rules and committed beats.","cp-lab-legend");}
    }draw();
  }
  function undoBench(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");out.setAttribute("role","status");let s=M.undoStart();
    const names=["Equip A","Equip B","Equip C","Sell A","Sell B","Sell C","Undo","Close"],buttons=names.map(a=>button(actions,a,()=>{s=M.undoStep(s,a);draw();}));button(footer,"Reset",()=>{s=M.undoStart();draw();});
    function draw(){out.replaceChildren();el("p",out,"Equip a different tool, then try undoing after selling the previous tool.","cp-lab-legend");const board=el("div",out,undefined,"cp-sim-slots");for(const a of ["A","B","C"]){const tile=el("div",board,undefined,"cp-sim-slot");el("strong",tile,"Tool "+a);el("span",tile,s.equipped===a?"Equipped":s.owned.includes(a)?"Stored":"Sold");}rows(out,[["Undo target",s.previous||"None"],["Bench",s.open?"Open":"Closed"]]);result(out,s.message);buttons.forEach((b,i)=>{const [kind,item]=names[i].split(" ");b.disabled=!s.open||(kind==="Equip"&&(!s.owned.includes(item)||s.equipped===item))||(kind==="Sell"&&(!s.owned.includes(item)||s.equipped===item));});}draw();
  }
  function focusBench(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions");out.setAttribute("role","status");let items=["A","B","C"],target="B",detail=false,restored="B",message="Choose an item to inspect.";
    button(actions,"Open details",()=>{detail=true;message="Details open for "+target;draw();});button(actions,"Remove inspected item",()=>{if(detail){items=items.filter(x=>x!==target);message="Underlying item removed";draw();}});button(actions,"Return to list",()=>{if(detail){restored=M.focusRestore(["A","B","C"],items,target);target=restored;detail=false;message="Restored focus: "+restored;draw();}});button(actions,"Reset",()=>{items=["A","B","C"];target="B";detail=false;restored="B";message="Choose an item to inspect.";draw();});
    function draw(){out.replaceChildren();const board=el("div",out,undefined,"cp-lab-actions");for(const item of items){const b=button(board,"Item "+item,()=>{target=item;message="Focused "+item;draw();});b.disabled=detail;b.setAttribute("aria-pressed",String(item===target));}rows(out,[["Context",detail?"Details":"List"],["Focus target",target],["Last restored",restored]]);result(out,message);const [open,remove,back]=actions.querySelectorAll("button");open.disabled=detail||!items.includes(target);remove.disabled=!detail||!items.includes(target);back.disabled=!detail;}draw();
  }
  function workflowBench(root,id){
    const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),controls=el("div",body,undefined,"cp-lab-controls");body.insertBefore(controls,out);out.setAttribute("role","status");const values=[90,60,100,10],defs=[["Author minutes",0,240,90],["Repair minutes",0,180,60],["QA minutes",0,180,100],["Correct outputs",0,10,10]];const inputs=defs.map(([label,min,max,initial],i)=>slider(controls,label,min,max,1,initial,"",v=>{values[i]=v;draw();}));button(body,"Reset",()=>{inputs.forEach((x,i)=>{x.reset();values[i]=defs[i][3];});draw();});
    function draw(){out.replaceChildren();const old=M.workflowCost(180,10,50,10),n=M.workflowCost(...values);bar(out,"Previous workflow",old.total+" min",old.total/Math.max(old.total,n.total));bar(out,"New workflow",n.total+" min",n.total/Math.max(old.total,n.total));rows(out,[["Previous minutes per correct output",old.perCorrect],["New minutes per correct output",n.perCorrect===null?"No correct outputs":fmt(n.perCorrect,1)],["Total time difference",n.total-old.total+" min"]]);result(out,n.perCorrect===null?"No valid output to compare.":n.perCorrect<old.perCorrect?"Less time per correct output.":n.perCorrect>old.perCorrect?"More time per correct output.":"Equal time per correct output.");}draw();
  }
  function harborRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions");
 const label=el("label",controls,"Completion threshold","cp-lab-control"),threshold=el("select",label);for(const n of [2,3]){const opt=el("option",threshold,String(n));opt.value=String(n);}
 const policy=el("label",controls,undefined,"cp-lab-check"),recovery=el("input",policy);recovery.type="checkbox";el("span",policy,"Close incomplete when success becomes unreachable");
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 let s=M.harborStart(),history=[];
 const playerRows=[];
 for(let i=0;i<3;i++){const row=el("div",actions,undefined,"cp-lab-actions cp-bridge-choice");el("span",row,"Player "+String.fromCharCode(65+i));const contribute=button(row,"Contribute",()=>act(i,"contribute")),leave=button(row,"Leave",()=>act(i,"leave"));contribute.setAttribute("aria-label","Player "+String.fromCharCode(65+i)+": Contribute");leave.setAttribute("aria-label","Player "+String.fromCharCode(65+i)+": Leave");playerRows.push({contribute,leave});}
 const footer=el("div",body,undefined,"cp-lab-footer");button(footer,"Reset",()=>{threshold.value="2";recovery.checked=false;restart();});
 function restart(){s=M.harborStart(Number(threshold.value),recovery.checked);history=[];draw();}
 threshold.addEventListener("change",restart);recovery.addEventListener("change",restart);
 function act(i,a){const n=M.harborStep(s,i,a);if(n!==s){s=n;history.push(String.fromCharCode(65+i)+": "+a);draw();}}
 function draw(){out.replaceChildren();const count=mask=>[1,2,4].filter(b=>mask&b).length;const c=count(s.contributors),possible=count(s.contributors|s.present);el("p",out,"Each player can contribute once. Leaving retains accepted contributions. Changing rules restarts the activity.","cp-lab-legend");bar(out,"Accepted contributions",c+" / "+s.threshold,c/s.threshold);
 const board=el("div",out,undefined,"cp-sim-slots");for(let i=0;i<3;i++){const b=1<<i,p=!!(s.present&b),earned=!!(s.contributors&b),tile=el("div",board,undefined,"cp-sim-slot");tile.dataset.active=String(earned);el("strong",tile,"Player "+String.fromCharCode(65+i));el("span",tile,p?"Present":"Departed");el("span",tile,earned?"Contribution accepted":"No contribution");el("small",tile,"Tokens: "+Number(!!(s.tokens&b)));playerRows[i].contribute.disabled=s.outcome!=="open"||!p||earned;playerRows[i].leave.disabled=s.outcome!=="open"||!p;}
 rows(out,[["Eligible noncontributors",count(s.present&~s.contributors)],["Maximum reachable contributions",possible],["Completion tokens",count(s.tokens)]]);
 const msg=s.outcome==="complete"?"Complete. Tokens awarded once to accepted contributors.":s.outcome==="incomplete"?"Closed incomplete. Contributions retained; no completion tokens.":possible<s.threshold?"Open, but completion is unreachable under current membership.":"Open. Completion remains reachable.";result(out,msg);el("p",out,history.join(" → ")||"No actions yet.","cp-lab-legend");live.textContent=msg+" Accepted contributions: "+c+". Tokens: "+count(s.tokens)+".";
 }draw();
}
function festivalRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
 let s=M.festivalStart(),message="Choose an action.";
 const makeSelect=(name,values)=>{const label=el("label",controls,name,"cp-lab-control"),input=el("select",label);input.setAttribute("aria-label",name);for(const [value,text] of values){const opt=el("option",input,text);opt.value=value;}return input;};
 const account=makeSelect("Account",[["0","A"],["1","B"],["2","C"]]),day=makeSelect("Entitlement day",[["1","Day 1"],["2","Day 2"]]);
 const operations=[["Record completion","complete"],["Claim reward","claim"],["Recover missing reward","recover"],["Activate faulty V2","v2"],["Restore V1","v1"],["Suspend claims","suspend"],["Resume claims","resume"],["Advance to day 2","advance"],["Close event","close"]];
 for(const [name,action] of operations)button(actions,name,()=>act(action));
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 button(footer,"Reset",()=>{s=M.festivalStart();account.value="0";day.value="1";message="Choose an action.";draw();});
 function act(action){const a=Number(account.value),d=Number(day.value),next=M.festivalStep(s,action,a,d),delta=M.festivalSummary(next).total-M.festivalSummary(s).total;
 if(next===s){const k=a*2+d-1;if(["complete","claim","recover"].includes(action)){message=a===2&&d===1?"Rejected: ineligible account/day.":action==="complete"?(s.evidence&(1<<k)?"Completion already recorded.":"Rejected: completion outside active day."):s.grants[k]?"Already settled. No additional grant.":!(s.evidence&(1<<k))?"Rejected: no verified completion.":"Rejected: settlement not permitted in current phase/day.";}else message="No change: operation unavailable or already applied.";}
 else message=delta?"Granted "+delta+" credits.":action==="complete"?"Completion recorded. No grant yet.":"Event state updated. Existing grants preserved.";
 s=next;draw();}
 function draw(){out.replaceChildren();const summary=M.festivalSummary(s);
 rows(out,[["Event day",s.day],["Claim path",s.phase],["Active revision","V"+s.revision],["Total supply",summary.total+" credits"],["Settled keys",summary.settled+" / 5"],["Preserved excess",summary.excess+" credits"]]);
 const board=el("div",out,undefined,"cp-sim-slots");for(let a=0;a<3;a++){const tile=el("div",board,undefined,"cp-sim-slot");el("strong",tile,"Account "+String.fromCharCode(65+a));el("span",tile,"Balance: "+summary.balances[a]);for(let d=1;d<=2;d++){const k=a*2+d-1;el("small",tile,"Day "+d+": "+(a===2&&d===1?"Ineligible":s.grants[k]?"Granted "+s.grants[k]:(s.evidence&(1<<k))?"Verified, unsettled":"No completion"));}}
 result(out,message);live.textContent=message+" Total supply: "+summary.total+" credits.";
 }draw();
}
  function previewRenderer(root,id){
 const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
 let s=M.previewStart(),message="Confirmed mode A.";
 const buttons={};for(const [a,n] of [["request","Request mode B"],["applied","Application succeeds"],["fail","Application fails"],["tick","Advance 1 second"],["confirm","Confirm preview"],["cancel","Cancel"],["restart","Restart game"]])buttons[a]=button(actions,n,()=>act(a));
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 button(footer,"Reset",()=>{s=M.previewStart();message="Confirmed mode A.";draw();});
 function act(a){const n=M.previewStep(s,a);message=n===s?"Action unavailable.":a==="request"?"Waiting for application; timer not started.":a==="applied"?"Preview applied; confirmation window started.":a==="confirm"?"Mode B confirmed.":a==="restart"?"Last confirmed mode restored.":a==="fail"?"Application failed; mode A retained.":a==="cancel"?"Preview cancelled.":n.phase==="idle"?"Preview expired; previous mode restored.":"Preview time advanced.";s=n;draw();}
 function draw(){out.replaceChildren();rows(out,[["Confirmed mode",s.confirmed],["Effective mode",s.effective],["Phase",s.phase],["Time remaining",s.remaining+" seconds"]]);bar(out,"Confirmation window",s.remaining+" / 15",s.remaining/15);result(out,message);live.textContent=message+" Effective mode "+s.effective+".";
 buttons.request.disabled=s.phase!=="idle"||s.confirmed==="B";buttons.applied.disabled=buttons.fail.disabled=s.phase!=="applying";buttons.tick.disabled=buttons.confirm.disabled=s.phase!=="preview";buttons.cancel.disabled=s.phase==="idle";
 }draw();
 }
 function benchRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
 const label=el("label",controls,"Confirmation policy","cp-lab-control"),policy=el("select",label);policy.setAttribute("aria-label","Confirmation policy");for(const [v,n] of [["confirm","Confirm changes"],["immediate","Immediate equip"]]){const o=el("option",policy,n);o.value=v;}
 const names=["Scanner (A)","Grapple (B)","Thermal lens (C)"];let s=M.benchStart(),count=0,message="Ready.";
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 for(const a of ["Previous","Next","Activate","Back"])button(actions,a,()=>act(a));
 function reset(){s=M.benchStart(policy.value==="immediate");count=0;message="Ready.";draw();}policy.addEventListener("change",reset);button(footer,"Reset",()=>{policy.value="confirm";reset();});
 function act(a){const n=M.benchStep(s,a);count++;message=n.equipped!==s.equipped?"Equipment changed.":s.screen==="Detail"&&a==="Activate"&&s.item===2?"Locked: training certificate required.":s.screen==="Detail"&&a==="Activate"&&s.item===s.equipped?"Already equipped.":n.screen==="Closed"?"Bench closed.":n.screen==="Confirm"?"Confirm the change; Cancel is the default choice.":n.screen==="Detail"?"Inspecting "+names[n.item]+".":"No equipment change.";s=n;draw();}
 function draw(){out.replaceChildren();rows(out,[["Screen",s.screen],["Equipped",names[s.equipped]],["Input count",count]]);const board=el("div",out,undefined,"cp-sim-slots");
 for(let i=0;i<3;i++){const tile=el("div",board,undefined,"cp-sim-slot");tile.dataset.active=String(s.item===i);el("strong",tile,names[i]);el("span",tile,i===2?"Locked":i===s.equipped?"Equipped":"Available");if(s.item===i)el("small",tile,s.screen==="List"?"Focused":"Inspected");}
 if(s.screen==="Confirm")rows(out,[["Pending tool",names[s.item]],["Focused choice",s.choice?"Apply":"Cancel"]]);result(out,message);live.textContent=message+" "+s.screen+". Equipped "+names[s.equipped]+".";
 }draw();
 }
  function lockRenderer(root,id){
 const body=header(root,id),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
 let s=M.lockStart(),last=null,tick=0,saved=null;
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 for(const cmd of ["Start","Cancel","Recharge","Wait"])button(actions,cmd,()=>{last=M.lockStep(s,cmd);s=last.state;tick++;draw();});
 button(actions,"Save state",()=>{saved={...s};last=null;draw("State saved; no tick advanced.");});
 const restore=button(actions,"Restore state",()=>{if(saved){s={...saved};last=null;draw("State restored; no unlock event emitted.");}});
 button(footer,"Reset",()=>{s=M.lockStart();last=null;tick=0;saved=null;draw();});
 function draw(message){out.replaceChildren();rows(out,[["Charge",s.charge+" / 2"],["Remaining ticks",s.remaining],["Door",s.unlocked?"Unlocked":"Locked"],["Commands processed",tick],["Saved state",saved?[saved.charge,saved.remaining,saved.unlocked?"Unlocked":"Locked"].join(", "):"None"]]);bar(out,"Charge",s.charge+" / 2",s.charge/2);
 if(last)rows(out,[["Command result",last.accepted?"Accepted":"Rejected"],["Charge spent",last.spent],["Unlock event",last.event?"Emitted":"None"]]);
 const msg=message||(last?(last.accepted?"Command accepted.":"Command rejected.")+(last.event?" Unlock event emitted.":" No unlock event."):"Ready.");result(out,msg);live.textContent=msg;restore.disabled=!saved;
 }draw();
 }
 function saveRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),actions=el("div",body,undefined,"cp-lab-actions"),footer=el("div",body,undefined,"cp-lab-footer");
 const label=el("label",controls,"Write policy","cp-lab-control"),policy=el("select",label);policy.setAttribute("aria-label","Write policy");for(const [v,n] of [["atomic","Atomic snapshot"],["key-first","Key first"],["gate-first","Gate first"]]){const o=el("option",policy,n);o.value=v;}
 let cut=0;const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 for(const [c,n] of [[0,"Before operation"],[1,"Interrupt between writes"],[2,"After operation"]])button(actions,n,()=>{cut=c;draw();});
 policy.addEventListener("change",draw);button(footer,"Reset",()=>{policy.value="atomic";cut=0;draw();});
 function draw(){const s=M.gateSnapshot(policy.value,cut);out.replaceChildren();rows(out,[["Snapshot boundary",["Before operation","Between writes","After operation"][cut]],["Restored keys",s.key],["Restored gate",s.open?"Open":"Closed"],["Consistency",s.valid?"Valid snapshot":"Invalid snapshot"]]);
 const msg=s.valid?"The restored facts satisfy the gate contract.":s.key===0?"Key lost without access.":"Access granted without consumption.";result(out,msg);live.textContent=msg;
 }draw();
 }
  function productionSelect(parent,name,options){const label=el("label",parent,name,"cp-lab-control"),input=el("select",label);input.setAttribute("aria-label",name);for(const [value,title] of options){const o=el("option",input,title);o.value=String(value);}return input;}
 function productionPlanner(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),footer=el("div",body,undefined,"cp-lab-footer");
 const scope=productionSelect(controls,"Feature scope",[["baseline","Baseline"],["diagnostics","Checkpoint diagnostics"],["lockpicking","Lockpicking alternative"]]),engineers=productionSelect(controls,"Engineers",[[1,"One"],[2,"Two qualified engineers"]]),audio=productionSelect(controls,"Audio available from",[[4,"Day 4"],[5,"Day 5"],[6,"Day 6"]]);
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");for(const input of [scope,engineers,audio])input.addEventListener("change",draw);button(footer,"Reset",()=>{scope.value="baseline";engineers.value="1";audio.value="4";draw();});
 function draw(){const r=M.productionPlan(scope.value,+engineers.value,+audio.value);out.replaceChildren();rows(out,[["Earliest scheduled review","Day "+r.finish],["Task effort",r.effort+" person-days"],["Seven-day target",r.finish<=7?"Within target":"Misses target by "+(r.finish-7)+" days"]]);
 const graph=svgEl("svg",out,{viewBox:"0 0 320 "+(24+r.tasks.length*23),role:"img","aria-label":"Task schedule by day; equivalent task dates below",class:"cp-lab-plot"});const unit=210/r.finish;
 for(let d=1;d<=r.finish;d++){const x=104+(d-1)*unit;svgEl("line",graph,{x1:x,x2:x,y1:17,y2:23+r.tasks.length*23,stroke:"currentColor","stroke-opacity":".12"});svgEl("text",graph,{x:x+unit/2,y:12,"text-anchor":"middle","font-size":10,fill:"currentColor"}).textContent=d;}
 r.tasks.forEach((t,i)=>{const y=20+i*23;svgEl("text",graph,{x:98,y:y+12,"text-anchor":"end","font-size":10,fill:"currentColor"}).textContent=t.id+" "+t.name;svgEl("rect",graph,{x:104+(t.start-1)*unit,y,width:t.days*unit-2,height:16,rx:2,fill:t.owner==="Engineering"?"var(--text-accent)":t.owner==="QA"?"var(--text-muted)":"var(--background-secondary)",stroke:t.owner==="Engineering"?"var(--text-accent)":"var(--text-muted)","stroke-width":1,"stroke-dasharray":t.owner==="QA"?"3 2":"none","fill-opacity":t.owner==="QA"?".45":"1","data-task-owner":t.owner});});
 el("p",out,"Accent fill: engineering. Muted dashed bars: QA. Outlined bars: other disciplines.","cp-lab-legend");const detail=el("details",out);el("summary",detail,"Task dates and owners");rows(detail,r.tasks.map(t=>[t.id+" "+t.name,t.owner+", Day "+t.start+(t.end===t.start?"":" to "+t.end)]));const msg="Schedule assumes task estimates hold and the retest succeeds; it does not establish readiness.";result(out,msg);live.textContent="Review Day "+r.finish+". "+r.effort+" person-days.";
 }draw();
 }
 function coverageRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),footer=el("div",body,undefined,"cp-lab-footer");
 const count=(name,max,initial)=>{const label=el("label",controls,name,"cp-lab-control"),input=el("input",label);input.type="range";input.min="1";input.max=String(max);input.step="1";input.value=String(initial);input.setAttribute("aria-label",name);return input;};
 const f=count("Enemy families",8,3),l=count("Room layouts",8,4),c=count("Visibility conditions",8,2),minutes=productionSelect(controls,"Review minutes",[[5,"5"],[10,"10"],[20,"20"],[30,"30"],[60,"60"]]);minutes.value="20";
 const sample=productionSelect(controls,"Sample size",[[0,"0"],[4,"4"],[8,"8"],[16,"16"],[512,"All supported"]]);sample.value="8";
 const label=el("label",controls,"Exclude one family-layout pair across all conditions","cp-lab-control"),excluded=el("input",label);excluded.type="checkbox";excluded.setAttribute("aria-label","Exclude one family-layout pair");
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");for(const i of [f,l,c,minutes,sample,excluded])i.addEventListener("input",draw);button(footer,"Reset",()=>{f.value="3";l.value="4";c.value="2";minutes.value="20";sample.value="8";excluded.checked=false;draw();});
 function draw(){const r=M.coverageBudget(+f.value,+l.value,+c.value,+minutes.value,excluded.checked,+sample.value);out.replaceChildren();rows(out,[["Families / layouts / conditions",[f.value,l.value,c.value].join(" / ")],["Possible configurations",r.possible],["Supported configurations",r.supported],["Sampled configurations",r.reviewed],["Unreviewed supported configurations",r.unreviewed],["Full inspection",r.fullMinutes+" minutes"],["Sample inspection",r.sampleMinutes+" minutes"]]);bar(out,"Sample coverage",r.reviewed+" / "+r.supported,r.supported?r.reviewed/r.supported:0);const msg="Sampling is not proof that unreviewed configurations work.";result(out,msg);live.textContent=r.supported+" supported, "+r.unreviewed+" unreviewed.";
 }draw();
 }
 function readinessRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),out=el("div",body,undefined,"cp-lab-output"),footer=el("div",body,undefined,"cp-lab-footer");
 const options=["Pass","Fail","Not tested","Retest required"].map(x=>[x,x]),defaults=["Pass","Pass","Fail","Not tested"],inputs=["Traversal","Feedback","Checkpoint restoration","Performance capture"].map((n,i)=>{const input=productionSelect(controls,n,options);input.value=defaults[i];return input;});
 const label=el("label",controls,"Authorize isolated internal demonstration","cp-lab-control"),limited=el("input",label);limited.type="checkbox";limited.setAttribute("aria-label","Authorize isolated internal demonstration");
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");for(const i of [...inputs,limited])i.addEventListener("input",draw);button(footer,"Reset",()=>{inputs.forEach((i,n)=>i.value=defaults[n]);limited.checked=false;draw();});
 function draw(){const states=inputs.map(i=>i.value),r=M.readinessDecision(states,limited.checked);out.replaceChildren();rows(out,[["Passed criteria",r.passed+" / 4"],["Evidence complete",r.ready?"Yes":"No"],["Review decision",r.decision]]);rows(out,["Traversal","Feedback","Checkpoint restoration","Performance capture"].map((n,i)=>[n,states[i]]));result(out,"A limited demonstration does not change evidence or authorize release.");live.textContent=r.decision;
 }draw();
 }
 function foundryRenderer(root,id){
 const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),footer=el("div",body,undefined,"cp-lab-actions");
 const scenario=productionSelect(controls,"Scenario",[["3:16","Original contract"],["2:16","Reduced income"],["3:24","Higher credit requirement"]]);let s=M.foundryStart(),history=[],message="",analysis=false;
 const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");
 const names={W:"Wait",D:"Direct delivery",C:"Craft kit",S:"Ship kit",I:"Install extractor"},costs={W:"No cost",D:"3 scrap → 4 credits",C:"4 scrap → 1 kit",S:"1 kit → 7 credits",I:"4 scrap + 4 credits"};
 const buttons={};for(const a of Object.keys(names)){const b=button(actions,names[a],()=>{const next=M.foundryStep(s,a);if(next===s){message="Rejected: no change.";draw();return;}history.push({state:s,action:a});s=next;message=names[a]+" committed.";draw();});buttons[a]=b;el("small",b,costs[a]);b.setAttribute("aria-label",names[a]);}
 const undo=button(footer,"Undo shift",()=>{if(history.length){s=history.pop().state;message="Previous shift restored.";draw();}});const inspect=button(footer,"Show continuation analysis",()=>{analysis=!analysis;draw();});function reset(){const [i,t]=scenario.value.split(":").map(Number);s=M.foundryStart(i,t);history=[];message="";analysis=false;draw();}scenario.addEventListener("change",reset);button(footer,"Reset",()=>{scenario.value="3:16";reset();});
 function draw(){out.replaceChildren();const done=s.round===8,valid=M.foundryActions(s);for(const a of Object.keys(buttons))buttons[a].disabled=!valid.includes(a);undo.disabled=!history.length;inspect.textContent=analysis?"Hide continuation analysis":"Show continuation analysis";inspect.setAttribute("aria-expanded",String(analysis));rows(out,[["Completed shifts",s.round+" / 8"],["Contract",s.target+" credits + 1 stored kit"],["Scrap "+(done?"at end":"available after income"),s.scrap],["Credits",s.credits],["Kits",s.kits],["Extractor",s.installed?"Installed":"Not installed"]]);bar(out,"Credit target",s.credits+" / "+s.target,s.credits/s.target);bar(out,"Shifts",s.round+" / 8",s.round/8);rows(out,[["Action history",history.map(x=>x.action).join(" ")||"None"]]);const status=done?(M.foundryGoal(s)?"Contract met.":"Contract not met."):"Choose one action for shift "+(s.round+1)+".";result(out,status+(message?" "+message:""));if(analysis){const r=M.foundryAnalysis(s);rows(out,[["Distinct reachable final states",r.levels.at(-1).states],["Legal remaining histories",r.levels.at(-1).histories],["Contract-meeting final states",r.winningStates],["Contract-meeting histories",r.winningHistories],["Winning histories with extractor",r.installedWinningHistories]]);el("p",out,"History counts are not player success probabilities.","cp-lab-legend");}live.textContent=status;}
 draw();
 }
 function refineryRenderer(root,id){let partial=false,check; numerical(root,id,[["Ore available",0,30,1,9,""],["Free plate storage",0,30,1,6,""],["Free slag storage",0,30,1,2,""],["Requested batches",0,30,1,3,""]],(out,[o,p,s,n])=>{const r=M.refineryBatch(o,p,s,n,partial);rows(out,[["Maximum legal batches",r.maximum],["Accepted batches",r.accepted],["Ore remaining",r.ore],["Plates produced",r.plates],["Slag produced",r.slag]]);bar(out,"Plate capacity",r.plates+" / "+p,p?r.plates/p:0);bar(out,"Slag capacity",r.slag+" / "+s,s?r.slag/s:0);const msg=r.accepted===n?"Request fulfilled.":r.accepted?"Partial acceptance.":"Request rejected; inventory unchanged.";result(out,msg);return msg;},{setup(actions,update){const label=el("label",actions,undefined,"cp-lab-check");check=el("input",label);check.type="checkbox";el("span",label,"Allow partial acceptance");check.addEventListener("change",()=>{partial=check.checked;update();});},reset(){partial=false;check.checked=false;}});}
 function rewardRecoveryRenderer(root,id){numerical(root,id,[["Activities",1,8,1,1,""],["Resources required",0,64,1,3,""]],(out,[rounds,threshold])=>{const r=M.rewardRecovery(rounds,threshold),g=svgEl("svg",out,{viewBox:"0 0 320 150",class:"cp-lab-plot",role:"img","aria-label":"Variable reward distribution; values listed below"}),w=288/r.outcomes.length;for(const [i,v] of r.outcomes.entries()){const h=v.probability*100,x=16+i*w;svgEl("rect",g,{x,y:118-h,width:w-5,height:h,rx:2,fill:v.units>=threshold?"var(--text-accent)":"var(--background-secondary)",stroke:v.units>=threshold?"var(--text-accent)":"var(--text-muted)","stroke-dasharray":v.units>=threshold?"none":"3 2","data-reward-bin":v.units});svgEl("text",g,{x:x+(w-5)/2,y:132,"text-anchor":"middle","font-size":10,fill:"currentColor"}).textContent=v.units;}el("p",out,"Filled bars meet the requirement; outlined bars do not. Horizontal axis: total units.","cp-lab-legend");rows(out,[["Expected units (both policies)",r.expected],["Reliable recovery",fmt(r.reliable*100)+"%"],["Variable recovery",fmt(r.variable*100)+"%"]]);const detail=el("details",out);el("summary",detail,"Exact outcome probabilities");rows(detail,r.outcomes.map(v=>[v.units+" units",fmt(v.probability*100,4)+"%"]));result(out,"Independent draws; no initial stock, other costs or recovery rules.");return "Reliable "+fmt(r.reliable*100)+"%; variable "+fmt(r.variable*100)+"%.";});}
 function factorialRenderer(root,id){numerical(root,id,[["Original warning, short recovery",0,10,1,3," / 10"],["Original warning, long recovery",0,10,1,4," / 10"],["Revised warning, short recovery",0,10,1,4," / 10"],["Revised warning, long recovery",0,10,1,8," / 10"]],(out,[a,b,c,d])=>{const r=M.factorialContrast(a,b,c,d);plot(out,"Successful defenses out of ten by recovery condition",[[[0,a],[1,b]],[[0,c],[1,d]]],1,10);el("p",out,"Solid: original warning. Dashed: revised warning. 0 = short recovery, 1 = long recovery.","cp-lab-legend");rows(out,[["Warning contrast, short",r.short+" percentage points"],["Warning contrast, long",r.long+" percentage points"],["Difference between contrasts",r.interaction+" percentage points"],["Both changes versus baseline",r.combined+" percentage points"]]);const msg="Descriptive contrasts in fictional data; no significance or causal conclusion is established.";result(out,msg);return msg+" Interaction: "+r.interaction+" points.";});}
 function evidenceRenderer(root,id){const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),group=productionSelect(controls,"Version",[["All","All records"],["A","Version A"],["B","Version B"]]);const label=el("label",controls,undefined,"cp-lab-check"),missing=el("input",label);missing.type="checkbox";el("span",label,"Include incomplete B record");const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");let reveal=false;const toggle=button(actions,"Reveal summary",()=>{reveal=!reveal;draw();});button(actions,"Reset",()=>{group.value="All";missing.checked=false;reveal=false;draw();});group.addEventListener("change",draw);missing.addEventListener("change",draw);function draw(){const r=M.playtestEvidence(missing.checked,group.value);out.replaceChildren();toggle.textContent=reveal?"Hide summary":"Reveal summary";toggle.setAttribute("aria-expanded",String(reveal));el("p",out,"Synthetic records, not actual human observations.","cp-lab-legend");rows(out,r.records.map(x=>[x[0]+" / "+x[1],(x[2]===null?"Understanding unknown":x[2]?"Correct":"Incorrect")+"; "+(x[3]||"Route unknown")+"; "+x[4]+"; "+(x[5]===null?"Invalid count unknown":x[5]+" invalid")]));if(reveal){rows(out,[["Recorded starts",r.starts],["Independent wins",r.independent],["Assisted wins",r.assisted],["Losses",r.loss],["Unknown outcomes",r.unknown],["Correct understanding",r.correct],["Incorrect understanding, independent win",r.incorrectIndependent],["Recorded invalid requests",r.invalid],["Independent win bounds",fmt(r.lower*100,1)+"% to "+fmt(r.upper*100,1)+"%"],["Known-outcome independent wins",fmt(r.knownRate*100,1)+"%"]]);result(out,"Do not treat an incomplete record as a loss or infer causality from this dataset.");}else result(out,"Count the outcomes and identify a counterexample before revealing the summary.");live.textContent=r.starts+" records; summary "+(reveal?"visible":"hidden");}draw();}
 function telemetryRenderer(root,id){const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output");const check=(name,value)=>{const label=el("label",controls,undefined,"cp-lab-check"),i=el("input",label);i.type="checkbox";i.checked=value;el("span",label,name);return i;};const duplicate=check("Duplicate delivery",true),late=check("Include late completion",false),reverse=check("Reverse arrival order",false);let reveal=false;const live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");const inspect=button(actions,"Reconstruct attempts",()=>{reveal=!reveal;draw();});button(actions,"Reset",()=>{duplicate.checked=true;late.checked=false;reverse.checked=false;reveal=false;draw();});for(const i of [duplicate,late,reverse])i.addEventListener("change",draw);function draw(){const r=M.telemetryFixture(duplicate.checked,late.checked,reverse.checked);out.replaceChildren();inspect.textContent=reveal?"Hide reconstruction":"Reconstruct attempts";inspect.setAttribute("aria-expanded",String(reveal));rows(out,r.records.map((e,i)=>["Arrival "+(i+1)+" / "+e[0],"Attempt "+e[1]+", sequence "+e[2]+", "+e[3]]));if(reveal){rows(out,r.outcomes.map(e=>["Attempt "+e.id,e.status]));rows(out,[["Duplicate deliveries removed",r.duplicates],["Accepted attempts",r.accepted],["Known completions",r.complete],["Cancellations",r.cancelled],["Unknown outcomes",r.unknown],["Recorded completion fraction",fmt(r.recordedRate*100,1)+"%"],["Known-outcome fraction",fmt(r.knownRate*100,1)+"%"]]);result(out,"Use event identity, attempt identity and the declared within-attempt sequence. Missing terminal events remain unknown.");}else result(out,"Predict the four outcomes, then reconstruct the attempts.");live.textContent=r.records.length+" event deliveries; reconstruction "+(reveal?"visible":"hidden");}draw();}
 function definitionUpdateRenderer(root,id){numerical(root,id,[["Original maximum",1,100,1,100,""],["Current durability (%)",0,100,1,60,"%"],["New maximum",1,100,1,80,""]],(out,[max,pct,next])=>{const current=Math.round(max*pct/100),r=M.definitionUpdate(max,current,next);rows(out,[["Original amount",current+" / "+max]]);for(const [key,label] of [["newOnly","New instances only"],["amount","Preserve amount"],["proportion","Preserve proportion"],["damage","Preserve damage"]]){const v=r[key];bar(out,label,fmt(v.current)+" / "+v.max,v.current/v.max);}result(out,"Proportional durability is displayed without imposing a runtime integer rounding policy.");return "Four policies compared for "+current+" out of "+max+".";});}
 function burstDependencyRenderer(root,id){let afterLast=false,check;numerical(root,id,[["Shots",1,10,1,3,""],["Shot interval (tenths of a second)",0,20,1,2,""],["Cooldown (tenths of a second)",0,100,1,3,""]],(out,[shots,interval,cooldown])=>{const r=M.burstDependency(shots,interval,cooldown,afterLast);rows(out,[["First-to-last shot duration",fmt(r.duration/10)+" s"],["Between burst starts",fmt(r.startInterval/10)+" s"],["Gap after final shot",fmt(r.gap/10)+" s"],["Classification",r.classification]]);result(out,r.gap<0?"Invalid if overlapping bursts are prohibited.":r.gap===0?"Define same-time ordering before accepting this boundary.":"Bursts are separated.");return r.classification;},{setup(actions,update){const label=el("label",actions,undefined,"cp-lab-check");check=el("input",label);check.type="checkbox";el("span",label,"Cooldown starts after final shot");check.addEventListener("change",()=>{afterLast=check.checked;update();});},reset(){afterLast=false;check.checked=false;}});}
 function sensitivityRenderer(root,id){numerical(root,id,[["Upgrade price",0,300,1,120,""],["Reward per successful run",0,100,1,30,""],["Mandatory cost per run",0,100,1,10,""]],(out,[price,reward,cost])=>{const r=M.progressionSensitivity(price,reward,cost);rows(out,[["Net resources per run",r.net],["Successful runs required",r.runs===null?"Unreachable":r.runs],["Total net resources",r.total===null?"Not applicable":r.total]]);if(r.runs!==null&&price>0)bar(out,"Before final run",(r.runs-1)*r.net+" / "+price,(r.runs-1)*r.net/price);result(out,"Assumes zero starting resources, fixed rewards and costs paid before saving; no other spending.");return r.runs===null?"Unreachable":r.runs+" successful runs";});}
 function ledgerRecoveryRenderer(root,id){const body=header(root,id),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");let s=M.ledgerRecoveryStart(),message="Start from revision 4.",reveal=true;const inspect=button(actions,"Inspect accepted state",()=>{reveal=true;draw();});for(const [a,label] of [["fail","Fail before commit"],["publish","Publish request"],["lost","Lose acknowledgement"],["retry","Retry same request"],["conflict","Reuse ID with different content"],["stale","Submit new request from revision 4"]])button(actions,label,()=>{const r=M.ledgerRecoveryStep(s,a);s=r.state;message=r.message;reveal=a!=="lost"||!message.startsWith("Response lost");draw();});button(actions,"Reset",()=>{s=M.ledgerRecoveryStart();message="Start from revision 4.";reveal=true;draw();});function draw(){out.replaceChildren();inspect.disabled=reveal;rows(out,reveal?[["Accepted revision",s.revision],["Lamp cost",10],["Coil cost",s.coil],["Beacon cost",50],["Recorded request",s.receipt?s.receipt.id:"None"]]:[["Accepted state","Unknown to author until inspected"]]);result(out,message);live.textContent=message;}draw();}
 function stationRenderer(root,id){const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");const b=productionSelect(controls,"Exposed cache energy cost",[[3,"3 (original)"],[4,"4"]]),r=productionSelect(controls,"Recharge energy",[[0,"0"],[1,"1"],[2,"2 (original)"],[3,"3"]]),score=productionSelect(controls,"Scoring policy",[["salvage","Salvage only"],["energy","Salvage + twice energy"],["time","Salvage + three times time"]]);r.value="2";let s=M.stationStart(),history=[],reveal=false;const names={A:"Collect A",B:"Collect B",C:"Collect C",Recharge:"Recharge",Exit:"Exit",Stop:"Stop without exiting"},buttons={};for(const [a,label] of Object.entries(names))buttons[a]=button(actions,label,()=>{const next=M.stationStep(s,a);if(next!==s){history.push(s);s=next;draw();}});const undo=button(actions,"Undo action",()=>{if(history.length)s=history.pop();draw();}),analysis=button(actions,"Show route analysis",()=>{reveal=!reveal;draw();});button(actions,"Reset",()=>{b.value="3";r.value="2";score.value="salvage";start();});function start(){s=M.stationStart(Number(b.value),Number(r.value),score.value);history=[];reveal=false;draw();}for(const c of [b,r,score])c.addEventListener("change",start);function draw(){out.replaceChildren();const legal=M.stationActions(s);for(const a in buttons)buttons[a].disabled=!legal.includes(a);undo.disabled=!history.length;analysis.textContent=reveal?"Hide route analysis":"Show route analysis";analysis.setAttribute("aria-expanded",String(reveal));rows(out,[["Energy",s.e+" / 6"],["Time",s.t],["Salvage",s.s+" / 6 required"],["Caches collected",s.used.join(", ")||"None"],["Recharge",s.recharged?"Used":"Available"],["Outcome",s.phase],["Score",M.stationScore(s)??"Not qualified"]]);el("p",out,"A: 2 energy, 2 time, 2 salvage. B: "+s.b+" energy, 1 time, 3 salvage. C: 2 energy, 2 time, 4 salvage. Exit: 1 energy, 1 time.","cp-lab-legend");if(reveal){const wins=M.stationAnalysis(s);rows(out,[["Winning continuations",wins.length],["Best qualifying score",wins.length?Math.max(...wins.map(w=>w.score)):"None"]]);const detail=el("details",out);el("summary",detail,"Show winning sequences");rows(detail,wins.map(w=>[w.route.join(" → ")||"Already exited","E "+w.e+", T "+w.t+", S "+w.s+", score "+w.score]));}const msg=s.phase==="Won"?"Exited successfully.":s.phase==="Lost"?"Run ended without meeting the goal.":"Choose an affordable action; exit requires six salvage to win.";result(out,msg);live.textContent=msg+" Energy "+s.e+", time "+s.t+", salvage "+s.s+"."; }draw();}
 function harborRelayRenderer(root,id){const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");const budget=productionSelect(controls,"Starting work tokens",[[3,"3 (original)"],[4,"4"],[5,"5"]]);let s=M.harborRelayStart();const labels={radio:"Restore radio",pump:"Repair pump",shelter:"Open shelter",beacon:"Light beacon",depart:"Depart"},buttons={};for(const [a,label] of Object.entries(labels))buttons[a]=button(actions,label,()=>{s=M.harborRelayStep(s,a);draw();});button(actions,"Reset",()=>{budget.value="3";s=M.harborRelayStart();draw();});budget.addEventListener("change",()=>{s=M.harborRelayStart(Number(budget.value));draw();});function draw(){out.replaceChildren();const legal=M.harborRelayActions(s);for(const a in buttons)buttons[a].disabled=!legal.includes(a);rows(out,[["Work tokens remaining",s.tokens],["Radio (1)",s.radio?"Restored":"Not restored"],["Pump (2)",s.pump?"Workshop remains dry":"Incomplete"],["Shelter (1)",s.shelter?"Covered waiting place available":"Incomplete"],["Beacon (1)",s.beacon?"Visible guide for incoming crew":"Incomplete"],["Departure",s.departed?"Departed":s.radio?"Available":"Unavailable"]]);const msg=s.departed?"Ferry departed. Completed work is reflected above; no combined score.":s.radio?"Choose optional work or depart.":"Restore the radio before optional work.";result(out,msg);live.textContent=msg+" "+s.tokens+" tokens remaining."; }draw();}
  function restorationComparisonRenderer(root,id){const body=header(root,id),controls=el("div",body,undefined,"cp-lab-controls"),actions=el("div",body,undefined,"cp-lab-actions"),out=el("div",body,undefined,"cp-lab-output"),live=el("p",body,"","cp-lab-sr");live.setAttribute("role","status");const timeLabel=el("label",controls,"Observation time (ms)","cp-lab-control"),time=el("input",timeLabel);time.type="range";time.min="0";time.max="1500";time.step="50";time.value="1000";time.setAttribute("aria-label","Observation time (ms)");const timeValue=el("span",timeLabel,"1000 ms");const cancel=productionSelect(controls,"Cancellation request",[["none","None"],["800","800 ms"],["900","900 ms"],["1000","1000 ms"],["1200","1200 ms"]]);button(actions,"Reset",()=>{time.value="1000";cancel.value="none";draw();});time.addEventListener("input",draw);cancel.addEventListener("change",draw);function draw(){out.replaceChildren();timeValue.textContent=time.value+" ms";const values=M.restorationComparison(Number(time.value),cancel.value==="none"?null:Number(cancel.value));for(const v of values){const block=el("div",out);el("h4",block,v.duration===1200?"Original: 1.2 seconds":"Proposed: 0.9 seconds");const bar=el("progress",block);bar.max=v.duration;bar.value=v.progress;bar.setAttribute("aria-label","Restoration progress");rows(block,[["State",v.phase],["Charge remaining",v.charge],["Exit",v.exit?"Available":"Locked"],["Committed results",v.commits]]);}const msg=values[0].phase===values[1].phase?"Both contracts currently agree on state.":"The contracts currently differ in state.";result(out,msg);el("p",out,"Cancellation before completion resets progress without spending charge. At the same instant, completion takes precedence in this model. Each comparison starts from an eligible attempt with two charge.","cp-lab-legend");live.textContent=msg+" Original "+values[0].phase+"; proposed "+values[1].phase+"."; }draw();}
  const renderers={"restoration-comparison":restorationComparisonRenderer,"signal-station":stationRenderer,"harbor-relay":harborRelayRenderer,"definition-update":definitionUpdateRenderer,"burst-dependency":burstDependencyRenderer,"progression-sensitivity":sensitivityRenderer,"ledger-recovery":ledgerRecoveryRenderer,"factorial-comparison":factorialRenderer,"playtest-evidence":evidenceRenderer,"telemetry-inspector":telemetryRenderer,"foundry-dispatch":foundryRenderer,"refinery-batches":refineryRenderer,"reward-recovery":rewardRecoveryRenderer,"production-planner":productionPlanner,"coverage-budget":coverageRenderer,"readiness-review":readinessRenderer,"capacitor-lock":lockRenderer,"save-consistency":saveRenderer,"settings-preview":previewRenderer,"equipment-bench":benchRenderer,"harbor-festival":festivalRenderer,"harbor-crew":harborRenderer,"undo-contract":undoBench,"focus-restoration":focusBench,"workflow-cost":workflowBench,"encounter-workshop":encounterWorkshop,"circuit-works":systemChallenge,"signal-bridge":systemChallenge,"cargo-junction":cargoJunction,"watchtower":playableChallenge,"salvage-station":playableChallenge,"signal-crossing":route,"relay-restoration":relay,"attack-timing":attack,"weighted-rewards":weighted,"economy-balance":economy,"diminishing-returns":growth,"stopping-distance":stopping,"directional-test":direction,"interpolation":interpolation,"vector-projection":newLabs,"damage-falloff":newLabs,"half-life":newLabs,"movement-approach":newLabs,"clue-sufficiency":newLabs,"tooling-investment":newLabs,"reward-thresholds":newLabs,"reinforcing-feedback":newLabs,"signal-bench":newLabs,"missing-outcomes":newLabs,"switchyard-nine":newLabs,"relay-annex":newLabs,"wave-trigger":newLabs,"upgrade-payback":newLabs,"cue-budget":newLabs,"quest-dependencies":newLabs,"resource-capacity":newLabs,"effect-stacking":newLabs,"transition-priority":newLabs,"traversal-exposure":newLabs,"branch-convergence":newLabs,"sensor-frequency":newLabs,"damage-breakpoints":newLabs,"cohort-mix":newLabs,"authoring-validation":newLabs,"encounter-responses":newLabs,"progression-route":newLabs,"onboarding-transfer":newLabs,"constraint-builder":newLabs,"cooperative-coordination":newLabs,"playtest-interpretation":newLabs,"clue-knowledge":newLabs,"action-economy":newLabs,"awareness-trace":newLabs,"expedition-return":newLabs,"corrective-economy":newLabs,"seasonal-allowance":newLabs,"director-cycle":newLabs,"transaction-debugger":newLabs,"eligible-weights":newLabs};
  for(const root of document.querySelectorAll("section[data-play-lab]")) {
    const id=root.dataset.playLab;
    if(!Object.prototype.hasOwnProperty.call(renderers,id))continue;
    const scratch=document.createElement("div");
    try {renderers[id](scratch,id);root.replaceChildren(...scratch.childNodes);root.dataset.ready="true";}
    catch(error){root.dataset.ready="false";root.dataset.error="initialization";const fallback=root.querySelector(".cp-lab-fallback");if(fallback)fallback.textContent="This interactive tool could not start. Try refreshing the page, or use the written example below.";console.error("Unable to initialize play lab",id,error);}
  }
})();
