// ---------- the free Sunday tournament: home card, Tournament tab, after-game dialog and results.
// The server decides everything: who plays whom, points, places, prizes. The app only says whether the tournament
// screen is open and whether the player wants the next game (tour.here). Without `enabled` from the server there is
// no tab and no card, so nobody sees a tournament that does not exist.
const TT={
 uz:{name:'Kechki turnir',free:'bepul',days:['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'],
  toStart:'Boshlanishiga',cd:['kun','soat','daqiqa'],join:'Qatnashaman',signed:'Siz yozilgansiz',cancel:'Yozilishni bekor qilish',count:'{n} kishi yozilgan',bell:'{t} da bot sizga eslatadi',
  prizes:'Sovrinlar',frame:'Chempion ramkasi',thanks:"{n} ta o'yin o'ynagan har kimga",lastW:"O'tgan turnir g'olibi",pts:'{n} ochko',games:"{n} o'yin",
  how:'Qoidalar',rules:["Tezkor o'yinlar: har yurishga 15 soniya. Raqibni server tanlaydi.","G'alaba 2 ochko, durang 1. Yutqazgan ham o'ynashda davom etadi.","{t} gacha istalgan payt qo'shilsa bo'ladi.","Kamida {n} kishi kerak, yig'ilmasa turnir bekor bo'ladi."],
  live:'Ketmoqda',left:'{t} qoldi',tiles:["o'rningiz",'ochko',"o'yin"],seek:'Raqib tanlanmoqda',seekS:"O'yin o'zi boshlanadi",gather:"O'yinchilar yig'ilmoqda",gatherS:'{n} kishi yig\'ilsa, boshlanadi',
  onBreak:'Tanaffusdasiz',onBreakS:'Ochkolaringiz saqlanadi',away:"Birinchi yurishni qilmadingiz",awayS:"Shu yerdamisiz? O'ynashda davom eting",go:'Davom etish',pause:'Tanaffus',watch:'Tomosha',
  closing:"Oxirgi o'yinlar tugamoqda",closingS:"Natija {t} gacha e'lon qilinadi",table:"Jadval · {n} o'yinchi",empty:"Hali hech kim o'ynamadi",enter:'Kirish',players:'{n} kishi yozilgan',
  points:'+{n} ochko',rating:'Reyting',place:"Turnirdagi o'rningiz",next:"Keyingi o'yin",nextS:'Raqibni server tanlaydi',leave:'Turnirdan chiqish',keep:'Chiqsangiz ham ochkolaringiz saqlanadi, {t} gacha qaytishingiz mumkin',
  void:"O'yin hisoblanmadi",voidMe:'Siz birinchi yurishni qilmadingiz',voidOpp:'Raqibingiz yurmadi',late:"Turnir vaqti tugagan edi, bu o'yin jadvalga kirmadi",toTable:'Jadval',
  done:'Turnir yakunlandi',mine:"Siz {n}-o'rindasiz",share:'Natijani ulashish',shareT:"Shashkist turnirida {n}-o'rinni oldim! Yakshanba kuni birga o'ynaymizmi?",nextT:'Keyingi turnir',signUp:'Yozilish',
  off:"Bu safar o'yinchi yetmadi, turnir bo'lmadi",started:'Turnir boshlandi',lockP:"Turnir g'olibiga",lock:"Turnirda 1-o'rinni oling",frameN:"Turnir g'olibi"},
 ru:{name:'Вечерний турнир',free:'бесплатно',days:['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'],
  toStart:'До начала',cd:['дн','ч','мин'],join:'Участвую',signed:'Вы записаны',cancel:'Отменить запись',count:'Записались: {n}',bell:'В {t} бот напомнит вам',
  prizes:'Призы',frame:'Рамка чемпиона',thanks:'Каждому, кто сыграл игр: {n}',lastW:'Победитель прошлого турнира',pts:'Очки: {n}',games:'Игр: {n}',
  how:'Правила',rules:['Быстрые партии: 15 секунд на ход. Соперника выбирает сервер.','Победа 2 очка, ничья 1. После поражения играете дальше.','Войти можно в любой момент до {t}.','Нужно минимум {n} игрока, иначе турнир отменяется.'],
  live:'Идёт сейчас',left:'осталось {t}',tiles:['ваше место','очки','игры'],seek:'Подбираем соперника',seekS:'Партия начнётся сама',gather:'Собираем игроков',gatherS:'Начнём, когда соберётся {n}',
  onBreak:'Вы на перерыве',onBreakS:'Ваши очки сохраняются',away:'Вы не сделали первый ход',awayS:'Вы здесь? Продолжайте играть',go:'Продолжить',pause:'Перерыв',watch:'Смотреть',
  closing:'Доигрываются последние партии',closingS:'Итоги будут до {t}',table:'Таблица · игроков: {n}',empty:'Пока никто не сыграл',enter:'Войти',players:'Записались: {n}',
  points:'Очки: +{n}',rating:'Рейтинг',place:'Ваше место в турнире',next:'Следующая партия',nextS:'Соперника выберет сервер',leave:'Выйти из турнира',keep:'Очки сохранятся, вернуться можно до {t}',
  void:'Партия не засчитана',voidMe:'Вы не сделали первый ход',voidOpp:'Соперник не сделал ход',late:'Время турнира вышло, эта партия не вошла в таблицу',toTable:'Таблица',
  done:'Турнир завершён',mine:'Ваше место: {n}',share:'Поделиться итогом',shareT:'Моё место в турнире Shashkist: {n}! Сыграем вместе в воскресенье?',nextT:'Следующий турнир',signUp:'Записаться',
  off:'В этот раз не хватило игроков, турнир не состоялся',started:'Турнир начался',lockP:'Победителю турнира',lock:'Займите 1-е место в турнире',frameN:'Победитель турнира'},
 en:{name:'Evening tournament',free:'free',days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  toStart:'Starts in',cd:['days','hours','min'],join:'Join',signed:'You are signed up',cancel:'Cancel sign-up',count:'Signed up: {n}',bell:'The bot will remind you at {t}',
  prizes:'Prizes',frame:'Champion frame',thanks:'Everyone who plays {n} games',lastW:'Last winner',pts:'Points: {n}',games:'Games: {n}',
  how:'Rules',rules:['Quick games: 15 seconds a move. The server picks your opponent.','A win is 2 points, a draw 1. You keep playing after a loss.','Join any time until {t}.','At least {n} players are needed, otherwise it is cancelled.'],
  live:'On now',left:'{t} left',tiles:['place','points','games'],seek:'Finding an opponent',seekS:'The game starts by itself',gather:'Players are gathering',gatherS:'Starts when {n} are here',
  onBreak:'You are on a break',onBreakS:'Your points are kept',away:'You did not make the first move',awayS:'Still here? Keep playing',go:'Continue',pause:'Break',watch:'Watch',
  closing:'The last games are finishing',closingS:'Results by {t}',table:'Table · players: {n}',empty:'Nobody has played yet',enter:'Enter',players:'Signed up: {n}',
  points:'Points: +{n}',rating:'Rating',place:'Your place',next:'Next game',nextS:'The server picks your opponent',leave:'Leave the tournament',keep:'Your points are kept, you can come back until {t}',
  void:'The game does not count',voidMe:'You did not make the first move',voidOpp:'Your opponent did not move',late:'The tournament time was over, this game is not in the table',toTable:'Table',
  done:'Tournament finished',mine:'Your place: {n}',share:'Share the result',shareT:'My place in the Shashkist tournament: {n}! Shall we play together on Sunday?',nextT:'Next tournament',signUp:'Sign up',
  off:'Not enough players this time, the tournament did not take place',started:'The tournament has started',lockP:'For the tournament winner',lock:'Win the tournament',frameN:'Tournament winner'}};
