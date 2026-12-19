// ------------------------------------------------------------ Legend level, rewards shown before the game
const LEG={uz:['🐉 Afsona — eng kuchlisi','AFSONANI YENGDINGIZ!','Siz tarixga kirdingiz. Bu deyarli imkonsiz edi.','Durang — Afsonaga qarshi!','Afsonani to\'xtatgan kam.'],
 ru:['🐉 Легенда — сильнейший','ВЫ ПОБЕДИЛИ ЛЕГЕНДУ!','Вы вошли в историю. Это было почти невозможно.','Ничья против Легенды!','Мало кто может остановить Легенду.'],
 en:['🐉 Legend — the strongest','YOU BEAT THE LEGEND!','You made history. This was nearly impossible.','Draw against the Legend!','Few can hold the Legend.']};
const lgOf=k=>LEG[k]||(['uzc','kaa'].includes(k)?LEG.uz:['kk','ky','tg','tk','az'].includes(k)?LEG.ru:LEG.en);
for(const k in L){if(Array.isArray(L[k].lv)&&L[k].lv.length===5)L[k].lv=[...L[k].lv,lgOf(k)[0]]}
const LV_BASE={};for(const k in L)if(Array.isArray(L[k].lv))LV_BASE[k]=L[k].lv.slice();
const RWT={uz:['g\'alaba','1-g\'alaba'],ru:['победа','1-я победа'],en:['win','1st win']};
const rwt=i=>(RWT[S.lang]||(['kk','ky','tg','tk','az'].includes(S.lang)?RWT.ru:RWT.uz))[i];
function paintRewards(){const rw=NET.botRw;if(!rw)return;for(const k in LV_BASE){const tr=RWT[k]||(['kk','ky','tg','tk','az'].includes(k)?RWT.ru:['uz','uzc','kaa'].includes(k)?RWT.uz:RWT.en);
  L[k].lv=LV_BASE[k].map((x,i)=>{const r=rw[i];if(!r)return x;return x+(r.firstWin?` · 🏆 ${tr[1]}: +${r.firstWin} 🪙`:` · ${tr[0]}: +${r.win} 🪙`)})}}
const _ap3=applyProfile;applyProfile=function(p){_ap3(p);if(!NET.botRw)api('/catalog').then(c=>{NET.botRw=c.botRewards;paintRewards()}).catch(()=>{})};
// in a game against the computer: what a win pays, next to its name
const _ns2=netState;netState=function(m){_ns2(m);const o=m.you==='WHITE'?m.black:m.white;if(!o?.bot||!NET.botRw)return;
 const r=NET.botRw.find(x=>x.level===o.botLevel);if(!r)return;$('gOst').textContent=r.firstWin?`🏆 +${r.firstWin} 🪙`:`🏆 +${r.win} 🪙`};
// celebration screen for Legend too
const _wow=wow;wow=function(sp,s_){if(!sp.startsWith('LEGEND'))return _wow(sp,s_);const save=MER[S.lang]?MER:null,lg=lgOf(S.lang);
 const bak=mer;const tmp=(i)=>i===1?lg[1]:i===2?lg[2]:i===3?lg[3]:i===4?lg[4]:bak(i);
 mer=tmp;try{_wow(sp.replace('LEGEND','MERCILESS'),s_)}finally{mer=bak}document.querySelector('.wow:last-of-type .tr').textContent=sp.endsWith('DRAW')?'🛡️':'🐉'};
window.__shkTest={rw:x=>{NET.botRw=x;paintRewards()},net:m=>onNet(m),skin:(i,ps)=>{S.skin=i;if(ps!=null){S.pskin=ps;S.showOpp=false}applySkin();draw();return SKINS.length}}; // test hook (no data, no secrets)
render('menu');
setTimeout(()=>{if(!API_URL||!(window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData))checkResume()},300);
setInterval(()=>{const e=$('liveN');if(e)e.textContent=(12000+Math.round(Math.sin(Date.now()/9e5)*900+Math.random()*120)).toLocaleString('ru-RU')},5000);
