# GCB Horizon Bring-Your-Own-LLM Campaign

Scenario-development workspace and supporting desktop tools for dynamic Global Conflict Blue: Horizon campaigns in the Strait of Hormuz and a prepared Baltic operational area near Latvia and Estonia.

## Contents

- `scenarios/` — playable Python scenario drafts using the current latitude/longitude coordinate convention.
- `mission-map/` — Electron map, coastline validator, scenario repair workflow, and automated tests.
- `campaign/` — campaign state and design notes.
- `theaters/` — conservative navigable-water masks.
- `docs/` — database, scenario-interface, and route-validation references.
- `tools/` — scenario validation and coordinate-modernization utilities.

## Test and run

```powershell
cd mission-map
npm install
npm test
npm run audit:scenarios
npm start
```

Google Maps credentials are configured at runtime and stored outside the repository using Electron's operating-system-backed encryption. Do not commit API keys or a local GCB Horizon database.

## Generate a campaign mission

The fresh larger Baltic campaign is **Operation Baltic Horizon - Opening Watch**, with 104 tracked assets (56 NATO / 48 Russian), 88 opening participants, 16 off-map reserves and dispersed starting positions. See the [briefing](docs/operation_baltic_horizon_briefing.md), [full order of battle](docs/baltic_horizon_orbat.md) and [CSV tracker](campaign/baltic_horizon_orbat.csv). Run `npm run generate:baltic-horizon` to regenerate its opening mission.

The Baltic geography, database catalog and technical fixture are documented in [docs/baltic_operational_area.md](docs/baltic_operational_area.md). Run `npm run generate:baltic-setup` to regenerate its fixture.

The first fictional Baltic combat mission, **Operation Baltic Shield - First Contact**, fields 20 NATO and 16 Russian units across air, maritime and shore-defense roles. See [the briefing and ORBAT](docs/operation_baltic_shield_briefing.md). Run `npm run generate:baltic-shield` to regenerate the mission.

Mission Generator v2 turns persistent campaign state and a structured scenario seed into a validated GCB Horizon Python scenario plus a deterministic JSON manifest.

```powershell
npm install
npm run generate -- --state campaign/campaign_state_mvp.json --seed campaign/next_scenario_seed_mvp.json --rng-seed 20260822 --output scenarios/generated_mission_v2.py --manifest scenarios/generated_mission_v2.manifest.json
npm run audit:generated -- scenarios/generated_mission_v2.py
npm test
```

After a GCB Horizon update, capture a read-only observation of the installed build and database:

```powershell
npm run observe:game
```

Generate and audit the four-times-scale Turn 7 operation:

```powershell
npm run generate:island-lance
npm run audit:generated -- scenarios/operation_island_lance.py
```

Node.js 24 or newer and the local GCB Horizon database are required. See `docs/mission_generator.md` for the input contract, state mappings, validation behavior, and troubleshooting.
