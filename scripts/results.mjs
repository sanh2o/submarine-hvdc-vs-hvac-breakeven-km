import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hvacCostM, hvdcCostM, breakevenKm } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const d = data.defaults, bk = breakevenKm(d.conv_m, d.ac_end_m, d.ac_m_km, d.dc_m_km);
const rows = data.dists.map(km=>({ km, ac: hvacCostM(km,d.ac_end_m,d.ac_m_km), dc: hvdcCostM(km,d.conv_m,d.dc_m_km) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['km,hvac_m,hvdc_m,cheaper', ...rows.map(r=>`${r.km},${r.ac.toFixed(1)},${r.dc.toFixed(1)},${r.dc<r.ac?'HVDC':'HVAC'}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Subsea HVDC vs. HVAC Breakeven', '',
  `Using typical 1 GW subsea link costs, **HVDC breaks even at ${bk.toFixed(1)} km**. Short 20 km crossings stay cheaper on AC ($${rows[0].ac.toFixed(0)}M vs. $${rows[0].dc.toFixed(0)}M), while **140 km links flip decisively to HVDC** ($${rows[5].dc.toFixed(0)}M vs. $${rows[5].ac.toFixed(0)}M).`, '',
  '## What This Calculation Cannot Say',
  '- Overhead land lines have far lower capacitance, pushing onshore HVDC breakeven out to ~500–800 km.',
  '- Connecting two unsynchronized grids (e.g., Japan 50/60 Hz) forces HVDC regardless of distance.', ''
].join('\n'));
console.log('Wrote subsea HVDC results');