let ttUzc=null;
const ttL=()=>TT[S.lang]||(S.lang==='uzc'?(ttUzc||=deep(TT.uz,cyrS)):S.lang==='kaa'?TT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?TT.ru:TT.en);
const ttF=(s,o)=>String(s).replace(/\{(\w)\}/g,(m,k)=>o&&o[k]!=null?o[k]:m);
const tt=(k,o)=>ttF(ttL()[k],o);
GI.pause=GI.pause||'<path d="M8.5 5.5v13M15.5 5.5v13"/>';

// st: the last tour.state; play: wants the next game; sent: what the server was told last; from: the tab to go back to
const TOUR={st:null,at:0,off:0,play:true,sent:'',watch:false,tour:false,end:null,cd:null,left:0,html:'',seenLast:0,phase:'',deep:/[?&]tab=tour\b/.test(location.search)};
const TOUR_NEXT=5,TOUR_RESULT_MS=12*3600e3,TOUR_REMIND_MS=15*60e3;
const tourOn=()=>NET.on&&!!TOUR.st?.enabled;
const tourNow=()=>Date.now()+TOUR.off;
const tourAt=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const tourDay=ms=>ttL().days[new Date(ms).getDay()]+', '+tourAt(ms);
const tourScr=()=>document.querySelector('.scr.on')?.id.slice(2)||'';
// plan: before the start; live: joining and new games; close: the last games are being finished
function tourPhase(){const s=TOUR.st,n=tourNow();return n<s.startsAt?'plan':n<s.joinUntil?'live':'close'}
const tourLeft=ms=>{const s=Math.max(0,Math.round(ms/1000));return (s/60|0)+':'+String(s%60).padStart(2,'0')};
function tourSpan(ms){const m=Math.max(0,Math.ceil(ms/6e4)),d=m/1440|0,h=(m%1440)/60|0,c=ttL().cd;return d?`${d} ${c[0]} ${h} ${c[1]}`:h?`${h} ${c[1]} ${m%60} ${c[2]}`:`${m} ${c[2]}`}

