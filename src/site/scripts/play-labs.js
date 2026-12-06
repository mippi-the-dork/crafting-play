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
  function plot(parent,label,series,xMax,yMax,point) {
    const s=svgEl("svg",parent,{viewBox:"0 0 272 164",role:"img","aria-label":label,class:"cp-lab-plot"});
    const x=v=>40+v/xMax*216, y=v=>140-v/yMax*120;
    svgEl("path",s,{d:"M40 20 V140 H256",fill:"none",stroke:"currentColor","stroke-opacity":".4"});
    for (const [i,t] of [[0,0],[1,0.5],[2,1]]) {
      const xx=x(t*xMax), yy=y(t*yMax);
      if(i) svgEl("path",s,{d:"M40 "+yy+" H256",stroke:"currentColor","stroke-opacity":".12"});
      const tx=svgEl("text",s,{x:xx,y:156,"text-anchor":"middle","font-size":13,fill:"currentColor"});tx.textContent=fmt(t*xMax,1);
      const ty=svgEl("text",s,{x:36,y:yy+4,"text-anchor":"end","font-size":13,fill:"currentColor"});ty.textContent=fmt(t*yMax,1);
    }
    series.forEach((data,i)=>svgEl("polyline",s,{points:data.map(([a,b])=>x(a)+","+y(b)).join(" "),fill:"none",stroke:i?"currentColor":"var(--text-accent)", "stroke-width":2.4,"stroke-dasharray":i?"5 4":""}));
    if(point) svgEl("circle",s,{cx:x(point[0]),cy:y(point[1]),r:4,fill:"var(--text-accent)",stroke:"var(--background-primary)","stroke-width":1.5});
    return s;
  }
  function bar(parent,label,value,fraction) {
    const row=el("div",parent,undefined,"cp-lab-bar-row");
    el("span",row,label);el("span",row,value,"cp-lab-bar-value");
    const track=el("div",row,undefined,"cp-lab-track");track.setAttribute("aria-hidden","true");
    el("div",track,undefined,"cp-lab-fill").style.width=Math.max(0,Math.min(100,fraction*100))+"%";
  }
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
    button(actions,"Reset",()=>{inputs.forEach(i=>i.reset());if(extra?.changed)extra.changed();update();});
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
      rows(view,[["Location",M.names[s.place]],["Charge",s.charge+" / 2"],["Relay",s.restored?"Restored":"Not restored"],["Actions taken",s.actions]]);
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
      bar(view,"Progress",fmt(s.elapsed*0.3,1)+" / 1.2 s",s.elapsed/4);
      status.textContent=message;
    }
    draw();
  }
  function attack(root,id) {
    numerical(root,id,[["Windup",100,1200,50,600," s",v=>fmt(v/1000)],["Active window",50,600,50,200," s",v=>fmt(v/1000)],["Recovery",100,1200,50,500," s",v=>fmt(v/1000)],["Inspect time",0,3000,50,600," s",v=>fmt(v/1000)]],(out,[w,a,r,t])=>{
      const p=M.attackPhase(w,a,r,t),intervals=[["Windup",w],["Active",a],["Recovery",r]];
      const line=el("div",out,undefined,"cp-lab-timeline");line.setAttribute("aria-hidden","true");
      intervals.forEach(([label,value],i)=>{const part=el("div",line,"",i===1?"cp-lab-active":"");part.style.flexGrow=value;});
      const cursor=el("span",line,undefined,"cp-lab-cursor");cursor.style.left=Math.min(100,t/p.end*100)+"%";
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
      ["Wood","Ore","Crystal"].forEach((name,i)=>bar(out,name,fmt(probabilities[i]*100,1)+"%"+(counts?" | "+counts[i]+" of 100":""),probabilities[i]));
      result(out,total?(drawn?"Sample 100 independent draws (seed "+seed+"). The bars show exact chances.":"Total eligible weight: "+total+"."):"No eligible reward. A draw returns no item.");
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
      rows(out,[["Benefit",fmt(b)+"%"],["Effective health",fmt(M.effectiveHealth(x,k))],["Next 10 investment",fmt(M.benefit(x+10,k)-b)+" percentage points"]]);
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
      rows(out,[["Dot product",d===0?"Undefined (zero distance)":fmt(p.dot,4)],["Threshold",fmt(p.threshold,4)],["Within angle",p.angular?"Yes":"No"],["Within range",p.inRange?"Yes":"No"],["Eligible",p.eligible?"Yes":"No"]]);
      result(out,"This checks angle and distance only. Walls and other eligibility rules are separate.");
      return p.eligible?"Target eligible.":"Target not eligible.";
    });
  }
  function interpolation(root,id) {
    numerical(root,id,[["Elapsed fraction",0,1,0.05,0.25,""]],(out,[t])=>{
      const v=M.interpolate(t),samples=Array.from({length:41},(_,i)=>i/40);
      plot(out,"Smoothstep and linear fractions against normalized time",[samples.map(x=>[x,M.interpolate(x).smoothstep]),samples.map(x=>[x,x])],1,1,[t,v.smoothstep]);
      el("p",out,"Solid: smoothstep. Dashed: linear.","cp-lab-legend");
      rows(out,[["Linear position",fmt(2*v.linear,4)+" m"],["Smoothstep position",fmt(2*v.smoothstep,4)+" m"]]);
      return "Linear "+fmt(2*v.linear,4)+" meters; smoothstep "+fmt(2*v.smoothstep,4)+" meters.";
    });
  }
  const renderers={"signal-crossing":route,"relay-restoration":relay,"attack-timing":attack,"weighted-rewards":weighted,"economy-balance":economy,"diminishing-returns":growth,"stopping-distance":stopping,"directional-test":direction,"interpolation":interpolation};
  for(const root of document.querySelectorAll("section[data-play-lab]")) {
    const id=root.dataset.playLab;
    if(!Object.prototype.hasOwnProperty.call(renderers,id))continue;
    const scratch=document.createElement("div");
    try {renderers[id](scratch,id);root.replaceChildren(...scratch.childNodes);root.dataset.ready="true";}
    catch(error){console.error("Unable to initialize play lab",id,error);}
  }
})();
