// R3: force every empty lot of Real towns (all map sizes x 6 seeds) to be built (LES.growTown) with every kind of filler
// and check the new buildings: inside the map, no overlaps, door/road valid, reachable from the station along axis-aligned
// streets; then save/load a grown world and grow it again (the town.add closure must be restored).
(async () => {
  const out = [], probs = {}, add = (k, d) => { (probs[k] = probs[k] || []).push(d); };
  const CODES = ['K', 'F', 'T', 'C', 'B', 'S', 'X'];
  const check = (t, tag, fromId) => {
    const occ = new Int32Array(t.W * t.H).fill(-1);
    for (const b of t.buildings) {
      if (b.decor || b.kind === 'rail') continue;
      for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
        if (x < 0 || y < 0 || x >= t.W || y >= t.H) { add('outOfMap', `${tag} ${b.kind}#${b.id}`); y = 1e9; break; }
        if (occ[y * t.W + x] >= 0) { add('overlap', `${tag} ${b.kind}#${b.id} x #${occ[y * t.W + x]}`); y = 1e9; break; }
        occ[y * t.W + x] = b.id;
      }
    }
    const st = t.buildings[t.byKind.station];
    for (const b of t.buildings.slice(fromId)) {
      if (b.decor) continue;
      if (!b.door || !Number.isFinite(b.door.x) || !Number.isFinite(b.roadY) || b.seg === undefined || !t.real.segs[b.seg]) add('badDoorOrSeg', `${tag} ${b.kind}#${b.id} seg ${b.seg}`);
      const path = LES.townPath(t, st, b);
      if (path.length <= 2) add('unreachable', `${tag} ${b.kind}#${b.id}`);
      else for (let i = 1; i < path.length; i++) if (path[i].x !== path[i - 1].x && path[i].y !== path[i - 1].y) { add('diagonal', `${tag} ${b.kind}#${b.id}`); break; }
    }
  };
  let grown = 0, towns = 0;
  for (const size of LES.MAP_ORDER) for (const seed of ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']) {
    const t = LES.buildTown(size, seed, 'real'), tag = `${size}/${seed}`; towns++;
    let i = 0;
    while (t.lots.some(id => !t.buildings[id].built) && i < 40) {
      const n0 = t.buildings.length;
      let blk; try { blk = LES.growTown(t, CODES[i % CODES.length], i % 7 === 6 ? 'Menara Test' : undefined); } catch (e) { add('growThrew', `${tag} code ${CODES[i % CODES.length]}: ${e.message}`); break; }
      if (!blk) break; grown++;
      check(t, `${tag} grow#${i}(${CODES[i % CODES.length]})`, n0); i++;
    }
    if (!t.lots.length) add('noLots', tag);
  }
  out.push(`built ${towns} real towns, grew ${grown} lots`);
  // save/load a grown world, grow again
  const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: 'grow-save', founders: 150, layout: 'real' }));
  for (let d = 0; d < 30; d++) w.step();
  const n0 = w.town.buildings.length; LES.growTown(w.town, 'K'); LES.growTown(w.town, 'S'); w.townVersion++;
  for (let d = 0; d < 60; d++) w.step();
  const w2 = LES.Save.fromJSON(LES.Save.toJSON(w));
  out.push(`grown world: buildings ${n0} -> ${w.town.buildings.length}; loaded copy ${w2.town.buildings.length}; hash same ${w.hash() === w2.hash()}`);
  const n1 = w2.town.buildings.length; let g2 = null, err = null;
  try { g2 = LES.growTown(w2.town, 'T'); } catch (e) { err = e.message; }
  out.push(`growTown on the loaded copy: ${err ? 'THREW ' + err : g2 ? 'ok, +' + (w2.town.buildings.length - n1) + ' buildings' : 'no lot left'}`);
  if (g2) { check(w2.town, 'loaded', n1); }
  for (let d = 0; d < 60; d++) { w2.step(); }
  out.push(`loaded copy stepped 60 more days, invariants ${w2.checkInvariants().length}`);
  for (const k of Object.keys(probs)) out.push(`PROBLEM ${k} x${probs[k].length}: ${probs[k].slice(0, 4).join(' | ')}`);
  if (!Object.keys(probs).length) out.push('no problems found');
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
