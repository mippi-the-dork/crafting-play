# Workbook exercise source verification, pass 281

Baseline 6f3179ac9d6eafd7f2187fe68dfec623a3f6694b. Pass 280 CI 49746636914 succeeded. Reviewed written rule tables and relevant surrounding source for five new workbooks. This is a second authoring-side review using independent calculation methods where feasible, not independent human review.

## Feature Design & Specification Workbook

Quick card aligned with full eligibility; three missing boundary cases and acceptance fixture clarified. 288 eligibility combinations examined, four accepted.

Source replacements: 3.

## Playtest Planning & Iteration Workbook

Clarified current state versus future detection, prompt reference phase, explicit first-attempt failure before later assistance, and observation versus explanation. Eleven analytic interval cases and eight invented records checked.

Source replacements: 4.

## Prototype Planning & Evaluation Workbook

Independent bounded path enumeration confirms 17 returning sequences, five non-dominated pairs and maximum qualifying reserve value 8; added reproducible enumeration instructions.

Source replacements: 2.

## Systems & Dependencies Workbook

Clarified separate repair commitment and interval resolution; added rejection/retry trace and recovery success definition. Analytic recovery boundary checked for 18 starting flood/material pairs.

Source replacements: 3.

## Content Design & Scaling Workbook

Aligned preview and combined commitment, terminal state and zero detour charge. Recomputed 48 plans per deadline; 11 and 9 supported configurations.

Source replacements: 5.

## Reproducible results

- Skyreach: 288 eligibility combinations (2 ready states × 2 grounded states × 3 charge counts × 3 distances × 2 anchor × 2 corridor × 2 landing). Four accepted. Duplicate/persistence policies inspected in source; actual transaction implementation untested.
- Lantern Run: analytic half-open interval intersection, departure times 0, 3, 3.01, 4, 5.99, 6, 10, 11.99, 12, 15, 15.01; detected flags false, false, true, true, true, true, true, true, false, false, true. Invented record counts [{"correct":2,"pred":4,"success":1,"attempt":4},{"correct":3,"pred":3,"success":2,"attempt":3}]. No claim of human data.
- Floodline: bounded enumeration of one to four intermediate site visits, since each edge costs at least two and total battery is ten. 17 returning sequences; pairs 12,1; 15,0; 3,6; 5,4; 8,3. Maximum qualifying reserve value 8, maximum overall 15; bonus 4 leaves maximum 15.
- Breakwater: analytic Critical recovery with initial materials 0–2 and flood 0–5, within six intervals; baseline requires two materials, B requires 2 minus initial stock manual intervals before repair. Recovery matrix [{"f":0,"m":0,"A":false,"B":true},{"f":0,"m":1,"A":false,"B":true},{"f":0,"m":2,"A":true,"B":true},{"f":1,"m":0,"A":false,"B":true},{"f":1,"m":1,"A":false,"B":true},{"f":1,"m":2,"A":true,"B":true},{"f":2,"m":0,"A":false,"B":true},{"f":2,"m":1,"A":false,"B":true},{"f":2,"m":2,"A":true,"B":true},{"f":3,"m":0,"A":false,"B":true},{"f":3,"m":1,"A":false,"B":true},{"f":3,"m":2,"A":true,"B":true},{"f":4,"m":0,"A":false,"B":false},{"f":4,"m":1,"A":false,"B":true},{"f":4,"m":2,"A":true,"B":true},{"f":5,"m":0,"A":false,"B":false},{"f":5,"m":1,"A":false,"B":false},{"f":5,"m":2,"A":true,"B":true}]. Repair+rejected allocation then retry manually traced; no claim of independent engine implementation.
- Waystation: 48 candidate plans per deadline variant, 11 versus 9 supported configurations; original and tool budget expressions checked algebraically, break-even six; actual authoring throughput unmeasured.

All five remain Needs Polish; accuracy, verification and presentation pending. No new workbook, tool or status promotion. Next: original workbook diagnostic and reference review.