// ---- what the server is told: open screen, wants a game. Watching other games from the tournament keeps the seat
function tourSync(force,resume){if(!tourOn())return;const scr=tourScr(),inGame=!!NET.game&&!over;
 const on=!document.hidden&&(scr==='tour'||(scr==='watch'&&TOUR.watch))&&!inGame&&!TOUR.cd,play=on&&TOUR.play&&!!TOUR.st.joined,k=on+'|'+play;
 if(!force&&!resume&&k===TOUR.sent)return;
 if(!on&&!TOUR.sent.startsWith('true')){TOUR.sent=k;return}
 TOUR.sent=k;wsSend(resume?{type:'tour.here',on,play,resume:true}:{type:'tour.here',on,play})}
document.addEventListener('visibilitychange',()=>tourSync());
handle('hello',()=>{TOUR.sent='';wsSend({type:'tour.get'});if(TOUR.st)tourSync()});
// after every pairing the server forgets that we are ready
handle('game.state',m=>{if(m.you==null)return;if(!NET.game||NET.game.id!==m.gameId){TOUR.sent='';tourStopCd();if(m.tour)$('dlg').classList.remove('on')}TOUR.tour=!!m.tour});

handle('tour.state',m=>{const was=TOUR.st;TOUR.st=m;TOUR.at=Date.now();
 if(m.enabled){TOUR.off=m.serverNow-Date.now();if(m.paused)TOUR.play=false}
 tourNav();tourLast(was,m);tourHome();
 if(tourScr()==='tour'){if(m.enabled)tourPaint();else show('menu')}
 tourSync();
 if(TOUR.deep&&m.enabled){TOUR.deep=false;if(!liveGame()&&tourScr()==='menu')show('tour')}
 return true});
// the tournament we were in has just ended
function tourLast(was,m){const l=m.last;if(!l||!was?.enabled||was.last?.id===l.id)return;TOUR.play=true;TOUR.sent='';
 if(!l.joined)return;if(l.me?.prize)netRefresh();
 if(tourScr()!=='tour')toastG(l.status==='FINISHED'?tt('done'):tt('off'));else if(l.status==='FINISHED'&&l.me?.place<=3){sfx.win();confetti()}}

// ---- the tab exists only while the server runs tournaments
function tourNav(){const i=NAVI.findIndex(x=>x[0]==='tour'),on=tourOn();if(on===(i>=0))return;
 if(on)NAVI.splice(2,0,['tour','trophy','tourS']);else NAVI.splice(i,1);bnav(tourScr()||'menu')}

