/* Pure models shared by the browser labs and their tests. */
(function (root, factory) {
  const models = factory();
  if (typeof module === "object" && module.exports) module.exports = models;
  else root.CraftingPlayLabModels = models;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const labs = Object.freeze({
    "signal-crossing": "Signal Crossing routes",
    "relay-restoration": "Relay restoration",
    "attack-timing": "Attack timing",
    "weighted-rewards": "Weighted rewards",
    "economy-balance": "Economy balance",
    "diminishing-returns": "Diminishing returns",
    "stopping-distance": "Stopping distance",
    "directional-test": "Directional test",
    "interpolation": "Interpolation"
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
  function benefit(investment,half) { return 100*investment/(investment+half); }
  function effectiveHealth(investment,half,health=100) { return health*(1+investment/half); }
  function stopping(speed,brake) { return { time:speed/brake,distance:speed*speed/(2*brake) }; }
  function directional(angle,half,distance,range) {
    const dot = Math.cos(angle*Math.PI/180), threshold = Math.cos(half*Math.PI/180);
    return { dot, threshold, angular:distance > 0 && dot >= threshold-1e-12, inRange:distance > 0 && distance <= range, eligible:distance > 0 && distance <= range && dot >= threshold-1e-12 };
  }
  function interpolate(t) { return { linear:t, smoothstep:t*t*(3-2*t) }; }
  return Object.freeze({ labs,places,names,routeStart,routeAction,shortestRoute,relayStart,relayAction,attackPhase,weights,ticket,sample,economy,benefit,effectiveHealth,stopping,directional,interpolate });
});
