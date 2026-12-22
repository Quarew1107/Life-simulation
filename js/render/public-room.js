// Inside public buildings (art upgrade Phase 5): schools, colleges and libraries; offices, banks and the stock
// exchange; shops, food courts and cafes; hospitals, clinics and the welfare office (5A); factories, workshops,
// warehouses and the bus depot; the police station, court, jail, prison and rehab centre; mosques, temples,
// churches, the community hall and the memorial; cinemas, bowling, karaoke, pubs and bars, gyms, spas and
// lounges (5B). One room of the building is shown, 14 x 9 tiles, one of three plans fixed per building. Only real
// people are in it: those whose position is inside this building now. Someone whose activity slot is WORK here is
// staff (at the counter, desk, machine or board, in uniform); everyone else is a visitor (pupils, customers,
// patients, worshippers, inmates, players). Drawing only: the world is read, never changed, no world dice used.
(function (LES) {
  'use strict';
  const R = LES.Room, A = () => LES.ArtPack, TS = 16;
  const hash = (...a) => R._hash(...a), top = r => R._top(r);

  R.PUBLIC_PLANS = {
    class: ['###W###V###W##', '.....AA.......', '..............', '.a.a.a.a.a.a..', '..............', '.a.a.a.a.a.a..', '..............', 'LL.........g..', '------E-------'],
    lab: ['##W####V###W##', '......P.......', '..............', '.BB..BB..BB...', '..............', '.BB..BB..BB...', '..............', 'LL..........g.', '------E-------'],
    lecture: ['###W##V###W###', '.....P........', '..............', '.a.a.a.a.a.a.a', '..............', '.a.a.a.a.a.a.a', '..............', '.a.a.a.a.a.a.a', '-------E------'],
    library: ['##W#######W###', 'SS.SS.SS.SS...', '..............', '.GG...GG...GG.', '..............', '.GG...GG......', '..............', '..........KKK.', '----E---------'],
    open: ['##W####W####W#', 'f.OO.OO.OO.OO.', '..............', '.OO.OO..GGG...', '..............', '.OO.OO........', 'p...........w.', '......KKK.....', '--------E-----'],
    bank: ['##W###W####W##', '..BBB...BBB...', '..............', '..............', '.hhh....hhh...', '..............', 't.t.........p.', '..............', '------E-------'],
    trade: ['###W##V#####W#', '.OO.OO.OO.OO..', '..............', '.OO.OO.OO.OO..', '..............', 'r.r.....GGG...', '..............', 'p.hhh......w..', '------E-------'],
    shop: ['##W######W####', 'SS.ss.SS.ss.F.', '..............', '.RR..RR..SS...', '..............', '.ss..SS..RR...', '..............', 'b....KK..KK...', '----E---------'],
    food: ['###W##V###W###', 'QQ.QQ.QQ.YY...', '..............', '.GG..GG..GG...', '..............', '.GG..GG..GG...', '..............', '.GG..GG.......', '-----E--------'],
    cafe: ['##W###V###W###', 'YY..CC........', '..............', '.TT..TT..TT...', '..............', '.TT..TT..TT...', '..............', '..........KK..', '------E-------'],
    ward: ['##W####W####W#', '.H.cc.H.cc.H..', '.H....H....H..', '..............', '.H.cc.H.cc.H..', '.H....H....H..', '..............', 'm.i.........w.', '------E-------'],
    clinic: ['##W###V####W##', '..KKK....OO...', '..............', '.hhh..hhh..uu.', '..............', '.hhh..hhh.....', '..............', 'w.........m...', '----E---------'],
    welfare: ['##W##V#####W##', '.JJJ...JJJ....', '..............', '..............', '.hhh..hhh..YY.', '..............', '.hhh..........', '..............', '-----E--------'],
    factory: ['##W#####W####W', 'RR..RR..RR....', '..............', '.ZZZ...ZZZ....', '..............', '.UU..UU..UU...', '..............', 'x..x.....FF.t.', '------E-------'],
    workshop: ['##W####N###W##', '..............', '.LLL....LLL...', '.LLL....LLL...', '..............', '.nn..nn....o..', '..............', 'o.c........t..', '------E-------'],
    warehouse: ['##W######W####', 'RR.RR.RR.RR...', '..............', 'RR.RR.RR.RR...', '..............', '.xx.x....FF...', '..............', 'x.x.x......t..', '------E-------'],
    depot: ['##W######W####', '..............', '.BBB....BBB...', '.BBB....BBB...', '..............', '.nn..o.o..c...', '..............', 'RR.........t..', '------E-------'],
    police: ['##W###N####W##', '..KKK.........', '..............', '.OO.OO........', '..............', '.....CC..CC...', '..............', 'g..........LL.', '------E-------'],
    court: ['##W########W##', '....JJJ..w....', '..............', '.PPP..PPP.....', '..............', '.PPP..PPP.....', '..............', '...........LL.', '------E-------'],
    cells: ['##W#######W###', 'CC.CC.CC.CC...', '..............', '.b.b..TT..b.b.', '.b.b......b.b.', '..............', '..TT...TT.....', 'g...........LL', '------E-------'],
    rehab: ['##W###N####W##', '..............', '.QQ....QQ.....', '.QQ....QQ.....', '.....YY.......', '..............', 'b.b.b.........', 'b.b.b......LL.', '------E-------'],
    mosque: ['#####W#M#W####', '.......r......', '..............', '.p.p.p.p.p.p..', '..............', '.p.p.p.p.p.p..', '..............', '.p.p.p.p.p.p..', '------E-------'],
    temple_cn: ['##W###l####W##', '....AAA.......', '..............', '..............', '..c.......c...', '..............', '..............', '..............', '------E-------'],
    temple_hindu: ['##W########W##', '.....SS.......', '.....SS.......', '..............', '..c.......c...', '..............', '..............', '..............', '------E-------'],
    church: ['##W###c####W##', '.....AA.......', '..............', '.PPP...PPP....', '..............', '.PPP...PPP....', '..............', 'c..........c..', '------E-------'],
    hall: ['##W########W##', '....sss.......', '....sss.......', '..............', '.TTT...TTT....', '..............', '.TTT...TTT....', '..............', '------E-------'],
    memorial: ['##W###c####W##', '....kk........', '....kk........', '..............', '.PPP...PPP....', '..............', '.PPP...PPP....', 'c..........c..', '------E-------'],
    cinema: ['##W###V####W##', '..............', '..............', '.SSS.SSS.SSS..', '..............', '.SSS.SSS.SSS..', '..............', '.SSS.SSS......', '------E-------'],
    bowling: ['##W########W##', '.L.L.L.L.L.L..', '.L.L.L.L.L.L..', '.L.L.L.L.L.L..', '..............', 'bb....bb......', '..............', '.hhh....hhh...', '------E-------'],
    karaoke: ['##W########W##', '.KKK....KKK...', '.KKK....KKK...', '..............', '..m.......m...', '..............', '.BBB...TT..TT.', '..............', '------E-------'],
    pub: ['##W###o####W##', '....BBB.......', '..............', '.TT..TT..TT...', '..............', '.TT..TT..TT...', '..............', '..............', '------E-------'],
    // Phase 8 (Nov 2026): the stadium (seats and a team bench, a running track round a football pitch) and the futsal court.
    stadium: ['##F####Q####F#', 'aaa.aaa.BB.aaa', '..............', '..............', '..............', '..............', '..............', '.k..........o.', '------E-------'],
    futsal: ['##N##N#Q#N##N#', '.eee.r..q.eee.', '..............', '..............', '..............', '..............', '..............', '..............', '------E-------'],
    // Phase 9 (Nov 2026): the sports complex: the arena (a basketball court, or badminton and ping pong), the pool, the tennis court.
    arena: ['##W###Q####W##', 'aaa.aaa..aaa..', '..............', '..............', '..............', '..............', '..............', '.BB..r..t...q.', '------E-------'],
    badminton: ['##W###Q####W##', 'aaa.aaa..aaa..', '..............', '..............', '..............', '..............', '..............', '.TT..TT..t..q.', '------E-------'],
    pool: ['##W###Z####W##', 'sss.sss..sss..', '..............', '..............', '..............', '..............', '..............', '.l.y...bb..k..', '------E-------'],
    tennis: ['##W##########W', 'ee..eee..ee...', '..............', '..............', '..............', '..............', '..............', '.u....m....ee.', '------E-------'],
    gym: ['##W########W##', '.RR.RR.RR.RR..', '..............', '.WW..WW..WW...', '..............', '.dd.....dd....', '..............', '..............', '------E-------'],
    spa: ['##W########W##', '..............', '.MM...MM...MM.', '..............', '..............', '.MM...MM......', '..............', '..........KKK.', '------E-------'],
    // Phase 11 (Dec 2026): the arts centre (the stage hall; the gallery and art studio) and the gaming cafe.
    stage: ['####Z####Z####', '(k.DD....GG.k)', '(k.DD.n..GG.k)', '(....m..m....)', '..............', '.SSS.SSS.SSS..', '..............', '.SSS.SSS..TT..', '------E-------'],
    gallery: ['##x##y#X##z###', '.s....rr....s.', '.s..........s.', '...BB....BB...', '..............', '..e...e...e...', '..e...e...e.o.', '.TT......DD...', '-------E------'],
    gaming: ['##j###V###j###', 'h............t', '.GG.GG..GG.GG.', '..............', '.gg.gg..gg.gg.', '..............', '.VV.......CC..', '.VV...........', '------E-------'],
  };
  const mirror = rows => rows.map(r => [...r].reverse().join(''));
  // Which plans each kind of building uses (three, fixed per building); ':m' = mirrored, ':black' = blackboard.
  const KIND_PLANS = {
    school: ['class', 'class:black', 'lab'], privschool: ['class', 'lab', 'class:black'], kolej: ['lecture', 'lab', 'library'], university: ['lecture', 'lab', 'library'],
    library: ['library', 'library:m', 'library'],
    office: ['open', 'open:m', 'trade'], hq: ['open', 'open:m', 'trade'], townhall: ['open', 'open:m', 'open'], researchcentre: ['lab', 'open', 'lab:m'],
    bank: ['bank', 'bank:m', 'bank'], bursa: ['trade', 'trade:m', 'open'], techhub: ['trade', 'open', 'trade:m'],
    shoplot: ['shop', 'shop:m', 'shop'], mall: ['shop', 'shop:m', 'food'], hawker: ['food', 'food:m', 'food'], mamak: ['cafe', 'cafe:m', 'cafe'], finedine: ['cafe', 'cafe:m', 'cafe'],
    hospital: ['ward', 'clinic', 'ward:m'], privhosp: ['ward', 'clinic', 'clinic:m'], welfare: ['welfare', 'welfare:m', 'clinic'],
    factory: ['factory', 'factory:m', 'warehouse'], workshop: ['workshop', 'workshop:m', 'workshop'], warehouse: ['warehouse', 'warehouse:m', 'factory'], depot: ['depot', 'depot:m', 'workshop'],
    police: ['police', 'police:m', 'police'], court: ['court', 'court:m', 'court'], jail: ['cells', 'cells:m', 'police'], prison: ['cells', 'cells:m', 'cells'], rehab: ['rehab', 'rehab:m', 'rehab'],
    masjid: ['mosque', 'mosque:m', 'mosque'], tokong: ['temple_cn', 'temple_cn:m', 'temple_cn'], kuil: ['temple_hindu', 'temple_hindu:m', 'temple_hindu'], gereja: ['church', 'church:m', 'church'],
    hall: ['hall', 'hall:m', 'hall'], memorial: ['memorial', 'memorial:m', 'memorial'],
    cinema: ['cinema', 'cinema:m', 'cinema'], bowling: ['bowling', 'bowling:m', 'bowling'], karaoke: ['karaoke', 'karaoke:m', 'karaoke'], lounge: ['pub', 'pub:m', 'pub'],
    gym: ['stadium', 'gym', 'stadium:m'], futsal: ['futsal', 'futsal', 'futsal:m'], arena: ['arena', 'badminton', 'arena:m'], aquatic: ['pool', 'pool:m', 'pool'], tennis: ['tennis', 'tennis:m', 'tennis'], spa: ['spa', 'spa:m', 'spa'], // (the Stadium & Gym: mostly the stadium)
    artscentre: ['stage', 'gallery', 'gallery:m'], gamingcafe: ['gaming', 'gaming:m', 'gaming'], // (Phase 11: only with its art, ARTS below)
  };
  const GROUP = {
    class: 'learn', lab: 'learn', lecture: 'learn', library: 'learn', open: 'office', bank: 'office', trade: 'office', shop: 'shop', food: 'food', cafe: 'food', ward: 'health', clinic: 'health', welfare: 'health',
    factory: 'industry', workshop: 'industry', warehouse: 'industry', depot: 'industry', police: 'justice', court: 'justice', cells: 'justice', rehab: 'justice',
    mosque: 'worship', temple_cn: 'worship', temple_hindu: 'worship', church: 'worship', hall: 'worship', memorial: 'worship',
    cinema: 'leisure', bowling: 'leisure', karaoke: 'leisure', pub: 'leisure', gym: 'leisure', spa: 'leisure', stadium: 'leisure', futsal: 'leisure', arena: 'leisure', badminton: 'leisure', pool: 'leisure', tennis: 'leisure',
    stage: 'arts', gallery: 'arts', gaming: 'arts',
  };
  // Floors and walls by plan (or by group).
  const LOOK = {
    learn: ['pub.floor.class', 'pub.wall.cream'], library: ['pub.floor.wood', 'pub.wall.cream'], office: ['pub.floor.office', 'pub.wall.grey'], shop: ['pub.floor.shop', 'pub.wall.shop'],
    food: ['pub.floor.terrazzo', 'pub.wall.cream'], cafe: ['pub.floor.wood', 'pub.wall.cream'], health: ['pub.floor.hospital', 'pub.wall.green'],
    industry: ['pub.floor.factory', 'pub.wall.metal'], workshop: ['pub.floor.workshop', 'pub.wall.metal'], depot: ['pub.floor.workshop', 'pub.wall.concrete'],
    justice: ['pub.floor.cell', 'pub.wall.concrete'], police: ['pub.floor.office', 'pub.wall.grey'], court: ['pub.floor.court', 'pub.wall.woodpanel'], rehab: ['pub.floor.class', 'pub.wall.cream'],
    mosque: ['pub.floor.prayer', 'pub.wall.cream'], temple_cn: ['pub.floor.temple', 'pub.wall.red'], temple_hindu: ['pub.floor.temple', 'pub.wall.cream'], church: ['pub.floor.wood', 'pub.wall.cream'],
    hall: ['pub.floor.wood', 'pub.wall.cream'], memorial: ['pub.floor.temple', 'pub.wall.cream'],
    cinema: ['pub.floor.cinema', 'pub.wall.woodpanel'], bowling: ['pub.floor.wood', 'pub.wall.woodpanel'], karaoke: ['pub.floor.cinema', 'pub.wall.woodpanel'], pub: ['pub.floor.wood', 'pub.wall.woodpanel'],
    gym: ['pub.floor.gym', 'pub.wall.grey'], spa: ['pub.floor.wood', 'pub.wall.cream'], stadium: ['pub.floor.stand', 'pub.wall.concrete'], futsal: ['pub.floor.courtside', 'pub.netwall'],
    arena: ['pub.floor.arenaside', 'pub.wall.grey'], badminton: ['pub.floor.arenaside', 'pub.wall.grey'], pool: ['pub.floor.deck', 'pub.wall.cream'], tennis: ['pub.floor.hardgreen', 'pub.netwall'],
    stage: ['pub.floor.cinema', 'pub.wall.woodpanel'], gallery: ['pub.floor.gallery', 'pub.wall.cream'], gaming: ['pub.floor.carpetdark', 'pub.wall.grey'],
  };
  // What each letter of a plan is: [sprite, role, pose]. Roles: teach (staff by the board or altar), counter (staff
  // behind, customers in front), desk (staff seat), work (staff in front of a machine), line (staff behind a belt),
  // student (pupil's desk), bench (seat behind a bench), table (seats), wait (row of chairs), audience (seats facing
  // the screen or altar), bed, browse, cell (behind bars), bunk, circle (chairs in a ring), altar (worshippers in
  // front), pray (a prayer mat), lane, sing, run, lift, massage, decor.
  const LEGEND = {
    A: ['pub.teacher_desk', 'desk', 'write'], a: ['pub.student_desk', 'student'], B: ['pub.lab_bench', 'bench'], P: ['pub.podium', 'teach'], L: ['pub.lockers', 'decor'], g: ['pub.globe', 'decor'],
    S: ['pub.shelf.0', 'browse'], s: ['pub.shelf.1', 'browse'], G: ['pub.reading_table', 'table', 'write'], K: ['pub.reception', 'counter'],
    O: ['pub.office_desk', 'desk', 'type'], f: ['pub.filing', 'decor'], p: ['pub.office_plant', 'decor'], w: ['pub.cooler', 'decor'], r: ['pub.server', 'decor'], t: ['pub.atm', 'browse'], h: ['pub.wait_chairs', 'wait'],
    R: ['pub.clothes', 'browse'], F: ['pub.drinks', 'browse'], b: ['pub.baskets', 'decor'], Q: ['pub.stall', 'counter'], Y: ['pub.roti', 'counter'], T: ['pub.rest_table', 'table', 'eat'], C: ['pub.coffee', 'counter'],
    H: ['pub.hosp_bed', 'bed'], c: ['pub.curtain', 'decor'], i: ['pub.iv', 'decor'], m: ['pub.med_cabinet', 'decor'], u: ['pub.couch', 'decor'], J: ['pub.welfare_counter', 'counter'],
  };
  const BY_PLAN = {
    library: { K: ['pub.reception', 'counter'] }, open: { G: ['pub.meeting_table', 'table', 'write'], K: ['pub.reception', 'counter'] }, trade: { G: ['pub.meeting_table', 'table', 'write'] },
    bank: { B: ['pub.bank_counter', 'counter'] }, shop: { K: ['pub.checkout', 'counter'] }, food: { G: ['pub.court_table', 'table', 'eat'] }, cafe: { K: ['pub.checkout', 'counter'] },
    clinic: { K: ['pub.hosp_reception', 'counter'], O: ['pub.doctor_desk', 'desk', 'type'], w: ['pub.wheelchair', 'decor'] }, ward: { w: ['pub.wheelchair', 'decor'] }, welfare: { Y: ['pub.play_mat', 'decor'] },
    factory: { R: ['pub.rack', 'decor'], Z: ['pub.conveyor', 'line'], U: ['pub.machine', 'work', 'repair'], x: ['pub.crates', 'decor'], F: ['pub.forklift', 'decor'], t: ['pub.control', 'work', 'stand'] },
    workshop: { L: ['pub.car_lift', 'work', 'repair'], n: ['pub.workbench', 'work', 'repair'], o: ['pub.tyres', 'decor'], c: ['pub.cone', 'decor'], t: ['pub.control', 'decor'] },
    warehouse: { R: ['pub.rack', 'work', 'carry'], x: ['pub.crates', 'decor'], F: ['pub.forklift', 'decor'], t: ['pub.control', 'decor'] },
    depot: { B: ['pub.bus_repair', 'work', 'repair'], n: ['pub.workbench', 'work', 'repair'], o: ['pub.tyres', 'decor'], c: ['pub.cone', 'decor'], R: ['pub.rack', 'decor'], t: ['pub.control', 'decor'] },
    police: { K: ['pub.police_desk', 'counter'], C: ['pub.cell', 'cell'], g: ['pub.gate', 'decor'], L: ['pub.lockers_grey', 'decor'] },
    court: { J: ['pub.judge', 'desk', 'write'], w: ['pub.witness', 'teach'], P: ['pub.court_bench', 'audience'], L: ['pub.lockers_grey', 'decor'] },
    cells: { C: ['pub.cell', 'cell'], b: ['pub.bunk', 'bunk'], T: ['pub.steel_table', 'table', 'eat'], g: ['pub.gate', 'decor'], L: ['pub.lockers_grey', 'decor'] },
    rehab: { Q: ['pub.circle', 'circle'], Y: ['pub.counsel', 'table', 'write'], b: ['pub.bunk', 'bunk'], L: ['pub.lockers_grey', 'decor'] },
    mosque: { p: ['pub.sejadah', 'pray'], r: ['pub.rehal', 'decor'] },
    temple_cn: { A: ['pub.altar_cn', 'altar'], c: ['pub.candles', 'decor'] }, temple_hindu: { S: ['pub.shrine_hindu', 'altar'], c: ['pub.candles', 'decor'] },
    church: { A: ['pub.altar_church', 'altar'], P: ['pub.pew', 'audience'], c: ['pub.candles', 'decor'] },
    hall: { s: ['pub.stage', 'teach'], T: ['pub.hall_table', 'table', 'eat'] }, memorial: { k: ['pub.wreath', 'altar'], P: ['pub.pew', 'audience'], c: ['pub.candles', 'decor'] },
    cinema: { S: ['pub.cinema_seats', 'audience'] }, bowling: { L: ['pub.lane', 'lane'], b: ['pub.ball_rack', 'decor'] },
    karaoke: { K: ['pub.karaoke', 'sing'], m: ['pub.mic', 'decor'], B: ['pub.bar', 'counter'], T: ['pub.rest_table', 'table', 'eat'] },
    pub: { B: ['pub.bar', 'counter'], T: ['pub.rest_table', 'table', 'eat'] },
    gym: { R: ['pub.treadmill', 'run'], W: ['pub.weights', 'lift'], d: ['pub.dumbbells', 'decor'] },
    stadium: { a: ['pub.stadium_seats', 'audience'], B: ['pub.team_bench', 'decor'], k: ['pub.cones', 'decor'], o: ['pub.drinks_cooler', 'decor'] },
    arena: { a: ['pub.arena_seats', 'audience'], B: ['pub.arena_bench', 'decor'], r: ['pub.bball_rack', 'decor'], t: ['pub.racket_table', 'decor'], q: ['pub.arena_cooler', 'decor'] },
    badminton: { a: ['pub.arena_seats', 'audience'], T: ['pub.pingpong_table', 'decor'], t: ['pub.racket_table', 'decor'], q: ['pub.arena_cooler', 'decor'] },
    pool: { s: ['pub.pool_seats', 'audience'], l: ['pub.pool_ladder', 'decor'], y: ['pub.lifeguard_chair', 'decor'], b: ['pub.towel_bench', 'decor'], k: ['pub.kickboards', 'decor'] },
    tennis: { e: ['pub.tennis_bench', 'audience'], u: ['pub.umpire_chair', 'decor'], m: ['pub.ball_machine', 'decor'] },
    futsal: { e: ['pub.spectator_bench', 'audience'], r: ['pub.shoe_rack', 'decor'], q: ['pub.water_cooler', 'decor'], k: ['pub.ball_basket', 'decor'] }, spa: { M: ['pub.massage_bed', 'massage'], K: ['pub.reception', 'counter'] },
    // Phase 11: the stage hall, the gallery and studio, the gaming room (roles: drums, piano, easel, seat, gamef, gameb).
    stage: { '(': ['pub.curtain_l', 'decor'], ')': ['pub.curtain_r', 'decor'], k: ['pub.tall_speaker', 'decor'], D: ['pub.drum_kit', 'drums'], G: ['pub.grand_piano', 'piano'], n: ['pub.music_stand', 'decor'],
      m: ['pub.mic_stand', 'decor'], S: ['pub.theatre_seats', 'audience'], T: ['pub.prize_table', 'decor'] },
    gallery: { s: ['pub.sculpture', 'decor'], r: ['pub.rope_barrier', 'decor'], B: ['pub.gallery_bench', 'seat'], e: ['pub.easel', 'easel'], o: ['pub.potter_wheel', 'decor'], T: ['pub.paint_table', 'decor'], D: ['pub.drawing_desk', 'desk', 'write'] },
    gaming: { h: ['pub.headset_rack', 'decor'], t: ['pub.trophy_shelf', 'decor'], G: ['pub.gaming_desk', 'gamef'], g: ['pub.gaming_desk_back', 'gameb'], V: ['pub.console_sofa', 'decor'], C: ['pub.snack_counter', 'counter'] },
  };
  // Country pieces: the mamak is a cafe, a diner or a noodle shop; the karaoke place a pub (UK) or a bar (US).
  const COUNTRY = {
    cafe: { my: { Y: ['my.tehtarik', 'counter'], T: ['my.mamak_table', 'table', 'eat'] }, us: { Y: ['us.diner_counter', 'counter'], T: ['us.booth', 'table', 'eat'] }, cn: { Y: ['cn.noodle_counter', 'counter'], T: ['cn.round_table', 'table', 'eat'] } },
    pub: { uk: { B: ['uk.pub_bar', 'counter'], T: ['uk.pub_table', 'table', 'eat'] }, us: { T: ['us.booth', 'table', 'eat'] } },
  };
  const KARAOKE = { uk: 'pub', us: 'pub' }; // the karaoke kind is a pub in the UK and a bar in the USA
  const WALL = { class: 'pub.whiteboard', 'class:black': 'pub.blackboard', lecture: 'pub.screen', trade: 'pub.trading', food: 'pub.menu', cafe: 'pub.menu', clinic: 'pub.number', welfare: 'pub.number' };
  const WALL_LETTER = { Q: { stadium: 'pub.scoreboard', futsal: 'pub.scoreboard_small', arena: 'pub.arena_scoreboard', badminton: 'pub.arena_scoreboard' }, Z: { pool: 'pub.lap_clock', stage: 'pub.spotlights' }, x: 'pub.paint_landscape', y: 'pub.paint_portrait', X: 'pub.paint_large', z: 'pub.paint_abstract', j: 'pub.light_strip', F: { stadium: 'pub.floodlight' }, N: { police: 'pub.notice', workshop: 'pub.toolboard', rehab: 'pub.notice', futsal: 'pub.netwall' }, M: 'pub.mihrab', l: 'pub.lanterns', c: 'pub.candles', V: { cinema: 'pub.cinema_screen', gaming: 'pub.tourney_screen' }, o: 'pub.bottles' };

  const ARTS = { artscentre: 1, gamingcafe: 1 }; // (Phase 11: these two have rooms only once their art is loaded)
  R.publicGroup = b => (b && KIND_PLANS[b.kind] && R.available() && A().has('pub.floor.class') && (!ARTS[b.kind] || A().has('pub.floor.stage')) ? GROUP[KIND_PLANS[b.kind][0].split(':')[0]] : null);
  R.publicPlanName = (b, country) => {
    let name = KIND_PLANS[b.kind][Math.floor(hash(b.id, 11) * 3)];
    if (b.kind === 'karaoke' && KARAOKE[country]) name = 'pub' + (name.endsWith(':m') ? ':m' : '');
    return name;
  };

  // The plan of one public room: furniture, the staff places and the visitor places.
  R.planPublic = function (name, country) {
    const [base, opt] = name.split(':'), raw = R.PUBLIC_PLANS[base], rows = opt === 'm' ? mirror(raw) : raw, group = GROUP[base];
    const cols = rows[0].length, W = cols * TS, H = 16 + rows.length * TS, items = [], art = A();
    const spots = { teach: [], counter: [], desk: [], nurse: [], work: [], line: [], student: [], bench: [], table: [], wait: [], audience: [], bed: [], browse: [], front: [], cell: [], bunk: [], circle: [], altar: [], pray: [], lane: [], sing: [], run: [], lift: [], massage: [], stand: [], lamp: [], drums: [], piano: [], perform: [], easel: [], seat: [], gamef: [], gameb: [], flame: null };
    const add = (id, cx, bottom, extra) => { const [w, h] = art.size(id); const it = Object.assign({ id, x: Math.round(cx - w / 2), y: bottom - h, w, h, key: bottom }, extra || {}); items.push(it); return it; };
    const legend = Object.assign({}, LEGEND, BY_PLAN[base] || {}, (COUNTRY[base] || {})[country] || {});
    for (let c = 0; c < cols; c++) { // the board, screen, menu, mihrab or notice board on the back wall
      const ch = rows[0][c];
      if ('#W'.includes(ch)) continue;
      const map = WALL_LETTER[ch], id = typeof map === 'string' ? map : map && map[base] ? map[base] : WALL[opt === 'black' ? 'class:black' : base] || 'pub.whiteboard', [w, h] = art.size(id);
      items.push({ id, x: c * TS + 8 - Math.round(w / 2), y: Math.max(1, 30 - h), w, h, key: -1, wall: true });
      if ((group === 'learn' && base !== 'library') || base === 'mosque') spots.teach.push({ x: c * TS + 8, y: top(2) + 12, key: top(2) + 12, pose: base === 'mosque' ? 'pray' : 'talk' });
    }
    for (const q of R._rects(rows, Object.keys(legend).join(''))) {
      const L = legend[q.ch];
      if (!L) continue;
      const cx = (q.c0 + q.c1 + 1) * TS / 2, bottom = top(q.r1 + 1), it = add(L[0], cx, bottom), role = L[1];
      if (role === 'counter') { spots.counter.push({ x: cx, y: it.y + 12, key: it.key - 1, pose: 'serve' }); for (const dx of [-9, 9]) spots.front.push({ x: cx + dx, y: bottom + 14, key: bottom + 14, pose: 'stand' }); }
      else if (role === 'desk') spots.desk.push({ x: cx, y: it.y + 9, key: it.key - 1, pose: L[2] || 'type' });
      else if (role === 'teach') spots.teach.push({ x: cx, y: it.y + 12, key: it.key - 1, pose: base === 'hall' ? 'sing' : 'talk' });
      else if (role === 'work') spots.work.push({ x: cx, y: bottom + 12, key: bottom + 12, pose: L[2] || 'repair', view: 'back' });
      else if (role === 'line') for (const dx of [-12, 12]) spots.line.push({ x: cx + dx, y: it.y + 10, key: it.key - 1, pose: 'serve' });
      else if (role === 'student') spots.student.push({ x: cx, y: it.key - 1, key: it.key + 0.5, pose: base === 'lecture' ? 'watch' : 'sitback' });
      else if (role === 'bench') spots.bench.push({ x: cx, y: it.y + 9, key: it.key - 1, pose: 'write' });
      else if (role === 'table') { spots.table.push({ x: it.x + 7, y: it.y + 9, key: it.key - 1, pose: L[2] }, { x: it.x + it.w - 7, y: it.y + 9, key: it.key - 1, pose: L[2] }); }
      else if (role === 'wait') for (let k = 0; k < 3; k++) spots.wait.push({ x: it.x + 8 + k * Math.round((it.w - 16) / 2), y: it.key - 3, key: it.key + 0.5, pose: 'sofa' });
      else if (role === 'audience') for (let k = 0; k < 3; k++) spots.audience.push({ x: it.x + 8 + k * Math.round((it.w - 16) / 2), y: it.key - 1, key: it.key + 0.5, pose: 'watch' });
      else if (role === 'bed') { spots.bed.push({ x: cx, y: it.y + 4, key: it.key + 0.5, pose: 'bed', view: 'top' }); spots.nurse.push({ x: cx + 14, y: it.key - 2, key: it.key, pose: 'talk' }); }
      else if (role === 'massage') { spots.massage.push({ x: cx, y: it.y + 3, key: it.key + 0.5, pose: 'bed', view: 'top' }); spots.nurse.push({ x: cx + 20, y: it.key - 1, key: it.key, pose: 'stand' }); }
      else if (role === 'browse') spots.browse.push({ x: cx, y: bottom + 14, key: bottom + 14, pose: 'stand' });
      else if (role === 'cell') spots.cell.push({ x: cx, y: it.y + 22, key: it.key - 1, pose: 'stand' }); // behind the bars
      else if (role === 'bunk') for (const dy of [2, 16]) spots.bunk.push({ x: cx, y: it.y + dy, key: it.key + 0.5, pose: 'bed', view: 'top' });
      else if (role === 'circle') for (const [dx, dy] of [[-9, -6], [9, -6], [-9, 8], [9, 8]]) spots.circle.push({ x: cx + dx, y: it.y + 16 + dy + 8, key: it.y + 16 + dy + 8, pose: 'sofa' });
      else if (role === 'altar') for (const dx of [-14, 0, 14]) spots.altar.push({ x: cx + dx, y: bottom + 16, key: bottom + 16, pose: 'praystand', view: 'back' });
      else if (role === 'pray') spots.pray.push({ x: cx, y: it.key - 2, key: it.key, pose: 'pray' });
      else if (role === 'lane') spots.lane.push({ x: cx, y: bottom + 12, key: bottom + 12, pose: 'bowl' });
      else if (role === 'sing') { spots.sing.push({ x: cx, y: bottom + 12, key: bottom + 12, pose: 'sing' }); for (const dx of [-12, 12]) spots.sing.push({ x: cx + dx, y: it.key - 4, key: it.key + 0.5, pose: 'sofa' }); }
      else if (role === 'run') spots.run.push({ x: cx, y: it.key - 3, key: it.key + 0.5, pose: 'run' });
      else if (role === 'lift') spots.lift.push({ x: cx, y: it.key - 2, key: it.key + 0.5, pose: 'lift' });
      // Phase 11: a drummer behind the kit, a pianist on the piano's bench, a painter left of the easel (facing it),
      // two on a gallery bench, gamers in the chairs facing us or with their backs to us.
      else if (role === 'drums') spots.drums.push({ x: cx, y: it.y + 16, key: it.key - 1, pose: 'keys' });
      else if (role === 'piano') spots.piano.push({ x: it.x + Math.round(it.w * 0.36), y: it.key - 1, key: it.key + 0.5, pose: 'keys' });
      else if (role === 'easel') spots.easel.push({ x: it.x - 5, y: it.key - 1, key: it.key + 0.5, pose: 'paint' });
      else if (role === 'seat') for (const dx of [9, it.w - 9]) spots.seat.push({ x: it.x + dx, y: it.key - 3, key: it.key + 0.5, pose: 'sofa' });
      else if (role === 'gamef') spots.gamef.push({ x: cx, y: it.key - 2, key: it.key + 0.5, pose: 'game' });
      else if (role === 'gameb') spots.gameb.push({ x: cx, y: it.y + 12, key: it.key - 1, pose: 'game', view: 'back' });
    }
    const used = (x, y) => items.some(it => !it.wall && x >= it.x - 3 && x <= it.x + it.w + 3 && y >= it.y && y <= it.key + 6);
    for (let r = 2; r < rows.length - 1; r++) for (let c = 1; c < cols - 1; c++) {
      const x = c * TS + 8, y = top(r) + 14;
      if (rows[r][c] === '.' && !used(x, y)) spots.stand.push({ x, y, key: y, pose: 'stand' });
    }
    const [floor, wall] = LOOK[base] || LOOK[group];
    const look = { floor: [floor], floorKitchen: [floor], wall: [wall], wallKitchen: wall, window: [`${country || 'my'}.window`, `${country || 'my'}.window_curtain`], extras: [] };
    if (SPORT[base] && art.has(SPORT[base].floor)) SPORT[base].build(look, items, spots, cols, rows.length);
    if (base === 'stage') { // the stage (rows 1-3, its front edge on row 4) and the places to perform on it; nobody stands about on the stage
      look.floorAt = r => (r >= 1 && r <= 3 ? 'pub.floor.stage' : r === 4 ? 'pub.floor.stageedge' : null);
      spots.perform = [[6, 3], [9, 3], [3, 3], [11, 3], [7, 2]].map(([c, r]) => ({ x: c * TS + 8 + (c === 6 || c === 9 ? 2 : 0), y: top(r) + 13, key: top(r) + 13, pose: 'act' }));
      spots.stand = spots.stand.filter(s => s.y > top(5));
    }
    if (base === 'gallery') for (const it of items) if (it.wall) spots.browse.push({ x: it.x + Math.round(it.w / 2), y: top(2) + 12, key: top(2) + 12, pose: 'stand', view: 'back' }); // looking at the paintings
    return { rows, items, spots, W, H, look, group, name, base };
  };

  // Phase 8: the stadium's floors (seats on concrete, a running track round the pitch) and the futsal court, the
  // centre circle and the two goals (turned to face along the pitch), and the players' places: a goalkeeper by
  // each goal, the others spread over the pitch (kicking), two frames each like every pose.
  const pitch = (items, spots, x0, x1, y0, y1, circle, goal) => {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, [cw, ch] = A().size(circle), [gw, gh] = A().size(goal);
    items.push({ id: circle, x: Math.round(cx - cw / 2), y: Math.round(cy - ch / 2), w: cw, h: ch, key: -1, floor: true });
    for (const [gx, rot] of [[x0, 90], [x1 - gh, -90]]) items.push({ id: goal, x: gx, y: Math.round(cy - gw / 2), w: gh, h: gw, key: -1, floor: true, rot });
    spots.play = [{ x: x0 + gh + 6, y: cy + 10, key: cy + 10, pose: 'keeper' }, { x: x1 - gh - 6, y: cy + 10, key: cy + 10, pose: 'keeper', flip: true }]; // (the far keeper and the far half face the other way)
    for (const fy of [0.3, 0.75]) for (const fx of [0.22, 0.4, 0.6, 0.78]) { const y = Math.round(y0 + (y1 - y0) * fy) + 10; spots.play.push({ x: Math.round(x0 + (x1 - x0) * fx), y, key: y, pose: 'kick', flip: fx > 0.5 }); }
    spots.play.sort((a, b) => (a.pose === 'keeper' ? 0 : 1) - (b.pose === 'keeper' ? 0 : 1) || hash(a.x, a.y) - hash(b.x, b.y));
  };
  const SPORT = {
    stadium: { floor: 'pub.floor.pitch', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r === 1 ? 'pub.floor.stand' : r === 2 || r === nr - 2 ? 'pub.floor.tracklane' : r > 2 && r < nr - 2 ? (c === 0 || c === cols - 1 ? 'pub.floor.track' : 'pub.floor.pitch') : null);
      pitch(items, spots, TS, (cols - 1) * TS, top(3), top(nr - 2), 'pub.pitch_circle', 'pub.goal');
    } },
    futsal: { floor: 'pub.floor.futsal', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r >= 2 && r <= nr - 2 && c > 0 && c < cols - 1 ? 'pub.floor.futsal' : 'pub.floor.courtside');
      pitch(items, spots, TS, (cols - 1) * TS, top(2), top(nr - 1), 'pub.court_circle', 'pub.futsal_goal');
    } },
  };

  // Phase 9: the sports complex's rooms. Courts and the pool fill rows 2-6; players stand on their own half, swimmers
  // in the four lanes (seen from above). The play spots carry each sport's own pose (stadium and futsal: kick).
  const court = (spots, x0, x1, y0, y1, pose) => {
    spots.play = [];
    for (const fy of [0.3, 0.75]) for (const fx of [0.2, 0.38, 0.62, 0.8]) { const y = Math.round(y0 + (y1 - y0) * fy) + 12; spots.play.push({ x: Math.round(x0 + (x1 - x0) * fx), y, key: y, pose, flip: fx > 0.5 }); }
  };
  Object.assign(SPORT, {
    arena: { floor: 'pub.floor.courtwood', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r === 1 || r === nr - 2 ? 'pub.floor.arenaside' : r > 1 && r < nr - 2 ? (c === 0 || c === cols - 1 ? 'pub.floor.arenaside' : c === Math.floor(cols / 2) ? 'pub.floor.woodline' : 'pub.floor.courtwood') : null);
      const y0 = top(2), y1 = top(nr - 2), cy = (y0 + y1) / 2, [cw, ch] = A().size('pub.arena_circle'), [kw, kh] = A().size('pub.bkey'), [hw, hh] = A().size('pub.hoop_l');
      items.push({ id: 'pub.arena_circle', x: Math.round(cols * TS / 2 - cw / 2), y: Math.round(cy - ch / 2), w: cw, h: ch, key: -1, floor: true });
      for (const [kx, rot] of [[TS, 90], [(cols - 1) * TS - kh, -90]]) items.push({ id: 'pub.bkey', x: kx, y: Math.round(cy - kw / 2), w: kh, h: kw, key: -1, floor: true, rot });
      items.push({ id: 'pub.hoop_l', x: 2, y: Math.round(cy - hh / 2), w: hw, h: hh, key: Math.round(cy + hh / 2) }, { id: 'pub.hoop_r', x: cols * TS - hw - 2, y: Math.round(cy - hh / 2), w: hw, h: hh, key: Math.round(cy + hh / 2) });
      court(spots, TS * 2, (cols - 2) * TS, y0, y1, 'bball');
    } },
    badminton: { floor: 'pub.floor.badminton', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r === 1 || r === nr - 2 ? 'pub.floor.arenaside' : r > 1 && r < nr - 2 ? (c === 0 || c === cols - 1 ? 'pub.floor.arenaside' : c === 3 || c === cols - 4 ? 'pub.floor.badmintonline' : 'pub.floor.badminton') : null);
      const y0 = top(2), y1 = top(nr - 2), [nw, nh] = A().size('pub.badminton_net');
      items.push({ id: 'pub.badminton_net', x: Math.round(cols * TS / 2 - nw / 2), y: Math.round((y0 + y1) / 2 - nh / 2), w: nw, h: nh, key: Math.round((y0 + y1) / 2 + nh / 2) });
      court(spots, TS * 2, (cols - 2) * TS, y0, y1, 'smash');
    } },
    pool: { floor: 'pub.floor.water', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r === 1 || r === nr - 2 ? 'pub.floor.deck' : r === 2 ? 'pub.floor.pooledge' : r > 2 && r < nr - 2 ? (r % 2 === 0 ? 'pub.floor.waterrope' : 'pub.floor.water') : null);
      spots.play = [];
      for (let r = 3; r < nr - 2; r++) for (const fx of [0.25, 0.65]) { const y = top(r) + 4; spots.play.push({ x: Math.round(cols * TS * fx), y, key: y + 20, pose: 'swim', view: 'top' }); }
      for (let r = 3; r < nr - 2; r++) items.push({ id: 'pub.start_block', x: 0, y: top(r), w: 16, h: 16, key: top(r) + 15 });
    } },
    tennis: { floor: 'pub.floor.hardcourt', build(look, items, spots, cols, nr) {
      look.floorAt = (r, c) => (r === 1 || r === nr - 2 || c === 0 || c === cols - 1 ? 'pub.floor.hardgreen' : r > 1 && r < nr - 2 ? (r === 2 || r === nr - 3 ? 'pub.floor.hardcourtline' : 'pub.floor.hardcourt') : null);
      const y0 = top(2), y1 = top(nr - 2), [nw, nh] = A().size('pub.tennis_net'), [uw, uh] = A().size('pub.umpire_chair');
      items.push({ id: 'pub.tennis_net', x: Math.round(cols * TS / 2 - nw / 2), y: Math.round((y0 + y1) / 2 - nh / 2), w: nw, h: nh, key: Math.round((y0 + y1) / 2 + nh / 2) });
      items.push({ id: 'pub.umpire_chair', x: Math.round(cols * TS / 2 - uw / 2), y: top(1) - 6, w: uw, h: uh, key: top(1) + uh - 6 });
      court(spots, TS * 2, (cols - 2) * TS, y0, y1, 'tserve');
    } },
  });
  // The pose for a sport (people training there, and watching your match).
  R.SPORT_POSE = { football: 'dribble', basketball: 'bball', badminton: 'smash', tennis: 'tserve', pingpong: 'pingpong', swimming: 'swim', sprint: 'sprint', marathon: 'jog' };
  R.SPORT_ROOM = { football: 'stadium', sprint: 'stadium', marathon: 'stadium', basketball: 'arena', badminton: 'badminton', pingpong: 'badminton', tennis: 'tennis', swimming: 'pool' };
  const CHILD_POSE = { tserve: 'smash', pingpong: 'smash', jog: 'sprint', keeper: 'kick', shoot: 'bball', coach: 'stand', referee: 'stand', warmup: 'stand', podium: 'cheer', injured: 'stand' };
  R.SPORT_ROOMS = Object.keys(SPORT);

  // Who is in the building now, staff or visitor, and what they came for: [{ p, staff, act, slot }].
  R.publicScene = function (w, r, b, t) {
    const tm = t * 1440, slotIdx = tm < LES.SLOT_B ? 0 : 1, out = [];
    for (const p of w.living) {
      if (!p.alive || p.away) continue;
      const pos = r.posOf(p, t, false);
      if (!(pos.inside === b.id || (pos.at === b.id && !pos.moving))) continue;
      const slot = p.plan && (p.plan[slotIdx] || p.plan[0]);
      out.push({ p, slot, act: slot ? slot.act : 'REST', staff: !!slot && slot.act === 'WORK' && slot.loc === b.id, age: LES.P.age(w, p) });
    }
    return out;
  };

  // Which places someone uses, by what they came for and the kind of place.
  const VISIT = {
    learn: ['student', 'bench', 'table', 'wait', 'stand'], office: ['front', 'wait', 'table', 'stand'], shop: ['browse', 'front', 'stand'],
    food: ['table', 'front', 'stand'], health: ['wait', 'front', 'stand'], industry: ['stand'],
    justice: ['audience', 'wait', 'front', 'circle', 'table', 'stand'], worship: ['pray', 'altar', 'audience', 'table', 'stand'], arts: ['audience', 'browse', 'seat', 'gamef', 'gameb', 'front', 'stand'],
    leisure: ['audience', 'lane', 'sing', 'run', 'lift', 'massage', 'table', 'front', 'wait', 'stand'],
  };
  const STAFF = {
    learn: ['teach', 'desk', 'counter', 'stand'], office: ['desk', 'counter', 'table', 'stand'], shop: ['counter', 'stand'], food: ['counter', 'stand'], health: ['nurse', 'desk', 'counter', 'stand'],
    industry: ['work', 'line', 'stand'], justice: ['counter', 'desk', 'teach', 'stand'], worship: ['teach', 'stand'], leisure: ['counter', 'nurse', 'stand'], arts: ['counter', 'stand'],
  };

  // Put people in their places, the followed person and their circle first; returns { people, more }.
  R.placePublic = function (w, plan, scene, followId, now) {
    const free = {}; for (const k in plan.spots) free[k] = Array.isArray(plan.spots[k]) ? plan.spots[k].slice() : [];
    const me = followId >= 0 ? w.people[followId] : null;
    const close = p => (me ? (p.id === me.id ? 0 : (me.parents || []).includes(p.id) || (me.children || []).includes(p.id) || me.partnerId === p.id ? 1 : me.job && p.job && me.job.biz === p.job.biz ? 2 : 3) : 3);
    const list = scene.slice().sort((a, c) => close(a.p) - close(c.p) || hash(a.p.id, 3) - hash(c.p.id, 3));
    const tick = Math.floor((now || 0) / 650), out = [];
    let more = 0, standing = 0; // at most four people stand about; the rest are counted in "+N"
    for (const s of list) {
      let order = s.staff ? STAFF[plan.group] : VISIT[plan.group];
      if (!s.staff && plan.group === 'health' && (s.p.health < 40 || hash(s.p.id, w.lastDay) < 0.4)) order = ['bed'].concat(order); // the sick lie in a bed
      if (!s.staff && plan.group === 'learn' && !['SCHOOL', 'STUDY', 'ENROLL'].includes(s.act)) order = ['table', 'stand'];
      if (!s.staff && plan.group === 'justice' && (s.p.inst || s.act === 'PRISON')) order = plan.base === 'rehab' ? ['circle', 'table', 'bunk', 'stand'] : ['cell', 'table', 'bunk', 'stand'];
      if (!s.staff && plan.base === 'mosque' && s.p.rel !== 'islam') order = ['stand'];
      if (!s.staff && SPORT[plan.base]) order = ['TRAIN', 'SOCIAL'].includes(s.act) ? ['play', 'audience', 'stand'] : ['audience', 'stand'];
      if (s.staff && SPORT[plan.base]) order = s.p.job && s.p.job.jobId === 'athlete' ? ['play', 'stand'] : ['stand']; // (Phase 9: athletes train on the court, coaches and physios by it)
      const job = s.p.job && s.p.job.jobId, inst = Math.floor(hash(s.p.id, 17) * 5); // (Phase 11: a musician's instrument: guitar, voice, violin, piano or drums)
      if (plan.group === 'arts' && s.staff) order = plan.base === 'stage' ? (job === 'musician' ? (inst === 3 ? ['piano', 'perform'] : inst === 4 ? ['drums', 'perform'] : ['perform']) : job === 'actor' ? ['perform'] : ['stand'])
        : plan.base === 'gallery' ? (job === 'artist' ? ['easel', 'desk', 'stand'] : ['stand']) : job === 'gamer' ? ['gamef', 'gameb', 'stand'] : ['counter', 'stand'];
      else if (plan.group === 'arts') order = plan.base === 'stage' ? ['audience', 'stand'] : plan.base === 'gallery' ? ['browse', 'seat', 'stand'] : ['gamef', 'gameb', 'stand'];
      let got = null;
      for (const k of order) { const l = free[k]; if (k === 'stand' && standing >= 4) continue; if (l && l.length) { if (k === 'stand') standing++; got = { spot: k === 'stand' ? l.splice(Math.floor(hash(s.p.id, 5) * l.length), 1)[0] : l.shift(), kind: k }; break; } }
      if (!got) { more++; continue; }
      const g = s.age < 3 ? 'baby' : s.age < 13 ? 'child' : 'adult', f = (tick + s.p.id) % 2;
      let pose = got.spot.pose;
      if (got.kind === 'play' && s.p.sport && R.SPORT_POSE[s.p.sport.id] && A().has(`person.${g === 'child' ? 'child' : 'adult'}.${CHILD_POSE[R.SPORT_POSE[s.p.sport.id]] && g === 'child' ? CHILD_POSE[R.SPORT_POSE[s.p.sport.id]] : R.SPORT_POSE[s.p.sport.id]}.0`) && (plan.base !== 'stadium' || ['football', 'sprint', 'marathon'].includes(s.p.sport.id))) pose = R.SPORT_POSE[s.p.sport.id]; // (their own sport)
      if (s.staff && SPORT[plan.base] && s.p.job && s.p.job.jobId === 'sportscoach' && A().has('person.adult.coach.0')) pose = 'coach';
      if (plan.group === 'arts') { // Phase 11 poses: the performers, the painters, the gamers and the clapping audience
        if (got.kind === 'perform') pose = job === 'actor' ? ((Math.floor(tick / 8) + s.p.id) % 5 === 0 ? 'bow' : 'act') : ['guitar', 'sing', 'violin', 'guitar', 'sing'][inst];
        if (got.kind === 'audience') pose = g === 'child' ? 'watch' : 'clap';
        if (got.kind === 'easel' && g === 'child') pose = 'draw';
        if (got.kind.startsWith('game') && g === 'child') pose = 'controller';
      }
      if (g === 'child' && CHILD_POSE[pose]) pose = CHILD_POSE[pose];
      if (g === 'child' && pose === 'sitback' && hash(s.p.id, w.lastDay, Math.floor(tick / 6)) < 0.25) pose = 'hand'; // a hand up in class
      if (g === 'child' && pose === 'watch' && SPORT[plan.base]) pose = 'fan'; // a child cheers from the stands
      if (g === 'adult' && pose === 'watch' && SPORT[plan.base] && hash(s.p.id, 7) < 0.5 && A().has('person.adult.cheer.0')) pose = 'cheer'; // half the adults stand and cheer (Phase 8B)
      if (g === 'child' && pose === 'keeper') pose = 'kick';
      if (g === 'child' && ['watch', 'type'].includes(pose)) pose = 'sitback';
      if (g === 'child' && ['serve', 'talk', 'repair', 'carry', 'sing', 'bowl', 'run', 'lift'].includes(pose)) pose = pose === 'bowl' || pose === 'sing' ? 'cheer' : 'stand';
      let frame = g === 'baby' ? 'person.baby.sit' : `person.${g}.${pose}${pose === 'stand' || pose === 'bed' ? '' : `.${f}`}`;
      if (plan.relief && g === 'adult') { const rp = s.staff ? 'handout' : got.kind === 'stand' && hash(s.p.id, 13) < 0.4 ? 'carrybox' : null; if (rp && A().has(`person.adult.${rp}.0`)) frame = `person.adult.${rp}.${(tick + s.p.id) % 4}`; } // (Phase 10: the relief centre)
      if (plan.group === 'arts' && A().has(`person.${g}.${pose}.3`)) frame = `person.${g}.${pose}.${(tick + s.p.id) % 4}`; // (Phase 11 poses have four frames)
      if (!A().has(frame)) frame = `person.${g}.${pose}.0`;
      if (!A().has(frame)) frame = `person.${g}.stand`;
      const name = s.slot && LES.Ambience && LES.Ambience.outfitFor ? LES.Ambience.outfitFor(s.p, s.slot) : null, def = name && LES.OUTFITS ? LES.OUTFITS[name] : null;
      const of = typeof def === 'function' ? def(s.p.look) : def;
      out.push({ p: s.p, s: { elder: s.age >= 65 }, act: pose, kind: got.kind, frame, x: got.spot.x, y: got.spot.y, key: got.spot.key, flip: !!got.spot.flip, view: got.spot.view === 'top' ? 'top' : got.spot.view === 'back' && plan.group === 'arts' ? 'back' : 'front', uniform: of && of.shirt ? { shirt: of.shirt, pants: of.pants || s.p.look.pants } : null, staff: s.staff, outfit: name });
    }
    return { people: out, more };
  };


  // ---- Watch your match (sports careers step 4): your last match, duel or race, played out in the stadium (or the
  // futsal court for a racket duel) for 16 seconds, with a scoreboard. Presentation only: nothing the simulation reads.
  R.WATCH_MS = 16000;
  R.watch = function (r, w) {
    const P = LES.P, Pl = LES.Player, L = w.player && w.player.sportLast, me = Pl && Pl.person(w), B = r.town && r.town.byKind;
    if (!L || !me || !R.available() || !A().has('pub.floor.pitch') || !B || B.gym === undefined) return false;
    const pool = w.living.filter(q => q.alive && !q.away && q !== me && P.age(w, q) >= (P.isAdult(w, me) ? 16 : 7) && P.age(w, q) < (P.isAdult(w, me) ? 45 : 18));
    const pick = (n, seed) => pool.slice().sort((a, b) => hash(a.id, seed) - hash(b.id, seed)).slice(0, n).map(q => q.id);
    const squad = LES.SportCareer ? LES.SportCareer.squad(w).filter(q => q !== me).map(q => q.id) : [];
    const mates = (squad.length >= 4 ? squad.slice(0, 4) : squad.concat(pick(4 - squad.length, L.day))).slice(0, 4);
    const rivals = pick(12, L.day + 7).filter(id => !mates.includes(id)).slice(0, 5), fans = w.living.filter(q => q.fan && q.alive && !q.away && q !== me).slice(0, 9).map(q => q.id).concat(pick(6, L.day + 11)).slice(0, 9);
    r.watch = { start: performance.now(), dur: R.WATCH_MS, L, bid: B.gym, me: me.id, mates, rivals, fans };
    r.roomOn = true; r.selectedId = me.id; r.follow = true;
    return true;
  };
  R.watchOn = r => !!r.watch && performance.now() - r.watch.start < r.watch.dur;
  const KIT = [{ shirt: '#e63946', pants: '#f4f1e8' }, { shirt: '#1d4e89', pants: '#f4f1e8' }];
  R.drawWatch = function (r, g, tgt, t, now) {
    const w = r.w, W0 = r.watch, L = W0.L, country = (w.cfg && w.cfg.country) || 'my', T = LES.I18n.t, P = LES.P;
    // Phase 9: each sport in its own room (the arena, the pool, the tennis court), else the stadium or the futsal court.
    const room = R.SPORT_ROOM[L.sport], pname = room && SPORT[room] && A().has(SPORT[room].floor) ? room : L.kind === 'duel' ? 'futsal' : 'stadium', sig = `watch|${pname}|${country}`;
    if (!r._watchPlan || r._watchPlan.sig !== sig) r._watchPlan = { sig, plan: R.planPublic(pname, country) };
    const plan = r._watchPlan.plan, f = LES.U.clamp((now - W0.start) / W0.dur, 0, 1), people = [], tick = Math.floor(now / 260);
    const own = R.SPORT_POSE[L.sport] || 'kick';
    const person = (id, x, y, pose, flip, kit, view) => {
      const q = w.people[id]; if (!q) return;
      const age = P.age(w, q), gk = age < 13 ? 'child' : 'adult', ps = gk === 'child' && CHILD_POSE[pose] ? CHILD_POSE[pose] : pose;
      let frame = `person.${gk}.${ps}.${(tick + id) % 4}`; if (!A().has(frame)) frame = `person.${gk}.${ps}.${(tick + id) % 2}`; if (!A().has(frame)) frame = `person.${gk}.${ps}.0`; if (!A().has(frame)) frame = gk === 'child' ? `person.child.kick.${(tick + id) % 2}` : `person.${gk}.stand`;
      people.push({ p: q, s: { elder: age >= 65 }, act: ps, kind: 'play', frame, x: Math.round(x), y: Math.round(y), key: Math.round(y) + (view === 'top' ? 20 : 0), flip: !!flip, view: view || 'front', uniform: kit || null });
    };
    const spots = plan.spots.play || [], aud = plan.spots.audience || [], won = L.kind === 'race' ? L.place < 3 : L.kind === 'duel' ? L.place === 0 : L.a > L.b;
    W0.fans.forEach((id, i) => { const s = aud[i % Math.max(1, aud.length)]; if (s) person(id, s.x + (i >= aud.length ? 4 : 0), s.y, 'cheer', false, null); });
    let ball = null, score = null, caption = '', extra = [];
    const podium = won && f >= 0.9 && A().has('pub.winners_podium') && A().has('person.adult.podium.0');
    if (podium) { // the winner on the podium
      const [pw, ph] = A().size('pub.winners_podium'), px0 = Math.round(plan.W * 0.3 - pw / 2), py0 = R._top(5); // (left of the centre line, clear of a net)
      extra.push({ id: 'pub.winners_podium', x: px0, y: py0, w: pw, h: ph, key: py0 + ph });
      person(W0.me, px0 + pw / 2, py0 + 3, 'podium', false, KIT[0]); people[people.length - 1].key = py0 + ph + 1; // (in front of the podium)
      caption = L.kind === 'race' ? T('sport.watch.raceEnd', { place: L.place + 1, time: LES.SportComp ? LES.SportComp.fmtTime(L.sport, L.field[L.place].t) : '' }) : L.kind === 'duel' ? T('sport.out.0', { score: `${L.a}-${L.b}` }) : T('sport.watch.full');
    } else if (L.kind === 'race') {
      const swim = L.sport === 'swimming', tmax = Math.max(...L.field.map(x => x.t)), run = Math.min(1, f / 0.85), runners = [W0.me].concat(W0.rivals).slice(0, L.field.length);
      const lanes = swim ? [3, 4, 5, 6].map(rw => R._top(rw) + 2) : null;
      const y0 = R._top(3) + 22, lane = Math.max(10, Math.floor((R._top(plan.rows.length - 2) - R._top(3) - 10) / Math.max(1, L.field.length))), xs = swim ? 14 : 10, xe = plan.W - (swim ? 30 : 12);
      const order = []; let k = 1; for (let i = 0; i < L.field.length; i++) order.push(i === L.place ? W0.me : runners[k++]);
      order.forEach((id, i) => { if (swim && i >= lanes.length) return; const fin = L.field[i].t / tmax, x = xs + (xe - xs) * Math.min(1, run / fin); person(id, x, swim ? lanes[i] : y0 + i * lane, swim ? 'swim' : own, false, id === W0.me ? KIT[0] : KIT[1], swim ? 'top' : 'front'); });
      score = run >= 1 ? T('sport.watch.raceEnd', { place: L.place + 1, time: LES.SportComp ? LES.SportComp.fmtTime(L.sport, L.field[L.place].t) : '' }) : T('sport.watch.racing');
    } else if (L.kind === 'duel') {
      const a = spots[1] || { x: plan.W * 0.3, y: plan.H * 0.6 }, b = { x: plan.W - a.x, y: a.y };
      if (L.sport === 'pingpong' && A().has('pub.pingpong_table')) { const [tw, th] = A().size('pub.pingpong_table'); extra.push({ id: 'pub.pingpong_table', x: Math.round(plan.W / 2 - tw / 2), y: Math.round(a.y - th), w: tw, h: th, key: a.y - 2 }); a.x = plan.W / 2 - tw / 2 - 8; b.x = plan.W / 2 + tw / 2 + 8; }
      person(W0.me, a.x, a.y, own, false, KIT[0]); person(W0.rivals[0], b.x, b.y, own, true, KIT[1]);
      const ph = (now - W0.start) / 700 % 2, u = ph < 1 ? ph : 2 - ph;
      ball = { x: a.x + (b.x - a.x) * u, y: a.y - 14 - 16 * Math.sin(Math.PI * (ph % 1)), id: L.sport === 'tennis' ? 'pub.tennisball' : L.sport === 'pingpong' ? 'pub.pingpongball' : 'pub.shuttlecock' };
      score = `${Math.round(L.a * Math.min(1, f / 0.9))} - ${Math.round(L.b * Math.min(1, f / 0.9))}`;
      if (f >= 0.9) caption = T(`sport.out.${Math.min(3, L.place)}`, { score: `${L.a}-${L.b}` });
    } else {
      const ev = (L.events || []).filter(e => e.f <= f), a = ev.filter(e => e.side === 0).length, b = ev.filter(e => e.side === 1).length;
      const ours = [W0.me].concat(W0.mates), theirs = W0.rivals, foot = L.sport !== 'basketball';
      spots.forEach((s, i) => { const keeper = foot && i < 2, side = keeper ? i : s.flip ? 1 : 0, list = side === 0 ? ours : theirs, n = keeper ? 0 : 1 + Math.floor((foot ? i - 2 : i) / 2); const id = keeper ? (side === 0 ? (ours[4] || ours[0]) : theirs[4] || theirs[0]) : list[n % list.length]; if (id === undefined) return; const dx = Math.sin(now / 500 + i) * 5, dy = Math.cos(now / 650 + i) * 3; person(id, s.x + dx, s.y + dy, keeper ? 'keeper' : id === W0.me ? own : foot ? 'kick' : own, s.flip, KIT[side]); });
      const goal = ev.length && f - ev[ev.length - 1].f < 0.06 ? ev[ev.length - 1] : null;
      if (goal) { ball = { x: goal.side === 0 ? plan.W - 18 : 18, y: plan.H * 0.58 }; caption = T(foot ? 'sport.watch.goal' : 'sport.watch.basket'); }
      else { const ps = people.filter(m => m.kind === 'play'), m = ps[Math.floor((now - W0.start) / 800) % Math.max(1, ps.length)], nx = ps[(Math.floor((now - W0.start) / 800) + 3) % Math.max(1, ps.length)], u = ((now - W0.start) % 800) / 800; if (m && nx) ball = { x: m.x + (nx.x - m.x) * u, y: m.y + (nx.y - m.y) * u - 2, id: foot ? null : 'pub.basketball' }; }
      score = `${L.club || T('sport.watch.us')} ${a} - ${b} ${L.opp || T('sport.watch.them')}`;
      if (f >= 0.97) caption = T('sport.watch.full');
    }
    const plan2 = extra.length ? Object.assign({}, plan, { items: plan.items.concat(extra) }) : plan;
    const b = r.town.buildings[W0.bid];
    R._render(r, g, b, plan2, sig, people, [], t, now, 0);
    // The scoreboard, the ball and the caption, in room pixels.
    if (r.iso && LES.IsoRoom) { if (ball && !ball.id && L.sport === 'basketball') ball.id = 'pub.basketball'; if (ball && L.kind === 'duel') { const y = (spots[1] || { y: plan.H * 0.6 }).y; ball.air = Math.max(0, y - ball.y); } LES.IsoRoom.overlay(r, g, plan, ball, score, caption); return { scene: [], people }; }
    const { ox, oy, k } = r._roomRect;
    g.setTransform(k, 0, 0, k, ox, oy); g.imageSmoothingEnabled = false;
    if (ball && ball.id && A().has(ball.id)) { const [bw, bh] = A().size(ball.id); A().draw(g, ball.id, Math.round(ball.x - bw / 2), Math.round(ball.y - bh / 2)); } else if (ball) { g.fillStyle = '#3b2a1d'; g.fillRect(Math.round(ball.x) - 2, Math.round(ball.y) - 2, 5, 5); g.fillStyle = '#f4f1e8'; g.fillRect(Math.round(ball.x) - 1, Math.round(ball.y) - 1, 3, 3); }
    g.font = '7px monospace'; g.textBaseline = 'top';
    const box = (text, y) => { const tw = Math.ceil(g.measureText(text).width); g.fillStyle = 'rgba(16,20,26,0.85)'; g.fillRect(Math.round((plan.W - tw) / 2) - 4, y, tw + 8, 11); g.fillStyle = '#f2c14e'; g.fillText(text, Math.round((plan.W - tw) / 2), y + 2); };
    if (score) box(score, 2);
    if (caption) box(caption, plan.H - 16);
    g.setTransform(1, 0, 0, 1, 0, 0);
    return { scene: [], people };
  };

  // The relief centre: camp beds and family mats in rows, aid boxes, water, the food line and the registration desk.
  R.reliefPlan = function (plan) {
    const items = plan.items.filter(it => it.floor || it.wall || !/table|chair|seat|bench|stool/.test(it.id)), add = (id, x, y) => { if (!A().has(id)) return; const [w, h] = A().size(id); items.push({ id, x: Math.round(x), y: Math.round(y), w, h, key: Math.round(y + h) }); };
    const W = plan.W, y0 = R._top(2) + 4;
    for (let i = 0; i < 4; i++) add('pub.relief.cot', W * 0.52 + i * 22, y0);
    add('pub.relief.mat', W * 0.52, y0 + 40); add('pub.relief.mat', W * 0.52 + 44, y0 + 40);
    add('pub.relief.boxes', 16, y0); add('pub.relief.water', 52, y0); add('pub.relief.foodline', 16, y0 + 34); add('pub.relief.desk', 16, y0 + 64); add('pub.relief.firstaid', 56, y0 + 64);
    return Object.assign({}, plan, { items, relief: true });
  };
  R.drawPublic = function (r, g, tgt, t, now) {
    if (tgt.watch) return R.drawWatch(r, g, tgt, t, now);
    const w = r.w, b = tgt.b, country = (w.cfg && w.cfg.country) || 'my', name = R.publicPlanName(b, country);
    const relief = b.kind === 'hall' && LES.Floods && LES.Floods.reliefOpen && LES.Floods.reliefOpen(w) && A().has('pub.relief.cot'), sig = `pub|${b.kind}|${name}|${country}${relief ? '|relief' : ''}`; // (Phase 10: the relief centre)
    if (!r._roomPlan || r._roomPlan.sig !== `${b.id}|${sig}`) { const plan0 = R.planPublic(name, country); r._roomPlan = { sig: `${b.id}|${sig}`, plan: relief ? R.reliefPlan(plan0) : plan0 }; }
    const plan = r._roomPlan.plan, scene = R.publicScene(w, r, b, t), placed = R.placePublic(w, plan, scene, r.selectedId, now);
    return R._render(r, g, b, plan, sig, placed.people, scene, t, now, placed.more);
  };
})(globalThis.LES = globalThis.LES || {});