// ---- home card, between the daily gift and Play
(function(){const m=$('s-menu');if(!m)return;const d=document.createElement('div');d.id='tour3';d.className='tour3';d.hidden=true;m.append(d)})();
function tourHome(){const c=$('tour3');if(!c)return;c.hidden=!tourOn();if(c.hidden)return;const s=TOUR.st,p=tourPhase(),live=p!=='plan';
 const btn=live?`<button class="pri" data-tour="open">${esc(tt(p==='live'?'enter':'toTable'))}</button>`
  :s.joined?`<button class="tr3Ok" data-tour="open">${gi('check')}<span>${esc(tt('signed'))}</span></button>`:`<button class="pri" data-tour="join">${esc(tt('join'))}</button>`;
 c.classList.toggle('now',live);
 c.innerHTML=`<button class="t3a" data-tour="open">${gm('trophy')}<span class="x"><b>${esc(tt('name'))}</b><small>${live?`<i class="t3dot"></i>${esc(tt('live'))} · ${esc(tt('players',{n:s.count}))}`:esc(tourDay(s.startsAt)+' · '+tt('free'))}</small></span></button>`
  +`<div class="t3b"><span class="x"><small>${esc(live?tt('left',{t:''}).trim():tt('toStart'))}</small><b data-tcd="${live?'end':'span'}"></b></span>${btn}</div>`;tourTick()}

// ---- the Tournament screen
const tourAv=(p,c='')=>`<span class="av3 ${c}" data-tav="${+p.id}"></span>`;
const tourRow=p=>`<div class="lb${p.id===S.netId?' you':''}" data-pid="${+p.id}"><span class="n">${p.place<=3?`<span class="medD m${p.place}">${p.place}</span>`:+p.place}</span>${tourAv(p)}<span class="x"><b>${esc(noTag(p.name))}</b><small>${esc(tt('games',{n:p.games}))}</small></span><b class="tPt">${+p.points}</b></div>`;
const tourCoin=n=>`<b class="tCoin">${COIN_SVG}${(+n).toLocaleString('ru-RU')}</b>`;
function tourPrizes(){const s=TOUR.st;return `<div class="card tPrz"><div class="mut">${esc(tt('prizes'))}</div>`
 +s.prizes.map((n,i)=>`<div class="tr"><span class="medD m${i+1}">${i+1}</span><span class="x">${i?'':esc(tt('frame'))}</span>${tourCoin(n)}</div>`).join('')
 +`<div class="tr"><span class="tOk">${gi('check')}</span><span class="x">${esc(tt('thanks',{n:s.minGames}))}</span>${tourCoin(s.thanks)}</div></div>`}
function tourRules(){const s=TOUR.st,o={t:tourAt(s.joinUntil),n:s.minPlayers};return `<div class="card tRul"><div class="mut">${esc(tt('how'))}</div>${ttL().rules.map(x=>`<p>${esc(ttF(x,o))}</p>`).join('')}</div>`}
const tourJoinB=()=>`<button class="pri tBig" data-tour="join">${esc(tt('join'))}</button>`;

function tourPlanHtml(){const s=TOUR.st,l=s.last,w=l?.status==='FINISHED'&&l.table[0],c=ttL().cd;
 return `<h2>${esc(t('tourS'))}</h2>`
 +(l?.status==='CANCELLED'&&l.joined&&tourNow()-l.startsAt<TOUR_RESULT_MS?`<div class="card tOff">${esc(tt('off'))}</div>`:'')
 +`<div class="tHero"><small>${esc(tt('name')+' · '+tt('free'))}</small><div class="tWhen">${esc(tourDay(s.startsAt))}</div>
 <div class="tCd">${[0,1,2].map(i=>`<div><b data-tcd="${i}"></b><small>${esc(c[i])}</small></div>`).join('')}</div><small>${esc(tt('count',{n:s.count}))}</small></div>`
 +(s.joined?`<div class="tSigned">${gi('check')}<b>${esc(tt('signed'))}</b></div>`:tourJoinB())
 +(tourNow()<s.startsAt-TOUR_REMIND_MS&&S.reminders!==false?`<div class="tNote">${gi('bell')}<span>${esc(tt('bell',{t:tourAt(s.startsAt-TOUR_REMIND_MS)}))}</span></div>`:'')
 +tourPrizes()
 +(w?`<div class="card" data-pid="${+w.id}"><div class="mut">${esc(tt('lastW'))}</div><div class="bar tWin">${tourAv(w,'champ')}<span class="x"><b>${esc(noTag(w.name))}</b><small>${esc(tt('pts',{n:w.points})+' · '+tt('games',{n:w.games}))}</small></span>${gi('crown')}</div></div>`:'')
 +tourRules()+(s.joined?`<button class="tQuit" data-tour="leave">${esc(tt('cancel'))}</button>`:'')}

