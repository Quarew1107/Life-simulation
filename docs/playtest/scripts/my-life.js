// Plays one life in My life with the real buttons and reports what went wrong (`bad` must stay empty). Paste it in the console of
// index.html after closing the setup page. SEED: any text. STAGE: newborn, child, teen, adult or senior. LIMIT: milliseconds.
// Used for step 4 of docs/NEW_UI_BUILD_PLAN.md, in both designs.
(async () => {
const SEED = 'life-1', STAGE = 'newborn', LIMIT = 45000, $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
const app=LES_APP,UI=LES.UI,Pl=LES.Player;app.newWorld(Object.assign({},LES.DEFAULTS,{seed:SEED,founders:50,mapSize:'kampung',townType:'mixed',layout:'designed',play:'random',playStage:STAGE}));$('#modal').classList.add('hidden');await wait(300);app.paused=true;
let w=Pl.town(app.region||app.world),t0=performance.now(),log={cards:0,clicked:0,off:0,areas:0,plans:0,moments:0,stages:{},bad:[]};const say=()=>document.querySelector('#life-say:not(.hidden)');UI.setTab('life');
const chk=(c,m)=>{if(!c&&log.bad.length<6)log.bad.push(m)};let n=0,end=null;
while(performance.now()-t0<LIMIT){for(let i=0;i<12&&!(w.player.inbox||[]).length&&!w.player.ended;i++)w.step();w.pauseRequested=null;n++;UI.last={};UI.update(true);
 const s=w.player,p=Pl.person(w);if(s.ended){end=s.ended;break}if(s.waiting)continue;const st=Pl.summary(w).stage;log.stages[st]=(log.stages[st]||0)+1;
 if((s.inbox||[]).length){log.cards++;chk(UI.lifeOverMap(),'not over map');chk(!!say(),'decision not shown');const b=say()&&(say().querySelector('.life-choices button.ghost:not(.off)')||say().querySelector('[data-auto]'));if(b){const u=s.inbox.length;b.click();log.clicked++;chk((s.inbox||[]).length<u,'click did nothing: '+b.textContent.slice(0,40));if((s.inbox||[]).length>=u){const a=say()&&say().querySelector('[data-auto]');if(a)a.click()}}}
 if(n%25===0){const cs=[...document.querySelectorAll('#life-areas button[data-area]')].filter(b=>b.dataset.area);chk(cs.length===UI._life.catsFor(st).length,'areas '+cs.length);const b=cs[n/25%cs.length|0];if(b){b.click();log.areas++;const page=document.querySelector('#tab-life .life-cat-body');chk(!!page&&page.textContent.trim().length>5,'empty page '+b.dataset.area);const act=page&&[...page.querySelectorAll('button:not(.off):not(:disabled)')].find(q=>q.dataset.rest||q.dataset.volunteer||q.dataset.exercise||q.dataset.club||q.dataset.care);if(act){const k=s.pending.length;act.click();if(s.pending.length>k)log.plans++}UI.lifePage=null;UI.panel(false);}}
 const m=document.querySelector('#life-moment [data-go]');if(m){m.click();log.moments++}if(n%40===0)await wait(0)}
log.days=w.day;log.age=Pl.person(w)?Math.floor(LES.P.age(w,Pl.person(w))):null;log.ended=end&&end.why;
if(end){await wait(200);UI.setTab('life');UI.update(true);chk(!UI.panelHidden(),'panel closed after death');const b=document.querySelector('#tab-life [data-succ],#tab-life [data-succrandom],#tab-life [data-succage]');chk(!!b,'no heir button');if(b){b.click();await wait(200);UI.update(true);log.heir=LES.P.name(Pl.person(w));chk(!w.player.ended,'not continued');UI.setTab('life');UI.update(true);chk(!document.querySelector('#life-card').classList.contains('hidden'),'no card for heir')}}
log.s=((performance.now()-t0)/1000).toFixed(0);console.log(JSON.stringify(log));
})();
