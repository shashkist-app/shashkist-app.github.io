// ---------- rating tabs: week (points won since Monday), all, own country. The server counts all three.
// Each tab keeps its own list, so a slow answer for one tab never lands in another.
const TOP_SCOPES=['week','all','country'],TOP_FRESH_MS=15000;
const RTAB={uz:{week:'Shu hafta yig\'ilgan ochkolar. Har dushanba yangidan boshlanadi.',weekE:'Bu hafta hali hech kim ochko to\'plamadi. Birinchi bo\'ling!',countryE:'Mamlakatingiz hali aniqlanmadi',load:'Yuklanmoqda…',fail:'Yuklab bo\'lmadi. Birozdan keyin qayta kiring.'},
 ru:{week:'Очки, набранные за эту неделю. Каждый понедельник счёт начинается заново.',weekE:'На этой неделе ещё никто не набрал очков. Будьте первым!',countryE:'Ваша страна пока не определена',load:'Загрузка…',fail:'Не удалось загрузить. Зайдите чуть позже.'},
 en:{week:'Points won this week. The count starts again every Monday.',weekE:'Nobody has won points this week yet. Be the first!',countryE:'Your country is not known yet',load:'Loading…',fail:'Could not load. Please try again a little later.'}};
const rtT=k=>(RTAB[S.lang]||(S.lang==='uzc'?deep(RTAB.uz,cyrS):S.lang==='kaa'?RTAB.uz:['kk','ky','tg','tk','az'].includes(S.lang)?RTAB.ru:RTAB.en))[k];
const topNow=()=>(NET.tops||={})[TOP_SCOPES[ltab]]||={};
/** NET.top is the list on screen. Opening a tab shows what we already have for it. */
function openTop(i){ltab=i;NET.top=topNow().list||[];render('rating')}
/** Asks the server only when the open tab's list is older than 15 s. */
function loadTop(){const scope=TOP_SCOPES[ltab],c=topNow();
 if(c.busy||Date.now()-(c.at||0)<TOP_FRESH_MS)return;c.busy=true;
 api('/leaderboard?scope='+scope).then(r=>{
  if(!r.scope){NET.topOld=true;ltab=1;(NET.tops.all||={}).list=r.top;NET.tops.all.at=Date.now()} // server not updated yet: it only knows the full list
  else{c.list=r.top;c.country=r.country}c.fail=false;if(TOP_SCOPES[ltab]===scope||!r.scope)NET.top=r.top}).catch(()=>{c.fail=true})
  .finally(()=>{c.busy=false;c.at=Date.now();if($('s-rating').classList.contains('on'))render('rating')})}
function paintTopNote(){$('ltabs').hidden=!!(NET.on&&NET.topOld);const n=$('topNote'),c=NET.on&&topNow().country;
 n.textContent=!NET.on?t('sample'):ltab===0?rtT('week'):ltab===2&&c?flagOf(c)+' '+c:'';n.hidden=!n.textContent}
function topEmpty(){const c=topNow();return `<p class="mut">${c.list?ltab===0?rtT('weekE'):ltab===2&&!c.country?rtT('countryE'):t('noGames'):rtT(c.fail?'fail':'load')}</p>`}
Object.assign(window.__shkTest||{},{ratingTabs:{on:v=>{NET.on=v;NET.tops=null;NET.top=[];NET.topOld=false}}}); // test hook