function tourLiveHtml(p){const s=TOUR.st,me=s.me;let mid='';
 const box=(ic,a,b,spin)=>`<div class="tNext"><div class="tRad${spin?' spin':''}">${gi(ic)}</div><div class="x"><b>${esc(a)}</b><small>${esc(b)}</small></div></div>`;
 if(p==='close')mid=box('hourglass',tt('closing'),tt('closingS',{t:tourAt(s.endsAt)}));
 else if(!s.joined)mid=tourJoinB();
 else{const wait=TOUR.play&&!s.paused;
  mid=(s.paused?box('pause',tt('away'),tt('awayS')):!wait?box('pause',tt('onBreak'),tt('onBreakS')):s.status==='RUNNING'?box('swords',tt('seek'),tt('seekS'),1):box('group',tt('gather'),tt('gatherS',{n:s.minPlayers}),1))
   +(wait?`<div class="tTwo"><button data-tour="pause">${gi('pause')}<span>${esc(tt('pause'))}</span></button><button data-tour="watch">${gi('eye')}<span>${esc(tt('watch'))}</span></button></div>`
    :`<button class="pri tBig" data-tour="go">${esc(tt('go'))}</button>`)}
 const tb=s.table||[],mine=me&&!tb.some(x=>x.id===S.netId)?tourRow({id:S.netId,name:S.name,place:me.place,points:me.points,games:me.games,photo:myPhoto()}):'';
 return `<div class="bar tTop"><h2 class="x">${esc(t('tourS'))}</h2><span class="tPill"><i class="t3dot"></i><span data-tcd="end"></span></span></div>`
 +(s.joined?`<div class="tThree">${[me?.place||'—',me?.points||0,me?.games||0].map((v,i)=>`<div><b>${v}</b><small>${esc(ttL().tiles[i])}</small></div>`).join('')}</div>`:'')
 +mid+`<div class="card tTab"><div class="mut">${esc(tt('table',{n:s.playing}))}</div>${tb.length?tb.map(tourRow).join('')+mine:`<p class="mut">${esc(tt('empty'))}</p>`}</div>`+(tb.length?'':tourPrizes()+tourRules())}

function tourDoneHtml(){const s=TOUR.st,l=s.last,tb=l.table,me=l.me;
 return `<h2>${esc(tt('done'))}</h2><div class="tPod">${[1,0,2].map(i=>{const p=tb[i];return p?`<div class="p${i+1}" data-pid="${+p.id}">${tourAv(p,'r'+(i+1))}<b>${esc(noTag(p.name))}</b><small>${esc(tt('pts',{n:p.points}))}</small><div class="st">${i+1}</div></div>`:'<div></div>'}).join('')}</div>`
 +(me?`<div class="card tMine"><b class="pl">${+me.place}</b><span class="x"><b>${esc(tt('mine',{n:me.place}))}</b><small>${esc(tt('pts',{n:me.points})+' · '+tt('games',{n:me.games}))}</small></span>${me.prize?`<b class="tCoin">${COIN_SVG}+${+me.prize}</b>`:''}</div>
 <button class="pri tBig" data-tour="share">${gi('send')}<span>${esc(tt('share'))}</span></button>`:'')
 +(tb.length>3?`<div class="card tTab">${tb.slice(3).map(tourRow).join('')}</div>`:'')
 +`<div class="card tNx">${gm('clock')}<span class="x"><b>${esc(tourDay(s.startsAt))}</b><small>${esc(tt('nextT')+' · '+tt('free'))}</small></span>${s.joined?`<span class="tYes">${gi('check')}${esc(tt('signed'))}</span>`:`<button data-tour="join">${esc(tt('signUp'))}</button>`}</div>`}

