# Spreadsheet formula verification

## Pass 75

Source: repository commit bf7997d1d892ccd6e31e360059c941116fd8c94f. Original CSV formulas transcribed unchanged into artifact_tool at B9:B11; inputs at B4 onward. Each scenario compares three outputs to independently calculated expected values (numeric tolerance 1e-9). I = Invalid. This verifies calculation behavior, not CSV import or Excel/Google Sheets compatibility.

| CSV | Inputs (B4 onward) | Expected and observed B9:B11 |
|---|---|---|
| combat-balancing | 12,.25,41 | 48,4,1 |
| combat-balancing | 10,.5,20 | 20,2,1 |
| combat-balancing | 0,.25,41 | I,I,I |
| combat-balancing | 12,0,41 | I,4,I |
| combat-balancing | 12,.25,-1 | 48,I,I |
| combat-balancing | x,.25,41 | I,I,I |
| movement-metrics | 6,4,6,3,.25 | 4.5,sqrt(24),2+sqrt(24)/4 |
| movement-metrics | 6,4,6,10,0 | 4.5,6,3 |
| movement-metrics | 0,4,6,0,0 | 0,0,0 |
| movement-metrics | 6,0,6,3,.25 | I,I,I |
| movement-metrics | 6,4,0,3,.25 | 4.5,sqrt(24),I |
| movement-metrics | 6,4,6,-1,.25 | 4.5,I,I |
| probability-rewards | 3,7,12,0 | .3,.7,3.6 |
| probability-rewards | 0,7,12,2 | 0,1,2 |
| probability-rewards | 1,1,-4,2 | .5,.5,-1 |
| probability-rewards | 0,0,12,0 | I,I,I |
| probability-rewards | -1,7,12,0 | I,I,I |
| probability-rewards | 3,7,x,0 | .3,.7,I |
| progression-modeling | 10,.15,5,50,50 | 20,.5,60/110-.5 |
| progression-modeling | 10,0,0,0,50 | 10,0,1/6 |
| progression-modeling | 10,.15,1.5,50,50 | I,.5,60/110-.5 |
| progression-modeling | 10,-.1,5,50,50 | I,.5,60/110-.5 |
| progression-modeling | 10,.15,5,50,0 | 20,I,I |
| progression-modeling | 10,.15,x,50,50 | I,.5,60/110-.5 |
| puzzle-recovery | 11,5,6 | 6,0,Exists |
| puzzle-recovery | 11,5,7 | 6,-1,None within budget |
| puzzle-recovery | 0,0,0 | 0,0,Exists |
| puzzle-recovery | 11,12,0 | -1,-1,None within budget |
| puzzle-recovery | 11,5,.5 | I,I,I |
| puzzle-recovery | 11,x,6 | I,I,I |
| feature-capacity | 160,24,40,64,32 | 136,136,0 |
| feature-capacity | 160,24,40,64,40 | 136,144,-8 |
| feature-capacity | 0,0,0,0,0 | 0,0,0 |
| feature-capacity | 160,161,40,64,32 | I,136,I |
| feature-capacity | 160,24,-1,64,32 | I,I,I |
| feature-capacity | 160,24,x,64,32 | I,I,I |

36/36 scenarios passed (108 comparisons). No formula changes. Historical tests in passes 46 and 50 cover tooling-investment, playtest-analysis and resource-balance; those were not rerun. Encounter-wave-timing, live-content-capacity and tuning-range-validation XLSX execution remains outstanding.
