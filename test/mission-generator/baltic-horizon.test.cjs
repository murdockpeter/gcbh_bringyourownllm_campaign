'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const state = require('../../campaign/campaign_state_baltic_horizon.json');
const seed = require('../../campaign/scenario_seed_baltic_horizon.json');

function distanceNm(a, b) {
  const rad = (n) => n * Math.PI / 180;
  const x = Math.sin(rad(b.lat - a.lat) / 2) ** 2
    + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 3440.065 * 2 * Math.asin(Math.sqrt(x));
}

test('Baltic Horizon tracks all 104 assets and excludes all sixteen reserves from the opener', () => {
  const ids = new Set();
  for (const [side, total, activeCount] of [['blue', 56, 48], ['red', 48, 40]]) {
    const units = state.sides[side].units;
    assert.equal(units.length, total);
    const active = units.filter((u) => u.participation === 'opening_mission');
    const reserves = units.filter((u) => u.participation === 'off_map_reserve');
    assert.equal(active.length, activeCount);
    assert.equal(reserves.length, 8);
    assert.deepEqual(seed.force_policy[side].require, active.map((u) => u.unit_name));
    assert.deepEqual(seed.force_policy[side].exclude, reserves.map((u) => u.unit_name));
    for (const unit of units) {
      assert.ok(!ids.has(unit.unit_id));
      ids.add(unit.unit_id);
      assert.equal(unit.status, 'operational');
      if (unit.participation === 'opening_mission') {
        const pos = seed.placement.unit_positions[side][unit.unit_name];
        assert.ok(pos, unit.unit_name);
        assert.ok(unit.current_location.startsWith(`${pos.lat.toFixed(6)} N, ${pos.lon.toFixed(6)} E;`));
      } else {
        assert.equal(seed.unit_directives[side][unit.unit_name].presence, 'reserve');
        assert.ok(!seed.placement.unit_positions[side][unit.unit_name]);
        assert.ok(Date.parse(unit.earliest_release_local) >= Date.parse(seed.date_time) + 6 * 3600000);
      }
    }
  }
});

test('Baltic Horizon starts disperse ships, aircraft and shore nodes, with a 100 nm opposing surface gap', () => {
  for (const side of ['blue', 'red']) {
    const positions = seed.placement.unit_positions[side];
    for (const [domain, minimum] of [['ship', 10], ['air', 7.5], ['ground', 2.8]]) {
      const units = state.sides[side].units.filter((u) => u.domain === domain && u.participation === 'opening_mission');
      for (let i = 0; i < units.length; i++) {
        for (const other of units.slice(i + 1)) {
          assert.ok(distanceNm(positions[units[i].unit_name], positions[other.unit_name]) >= minimum,
            `${units[i].unit_name} / ${other.unit_name} must be at least ${minimum} nm apart`);
        }
      }
    }
  }
  for (const blue of state.sides.blue.units.filter((u) => u.domain === 'ship')) {
    for (const red of state.sides.red.units.filter((u) => u.domain === 'ship')) {
      assert.ok(distanceNm(seed.placement.unit_positions.blue[blue.unit_name], seed.placement.unit_positions.red[red.unit_name]) >= 100);
    }
  }
});