function tourPaint(){const box=$('tourBox');if(!box||!tourOn())return;const s=TOUR.st,p=tourPhase(),l=s.last;TOUR.phase=p;
 const done=p==='plan'&&l?.status==='FINISHED'&&l.joined&&l.table.length&&tourNow()-l.startsAt<TOUR_RESULT_MS;
 const h=done?tourDoneHtml():p==='plan'?tourPlanHtml():tourLiveHtml(p);
 // pushed every 2 seconds: the same table is not drawn again, photos do not blink and taps are not lost
 if(h!==TOUR.html||!box.firstChild){TOUR.html=h;box.innerHTML=h;
  const all=new Map([...(l?.table||[]),...(s.table||[])].map(x=>[x.id,x]));if(!all.has(S.netId))all.set(S.netId,{name:S.name,photo:myPhoto()});
  box.querySelectorAll('[data-tav]').forEach(e=>{const x=all.get(+e.dataset.tav);if(!x)return;avatarInto(e,x.photo,x.name);if(x.founder){e.dataset.frame='founder';fdName(e.parentElement.querySelector('.x b')||e.nextElementSibling,true)}})}
 tourTick()}
function tourTick(){if(!tourOn())return;const s=TOUR.st,n=tourNow(),to=s.startsAt-n,m=Math.max(0,Math.ceil(to/6e4)),v=[m/1440|0,(m%1440)/60|0,m%60];
 document.querySelectorAll('[data-tcd]').forEach(e=>{const k=e.dataset.tcd,x=k==='end'?(e.closest('.tour3')?tourLeft(s.endsAt-n):tt('left',{t:tourLeft(s.endsAt-n)})):k==='span'?tourSpan(to):String(v[+k]).padStart(2,'0');if(e.textContent!==x)e.textContent=x})}
setInterval(()=>{if(!tourOn()||document.hidden)return;const scr=tourScr();if(scr!=='tour'&&scr!=='menu'&&TOUR.phase!=='plan')return;
 const p=tourPhase();if(p!==TOUR.phase){const was=TOUR.phase;TOUR.phase=p;tourHome();if(scr==='tour')tourPaint();
  if(was==='plan'&&p==='live'&&TOUR.st.joined&&scr!=='tour'&&scr!=='game')toastG(tt('started'))}
 tourTick();
 // the screen gets news by itself; the home card asks once a minute while a tournament is on
 if(p!=='plan'&&Date.now()-TOUR.at>(scr==='tour'?15e3:60e3)){TOUR.at=Date.now();wsSend({type:'tour.get'})}},1000);

const _rTour=render;render=function(id){const r=_rTour(id);if(id==='tour')tourPaint();if(id==='menu')tourHome();return r};
const _shTour=show;show=function(id){if(id==='tour'&&!tourOn())id='menu';if(id!=='watch'&&id!=='tour')TOUR.watch=false;const r=_shTour(id);
 if(id==='tour'&&TOUR.sent.startsWith('true')===false)wsSend({type:'tour.get'});
 if(id==='menu'&&NET.on&&NET.ws&&Date.now()-TOUR.at>300e3){TOUR.at=Date.now();wsSend({type:'tour.get'})}
 tourSync();return r};
// "back" from watching returns to the tournament
const _wbTour=$('wBack').onclick;$('wBack').onclick=function(e){if(!W.id&&TOUR.watch){show('tour');return}return _wbTour.call(this,e)};

document.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(!b||!tourOn())return;const a=b.dataset.tour;
 if(a==='open')show('tour');
 else if(a==='join'){b.disabled=true;TOUR.play=true;vib('i','light');sfx.coin();wsSend({type:'tour.join'});if(tourPhase()!=='plan'&&tourScr()!=='tour')show('tour')}
 else if(a==='leave')wsSend({type:'tour.leave'});
 else if(a==='pause'){TOUR.play=false;tourSync();tourPaint()}
 else if(a==='go'){TOUR.play=true;TOUR.st.paused=false;tourSync(true,true);tourPaint()}
 else if(a==='watch'){TOUR.watch=true;show('watch')}
 else if(a==='share')shareLink(tt('shareT',{n:TOUR.st.last?.me?.place}))});

