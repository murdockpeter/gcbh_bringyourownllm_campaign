# Operation Baltic Horizon - Opening Watch

Fresh campaign, turn 1: **15 June 2026, 07:30 Baltic local time (UTC+3)**. NATO is playable. This fictional alternate timeline starts after 21 days of warning, predeployment and dispersal. Limited reciprocal air and maritime attacks began overnight. The campaign covers Latvia, Estonia and the eastern Baltic; no general ground invasion has begun.

## Scale and force allocation

The full campaign allocation contains **104 individually tracked assets**, with **88 in the opening scenario**. Each aircraft and hull is one asset; each shore platform is an abstract game node, not an entire real regiment or battery.

| Component | NATO opening | Russian opening | NATO reserve | Russian reserve |
|---|---:|---:|---:|---:|
| Surface combatants | 4 | 6 | 0 | 0 |
| Sustainment vessels | 2 | 0 | 0 | 0 |
| Fighters | 20 | 12 | 4 | 4 |
| SEAD aircraft | 4 | 0 | 2 | 0 |
| Precision / land-strike aircraft | 4 | 6 | 2 | 2 |
| Maritime-strike aircraft | 0 | 6 | 0 | 2 |
| Maritime patrol aircraft | 2 | 0 | 0 | 0 |
| AEW aircraft | 1 | 0 | 0 | 0 |
| Tankers | 1 | 0 | 0 | 0 |
| Recovery airfield nodes | 2 | 2 | 0 | 0 |
| SAM nodes | 4 | 2 | 0 | 0 |
| Point-defense nodes | 0 | 2 | 0 | 0 |
| Shore radar nodes | 4 | 2 | 0 | 0 |
| Coastal missile elements | 0 | 2 | 0 | 0 |
| **Total** | **48** | **40** | **8** | **8** |

See the [complete named order of battle](baltic_horizon_orbat.md) and [spreadsheet-compatible status tracker](../campaign/baltic_horizon_orbat.csv). NATO IDs run N-001 through N-056; Russian IDs run R-001 through R-048. These identifiers persist through damage, repair and loss.

This is a reinforced regional air-maritime campaign rather than a complete national military inventory. Several weeks of warning explain the larger allied fighter force and two escort groups; the Russian contingent concentrates a limited sea-denial package. It is a scenario design allocation, not a claim about actual June 2026 serviceability or deployment. Aircraft use the existing database's legacy Typhoon, Tornado ECR, F-16C/D, Su-27 and Su-24M representations. Russian corvettes use Pr 20380 and frigates Pr 11540; NATO escorts use Sachsen and Brandenburg. No unlisted modern variant is implied.

