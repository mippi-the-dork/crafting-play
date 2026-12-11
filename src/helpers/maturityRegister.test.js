import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import maturity from "../../scripts/maturity-register.cjs";
const { assess, criteria }=maturity;
const source="> **Status: Polished.**\n\n## Example\n";
const sha256=createHash("sha256").update(source).digest("hex");
const checks=Object.fromEntries(criteria.map(k=>[k,"Pass"]));
const evidence=Object.fromEntries(criteria.map(k=>[k,"Reviewed specific evidence for "+k]));
describe("Maturity review policy",()=>{
 it("does not promote a legacy label",()=>expect(assess(source).proposed).toBe("In Progress"));
 it("requires evidence and a reviewer",()=>{expect(assess(source,{sha256,checks}).proposed).toBe("In Progress");expect(assess(source,{sha256,checks,evidence,reviewer:"Editor"}).proposed).toBe("Published");});
 it("invalidates stale reviews",()=>expect(assess(source+"Changed",{sha256,checks,evidence,reviewer:"Editor"}).reviewState).toBe("Re-review required"));
 it("does not promote a failed criterion",()=>expect(assess(source,{sha256,checks:{...checks,accuracy:"Fail"},evidence,reviewer:"Editor"}).proposed).toBe("In Progress"));
 it("retains an explicit draft assessment",()=>expect(assess(source,{sha256,stage:"Draft"}).proposed).toBe("Draft"));
});

describe("Maturity queue",()=>{
 const record={sha256,checks,evidence,reviewer:"Editor"};
 it("distinguishes verification from content corrections",()=>{expect(assess(source,{...record,checks:{...checks,presentation:"Pending"}}).queue).toBe("Verification outstanding");expect(assess(source,{...record,checks:{...checks,accuracy:"Fail"}}).queue).toBe("Content corrections required");});
 it("does not classify an unreviewed criterion as verification-only",()=>expect(assess(source,{...record,checks:{application:"Pass"}}).queue).toBe("Review incomplete"));
 it("keeps approval and stale review separate",()=>{expect(assess(source,record).queue).toBe("Ready for approval");expect(assess(source+"Changed",record).queue).toBe("Re-review required");expect(assess(source).queue).toBe("Unreviewed");});
});

describe("Maturity evidence validation",()=>{
 const record={sha256,checks,evidence,reviewer:"Editor"};
 it.each([undefined,null,0,42,true,{},[],["Reviewed"],"", "   "])("treats invalid evidence %j as incomplete",value=>{
  const result=assess(source,{...record,evidence:{...evidence,presentation:value}});
  expect(result.proposed).toBe("In Progress");
  expect(result.queue).toBe("Review incomplete");
  expect(result.outstanding).toEqual(["presentation"]);
 });
 it("requires a meaningful explanation for not applicable criteria",()=>{
  const result=assess(source,{...record,checks:{...checks,references:"Not applicable"},evidence:{...evidence,references:42}});
  expect(result.proposed).toBe("In Progress");
  expect(result.outstanding).toContain("references");
 });
 it("accepts a documented not applicable criterion",()=>{
  const result=assess(source,{...record,checks:{...checks,references:"Not applicable"},evidence:{...evidence,references:"Original hypothetical example; no external claims."}});
  expect(result.proposed).toBe("Published");
  expect(result.outstanding).toEqual([]);
 });
});