// ---- after a tournament game: points, place, and the next game in 5 seconds instead of rematch and ads
function tourStopCd(){clearInterval(TOUR.cd);TOUR.cd=null}
handle('game.end',m=>{TOUR.end=null;if(!TOUR.tour||!NET.game)return;TOUR.tour=false;m.card=null;
 TOUR.end={t:m.tour||null,d:m.summary?.ratingDelta|0};if(m.tour?.paused)TOUR.play=false});
const _finTour=finish;finish=function(res){const r=_finTour.apply(this,arguments);
 // 11-game-end-ads.js opens its dialog after 500 ms; ours takes its place in the same frame
 const x=TOUR.end;if(x&&NET.ending){x.res=res;setTimeout(()=>{if(TOUR.end===x)TOUR.end=null},900)}return r};
const _dgTour=dialog;dialog=function(...a){$('dlg').classList.remove('tEnd');const x=TOUR.end;
 if(!x?.res)return _dgTour(...a);TOUR.end=null;tourEndDialog(x)};
function tourEndDialog(x){const {t:p,res,d}=x,open=tourOn()&&tourPhase()==='live',go=()=>{tourStopCd();$('dlg').classList.remove('on');show('tour')};
 const next=open&&!(p&&p.void&&p.paused);TOUR.play=next?true:TOUR.play;
 const old=S.rating-d;
 let h=p&&p.void?`<h1 class="tT">${esc(tt('void'))}</h1><p class="mut">${esc(tt(p.paused?'voidMe':'voidOpp'))}</p>`
  :`<div class="endM">${endMedal(res)}</div><h1 class="tT">${esc({w:t('win'),l:t('loss'),d:t('drawN')}[res]||t('cancelled'))}</h1>`
   +(p?`<div class="tPlus${p.points?'':' z'}">${esc(tt('points',{n:p.points}))}</div>`:`<p class="mut">${esc(tt('late'))}</p>`)
   +`<p class="mut tRt">${esc(tt('rating'))} ${d?`${old} → <b>${S.rating}</b>`:S.rating}</p>`;
 if(p&&p.place)h+=`<div class="tMv"><small class="x">${esc(tt('place'))}</small>${p.was&&p.was!==p.place?`<b class="old">${+p.was}</b>${gi('play')}`:''}<b class="new">${+p.place}</b></div>`;
 if(next)h+=`<button type="button" class="tMv tCnt" id="tGo"><b id="tSec">${TOUR_NEXT}</b><span class="x"><b>${esc(tt('next'))}</b><small>${esc(tt('nextS'))}</small></span></button>`;
 const stop=()=>{tourStopCd();TOUR.play=false};
 _dgTour('','',h,next?[[tt('pause'),()=>{stop();show('tour')}],[tt('leave'),()=>{stop();show('menu')}]]
  :p&&p.paused&&open?[[tt('leave'),()=>show('menu')],[tt('go'),()=>{TOUR.play=true;TOUR.st.paused=false;show('tour');tourSync(true,true)},1]]
  :[[t('menu'),()=>show('menu')],[tt('toTable'),()=>show('tour'),1]]);
 $('dlg').classList.add('tEnd');if(!(p&&p.void))$('dlg').classList.add('endD','e'+(res==='c'?'l':res));
 if(next){$('dB').insertAdjacentHTML('beforeend',`<p class="mut tKeep">${esc(tt('keep',{t:tourAt(TOUR.st.joinUntil)}))}</p>`);$('tGo').onclick=go;
  let n=TOUR_NEXT;tourStopCd();TOUR.cd=setInterval(()=>{const e=$('tSec');
   if(!e||!$('dlg').classList.contains('on')){tourStopCd();if(tourScr()==='game')show('tour');return} // another dialog (a challenge) took its place
   if(--n<=0)go();else e.textContent=n},1000)}}
Object.assign(window.__shkTest||{},{tour:{T:TOUR,profile:p=>applyProfile(p),online:ws=>{NET.on=true;NET.ws=ws},phase:tourPhase}}); // test hook