Frigates and maritime patrol aircraft fit the regional mission types described in [NATO's Baltic Sentry announcement](https://www.nato.int/en/news-and-events/articles/news/2025/01/14/nato-launches-baltic-sentry-to-increase-critical-infrastructure-security). The [Estonian Defence Forces' Amari history](https://mil.ee/en/air-force/the-amari-air-base/) provides background for allied fighter basing. These sources support the setting, not the fictional quantities or conflict premise.

## Dispersed opening positions

Two NATO escort groups stage off the Estonian islands, well north of the Russian surface groups in the southern eastern Baltic. The closest opposing hulls begin approximately **108 nm apart**. Friendly hulls start at least **11 nm apart**; aircraft start at least **7.7 nm apart**. Shore nodes start at least **2.8 nm apart**. Each hull has its own short offshore patrol loop, preserving formation separation along its initial track.

Maritime and northern NATO fighter detachments occupy separate operating areas. Strike aircraft hold over Latvia; Russian fighter and raid elements begin farther south. Starts and routes are explicit and deterministic, with no positional jitter. Aircraft flight paths can subsequently converge, and missile ranges may exceed starting separation: these distances provide staging room, not a guaranteed period without contact. Air tracks are operating areas, not scripted coordinated raid timing.

The two NATO replenishment ships represent sustainment shipping on separate covered tracks. Their mission goal is survival, not arrival at a port. Actual harbor entry and connecting coastal passages are outside this opener. Shore weapons and Russian recovery nodes occupy fictional land-validated locations; the nodes are not real deployed-site coordinates.

## Opening objectives and control

NATO must meet all three conditions:

1. Preserve **NATO Sustainment 1, NATO Sustainment 2, Amari Air Base and Lielvarde Air Base**.
2. Destroy at least **6 of the 12 active Fencer maritime/land-strike aircraft**.
3. Destroy at least **2 of the 4 active Russian corvettes**.

Russia wins by destroying any one of the four protected assets. The four-hour duration is a planning window, not an enforced timeout. Both alliances start hostile; no scripted political escalation is required. Conventional weapons only are intended; no nuclear escalation is part of this campaign.

CAP and opposing combat forces use normal game AI attack tasks. NATO SEAD, precision-strike and MPA aircraft remain under player attack direction. Replace their looping Nav task as necessary when ordering a strike. AEW and tanker tracks do not schedule automatic refueling rendezvous. Guided-weapon designation and recovery capacity require an in-game check. Russian land-strike and maritime loadouts are database-compatible game representations, not verified unit-specific certification claims.

Each coastal missile element begins with **two ready P-800 Oniks rounds**, four across the two elements; no reload magazine is supplied by that override. Other exact launcher contents are recorded in the generation manifest. Avoid treating an abstract ammunition percentage as a count of missiles.

## Persistent campaign tracking

The authoritative starting state is [campaign_state_baltic_horizon.json](../campaign/campaign_state_baltic_horizon.json); the CSV is a human-editable starting snapshot, not an automatic synchronizer. Initial active readiness is 90%, fatigue 10%, fuel 95%, ammunition 100% and structural integrity 100%. Reserves start at 85% readiness and 5% fatigue. Theater resource points are abstract bookkeeping pools, not physical tons or an estimate of real stocks.

All sixteen reserve aircraft are explicitly excluded from the opening mission. Their earliest release is **13:30 local**, six hours after the opening start, subject to transfer, serviceability, basing acceptance and campaign adjudication. No automatic reinforcement spawns, hosted aircraft or alternate-loadout magazines are scripted. A reserve release time is not a launch order.

After each mission:

1. Record result, elapsed time, surviving positions, losses, fuel, ammunition expenditure and damage against persistent IDs. Record exact remaining launcher stores where possible.
2. Update the JSON state and CSV together; mark destroyed assets destroyed and mission-incapable. Retain their IDs and records permanently. Keep unresolved enemy status explicitly unconfirmed until adjudicated.
3. Apply repair windows, sortie limits and resource debits; write a scenario-history entry. Do not regenerate the same opening seed as a substitute for advancing time.
4. Author the next mission seed using surviving units and deliberately released reserves. Adjust force requirements and objectives so unavailable units are not still mandatory. Preserve names to maintain continuity.

The initial roster includes a complete referee view of both sides. It does not guarantee player detection or represent a separate fog-of-war intelligence ledger. Automated battle-result import and CSV-to-state reconciliation are not implemented.

Useful next missions include escort withdrawal after damage, defensive counter-air, coastal suppression, interception of withdrawing corvettes, replenishment, and reconnaissance. Preserve forces across missions instead of requiring every enemy to be destroyed in the opener. Submarines, mines and ground maneuver require additional mechanics and terrain/depth review before introduction.

## Generate and play

```powershell
npm run generate:baltic-horizon
npm run audit:generated -- scenarios/operation_baltic_horizon.py
```

Inputs and outputs are independent of Baltic Shield and the Hormuz campaigns. The generated Python is [operation_baltic_horizon.py](../scenarios/operation_baltic_horizon.py), with a deterministic [manifest](../scenarios/operation_baltic_horizon.manifest.json). The generator supports the installed schema-5 database; required generation columns were inspected and live database integration checks were run.

The playable copy belongs in `%USERPROFILE%\AppData\LocalLow\Wardstone Games\GCB Horizon\UserScenarios\My_Scenarios\operation_baltic_horizon.py`. Reopen scenario selection and select **Operation Baltic Horizon - Opening Watch**. Regeneration updates the workspace copy; copy it again to update the game's version.

Automated generation checks cover database resolution, conventional custom aircraft loadouts, force counts, objectives, unique surface waypoints, water masks and coastline placement. A manual simulator load remains necessary to confirm runtime compatibility, AI behavior, recovery and objective completion. Safe-water masks are not bathymetry charts; the inherited SVP is a design assumption. The balance score is a heuristic, not a playtest result.
