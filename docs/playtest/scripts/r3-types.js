// R3: Real layout x every town type x every map size x 3 seeds: kinds present, no overlap, every building reachable by axis-aligned streets, bus lines.
(async () => {
  const out = [], probs = {}, add = (k, d) => { (probs[k] = probs[k] || []).push(d); };
  const need = ['kampung', 'flat', 'terrace', 'condo', 'bungalow', 'office', 'bank', 'mall', 'shoplot', 'mamak', 'hawker', 'university', 'library', 'hall', 'hospital', 'school', 'park', 'factory', 'warehouse', 'station', 'cinema', 'golf'];
  const types = Object.keys(LES.TOWN_TYPES || { mixed: 1 });
  let n = 0;
  for (const type of types) for (const size of LES.MAP_ORDER) for (const seed of ['t1', 't2', 't3']) {
    const t = LES.buildTown(size, seed, 'real', type), tag = `${type}/${size}/${seed}`; n++;
    const miss = need.filter(k => !t.kinds[k] || !t.kinds[k].length); if (miss.length) add('missingKinds', `${tag}: ${miss.join(',')}`);
    const occ = new Int32Array(t.W * t.H).fill(-1); let bad = false;
    for (const b of t.buildings) { if (b.decor || b.kind === 'rail') continue; for (let y = b.y; y < b.y + b.h && !bad; y++) for (let x = b.x; x < b.x + b.w; x++) { if (x < 0 || y < 0 || x >= t.W || y >= t.H || occ[y * t.W + x] >= 0) { add('overlapOrOut', `${tag} ${b.kind}#${b.id}`); bad = true; break; } occ[y * t.W + x] = b.id; } bad = false; }
    const st = t.buildings[t.byKind.station];
    for (const b of t.buildings) { if (b.id === st.id) continue; const p = LES.townPath(t, st, b); if (p.length <= 2) add('unreachable', `${tag} ${b.kind}#${b.id}`); else for (let i = 1; i < p.length; i++) if (p[i].x !== p[i - 1].x && p[i].y !== p[i - 1].y) { add('diagonal', `${tag} ${b.kind}#${b.id}`); break; } }
    if (!t.busLines || t.busLines.length < 1 || t.busLines.some(l => !(l.len > 0) || l.stops.length < 2)) add('busLines', tag);
    if (!t.lots.length) add('noLots', tag);
  }
  out.push(`types ${types.join(',')}; built ${n} real towns`);
  for (const k of Object.keys(probs)) out.push(`PROBLEM ${k} x${probs[k].length}: ${probs[k].slice(0, 5).join(' | ')}`);
  if (!Object.keys(probs).length) out.push('no problems found');
  return out.join('\n');
})()
