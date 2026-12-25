// ============================================================ ONLINE MODE (backend)
// Active only when window.SHASHKIST_API is set and the page runs inside Telegram. Otherwise the offline prototype stays as is.
const API_URL=(window.SHASHKIST_API||'').replace(/\/$/,'');
// Inside Telegram we sign in with initData; on the website with a saved Telegram Login Widget payload (36-web-login.js).
const IN_TG=!!(window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData);
function webLoginSaved(){try{const w=JSON.parse(localStorage.getItem('shk_web')||'null');return w&&Date.now()/1000-w.auth_date<23*3600?w:null}catch(e){return null}}
const NET={booting:!!(API_URL&&(IN_TG||webLoginSaved())),on:false,token:null,ws:null,game:null,pending:[],retry:500};
const LVL=['EASY','MEDIUM','HARD','MASTER','MERCILESS','LEGEND'];
const flagOf=cc=>cc&&cc.length===2?String.fromCodePoint(...[...cc.toUpperCase()].map(ch=>0x1F1E6+ch.charCodeAt(0)-65)):'';
async function api(path,body){const r=await fetch(API_URL+'/api'+path,{method:body?'POST':'GET',headers:Object.assign({'Content-Type':'application/json'},NET.token?{Authorization:'Bearer '+NET.token}:{}),body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||String(r.status)),{code:j.error||r.status,status:r.status});return j}
function netErr(e){const c=e&&e.code;if(c==='NO_COINS')dialog('🪙',t('noCoins'),'',[['OK',()=>{}]]);else if(c==='PREMIUM_ONLY')show('pay');else toastG('⚠️ '+(c||'Error'))}
function applyProfile(p){Object.assign(S,{name:p.name,tag:p.tag,rating:p.rating,coins:p.coins,w:p.wins,l:p.losses,d:p.draws,games:p.games,streak:p.streak,maxStreak:p.maxStreak,xp:p.xp,prem:p.premium,ls:p.loginStreak,invN:p.invited,invActive:p.invitedActive||0,refRule:p.referral,netId:p.id,country:p.country,showOpp:p.showOppStyle,founder:!!p.founder});
 S.day=p.dailyClaimed?today():(S.day===today()?'':S.day);
 S.tasks={d:today(),v:p.tasks.progress,got:p.tasks.claimed.map(x=>x?1:0)};
 const own=k=>p.owned.filter(c=>c.startsWith(k+':')).map(c=>+c.split(':')[1]),eq=k=>+String(p.equipped[k]||(k+':0')).split(':')[1];
 S.owned=own('board');S.ownP=own('piece');S.ownC=own('crown');S.ownS=own('stickers');S.ownE=own('effect');
 S.skin=eq('board');S.pskin=eq('piece');S.crown=eq('crown');S.efx=eq('effect');
 if(p.lang&&L[p.lang])S.lang=p.lang;save();const cur=document.querySelector('.scr.on')?.id.slice(2)||'menu';if(cur!=='game')render(cur)}
function netRefresh(){return api('/me').then(applyProfile).catch(()=>{})}
function netBuy(code,price){api('/shop/buy',{code}).then(p=>{if(price>0){sfx.coin();confetti()}applyProfile(p)}).catch(netErr)}
function netFeedback(){api('/feedback').then(list=>{S.fb=list.map(f=>({type:['IDEA','COMPLAINT','BUG'].indexOf(f.kind),text:f.text,st:{NEW:'new',ACCEPTED:'ok',REJECTED:'no',DONE:'done'}[f.status]||'new'}));save();if($('s-fb').classList.contains('on'))render('fb')}).catch(()=>{})}
// Close code 4000 = the server gave this account's connection to another window (a second tab, the website,
// a Telegram app left open in the background). Reconnecting on our own would kick that window, which would kick
// us back, forever: both boards would reload every second. So we wait until this window is used again.
const WS_REPLACED=4000;
function connectWs(){if(!NET.token||NET.ws)return;NET.replaced=false;const ws=new WebSocket(API_URL.replace(/^http/,'ws')+'/ws?token='+encodeURIComponent(NET.token));NET.ws=ws;
 ws.onopen=()=>{NET.retry=500;
  // a queued move is safe to send: the position cannot change while it is our turn, and the server rejects it otherwise
  NET.pending.splice(0).forEach(x=>ws.send(x))};
 ws.onmessage=e=>{if(NET.ws!==ws)return;let m;try{m=JSON.parse(e.data)}catch(_){return}try{onNet(m)}catch(err){console.error(err)}};
 ws.onclose=e=>{if(NET.ws!==ws)return;NET.ws=null;if(!NET.on)return;
  if(e&&e.code===WS_REPLACED){NET.replaced=true;toastG('📱 '+wsT());return}
  setTimeout(connectWs,NET.retry);NET.retry=Math.min(8000,NET.retry*2)}}
const WST={uz:'O\'yin boshqa oynada ochildi',ru:'Игра открыта в другом окне',en:'The game is open in another window'};
const wsT=()=>WST[S.lang]||(S.lang==='uzc'?deep(WST.uz,cyrS):S.lang==='kaa'?WST.uz:['kk','ky','tg','tk','az'].includes(S.lang)?WST.ru:WST.en);
function wsSend(o){const x=JSON.stringify(o);if(NET.ws&&NET.ws.readyState===1)NET.ws.send(x);else{NET.pending.push(x);connectWs()}}
// back in this window (or the phone woke up): connect now instead of waiting for the back-off timer
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NET.on&&!NET.ws)connectWs()});
setInterval(()=>{if(NET.ws&&NET.ws.readyState===1)NET.ws.send('{"type":"ping"}')},20000);
const flipped=()=>NET.game&&NET.game.you==='BLACK';
const tBoard=b=>flipped()?b.slice().reverse().map(r=>r.slice().reverse().map(v=>-v)):b.map(r=>r.slice());
const tSq=([r,c])=>flipped()?[7-r,7-c]:[r,c];
const sameBoard=(a,b)=>!!a&&a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
function netOpp(m){const o=m.you==='WHITE'?m.black:m.white,ix=c=>+String(c||':0').split(':')[1]||0;
 return{name:o.bot?(o.persona?'🤖 '+o.name:t('vsBot')):noTag(o.name),flag:o.flag||'',rating:o.rating,bot:o.bot,persona:!!o.persona,lvl:o.bot?Math.max(0,LVL.indexOf(o.botLevel)):undefined,ps:ix(o.pieces),cr:ix(o.crown)}}
function netBot(i){opp=null;wsSend({type:'mm.join',bot:LVL[i]})}
function onNet(m){switch(m.type){
 case 'hello':if(!m.activeGame&&NET.game&&!over){NET.game=null}break;
 case 'mm.waiting':break;
 case 'mm.found':{clearInterval(sIv);opp={name:noTag(m.opponent.name),flag:m.opponent.flag||'',rating:m.opponent.rating};NET.prop=m.id;$('searching').hidden=true;$('found').hidden=false;
  $('oav').textContent=initialOf(opp.name);$('onm').textContent=opp.name;$('ort').textContent=opp.rating;$('oflag').textContent=opp.flag+' '+league(opp.rating);
  $('ochance').textContent=t('chance')+': '+Math.round(100/(1+10**((opp.rating-S.rating)/400)))+'%';vib('n','success');sfx.found();
  let a=m.acceptSeconds||10;$('accT').textContent=a;clearInterval(accIv);accIv=setInterval(()=>{$('accT').textContent=Math.max(0,--a);if(a<=0)clearInterval(accIv)},1000);break}
 case 'mm.failed':clearInterval(accIv);if(m.requeued&&$('s-search').classList.contains('on')){$('found').hidden=true;$('searching').hidden=false}else if($('s-search').classList.contains('on'))startSearch();break;
 case 'game.state':netState(m);break;
 case 'game.end':netEnd(m);break;
 case 'draw.offered':dialog('🤝',t('offered'),'',[[t('no'),()=>wsSend({type:'game.draw.answer',accept:false})],[t('yes'),()=>wsSend({type:'game.draw.answer',accept:true}),1]]);break;
 case 'draw.declined':say('😅',false);toast(t('refused'));break;
 // opponent.away / opponent.back: see 26-heartbeat-away.js
 case 'chat.sticker':stickerIn(String(m.data));break;
 case 'error':if(m.code!=='ILLEGAL_MOVE')console.warn('server:',m.code);break}}

// ---- message bus
// Features subscribe to server messages here instead of wrapping onNet:
//   handle('type', m => { ...; return true })  -> fully handled, nothing else runs
//   handle('type', m => { ... })               -> side effect only, the next handler and the core switch still run
//   after('type',  m => { ... })               -> runs after everything else (e.g. refresh the profile after game.end)
// Handlers registered later run first, so a feature can override older behaviour.
const NET_BEFORE={},NET_AFTER={};
function handle(type,fn){(NET_BEFORE[type]||=[]).unshift(fn)}
function after(type,fn){(NET_AFTER[type]||=[]).push(fn)}
const coreNet=onNet;
onNet=function(m){
 for(const fn of NET_BEFORE[m.type]||[])if(fn(m)===true)return;
 coreNet(m);
 for(const fn of NET_AFTER[m.type]||[])fn(m)};

function netState(m){const first=!NET.game||NET.game.id!==m.gameId;
 // never change the board in the middle of an animation: the animation would paint its old frames over it
 if(!first&&animating){NET.later=m;clearTimeout(NET.laterT);NET.laterT=setTimeout(function wait(){if(animating){NET.laterT=setTimeout(wait,80);return}const x=NET.later;NET.later=null;if(x)netState(x)},80);return}
 if(!first&&m.moveNo<NET.seen)return; // an older state that arrived late
 NET.seen=m.moveNo;clearTimeout(NET.ackT);
 NET.deadline=Date.now()+(m.deadline?m.deadline-m.serverNow:0);
 // the same position again (reconnect, a spectator joined): keep the player's selection, only refresh the clock
 if(!first&&m.result==='ONGOING'&&m.moveNo===moveNo&&(m.turn===NET.game.you)===(turn===1)&&sameBoard(B,tBoard(m.board))){tick();return}
 if(first){NET.game={id:m.gameId,you:m.you};NET.seen=m.moveNo;opp=netOpp(m);stopSearch();show('game');newGame();
  // tell the player their colour: white always moves first
  const CT={uz:['Siz oqsiz — birinchi yurasiz','Siz qorasiz — oq birinchi yuradi'],ru:['Вы белые — ходите первым','Вы чёрные — первыми ходят белые'],en:['You are white — you move first','You are black — white moves first']};
  const ct=CT[S.lang]||(S.lang==='uzc'?deep(CT.uz,cyrS):S.lang==='kaa'?CT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?CT.ru:CT.en);
  toastG((m.you==='WHITE'?'⚪ ':'⚫ ')+ct[m.you==='WHITE'?0:1])}
 const nb=tBoard(m.board),mine=m.turn===m.you,lm=m.lastMove?m.lastMove.map(tSq):null,before=B;
 if(!first&&lm&&mine&&m.moveNo>moveNo&&!animating){const mv=moves(before,-1).find(x=>x.path.length===lm.length&&x.path.every((q,i)=>q[0]===lm[i][0]&&q[1]===lm[i][1]));
  if(mv){animating=true;clearInterval(timer);playSeq(before,mv,()=>{animating=false;if(mv.cap.length)capW+=mv.cap.length;else sfx.move(-1);netApply(m,nb,lm)});return}}
 netApply(m,nb,lm)}
function netApply(m,nb,lm){B=nb;moveNo=m.moveNo;turn=m.turn===NET.game.you?1:-1;if(lm){last=[lm[0].join(),lm.at(-1).join()]}sel=partial=null;
 if(m.result!=='ONGOING'){draw();return}startTurn()}
function netEnd(m){if(!NET.game)return;const s=m.summary||{};NET.ending=true;clearInterval(oppIv);$('oppBar')?.remove();
 const mine=NET.game.you==='WHITE'?'WHITE_WINS':'BLACK_WINS',byRes=m.result==='DRAW'?'d':m.result===mine?'w':m.result&&m.result!=='ONGOING'&&m.reason!=='CANCELLED'?'l':'c';
 const res=s.outcome==='WIN'?'w':s.outcome==='LOSS'?'l':s.outcome==='DRAW'?'d':s.outcome==='CANCELLED'?'c':byRes,W=res==='w';
 const why={RESIGN:W?'oppResigned':'resigned',TIMEOUT:W?'oppTime':'time',AWAY:W?'oppAway':'away',CANCELLED:'first',NO_PIECES:W?'oppNone':'meNone',NO_MOVES:W?'oppNoMoves':'noMoves',ONE_KING_EACH:'kings',NO_PROGRESS:'stall',AGREED:'agreed'}[m.reason]||'agreed';
 NET.sum=s;finish(res,why);NET.ending=false;NET.sum=null;NET.game=null;netRefresh()}
// --- overrides of the offline flow
const _startTurn=startTurn;startTurn=function(){if(!NET.game)return _startTurn();legal=over?[]:moves(B,turn);draw();if(turn===1&&legal[0]&&legal[0].cap.length)toast(t('mustCap'));clearInterval(timer);tick();timer=setInterval(tick,1000)};
const _tick=tick;tick=function(){if(!NET.game)return _tick();left=Math.max(0,Math.round((NET.deadline-Date.now())/1000));$('tMe').innerHTML=turn===1?gi('clock')+left:'';$('tOpp').innerHTML=turn===-1?gi('clock')+left:'';
 [$('tMe'),$('tOpp')].forEach(e=>e.classList.toggle('low',left<=10));$('pMe').classList.toggle('turn',turn===1);$('pOpp').classList.toggle('turn',turn===-1);if(turn===1&&left<=5&&left>0)sfx.tick()};
const _doMove=doMove;doMove=function(m){if(!NET.game)return _doMove(m);if(turn!==1||over)return;wsSend({type:'game.move',path:m.path.map(tSq)});_doMove(m);
 // the board already shows our move; if the server does not confirm it soon, ask for the real position
 clearTimeout(NET.ackT);NET.ackT=setTimeout(()=>{if(NET.game&&!over)wsSend({type:'game.sync'})},4000)};
const _finish=finish;finish=function(res,why){if(NET.game&&!NET.ending)return;if(NET.sum){S.rating-=0}return _finish(res,why)};
const _startSearch=startSearch;startSearch=function(){if(!NET.on)return _startSearch();stopSearch();$('searching').hidden=false;$('found').hidden=true;$('rng').textContent='±100';
 $('onl').textContent='—';let s=0;$('secs').textContent=fmtS(0);sIv=setInterval(()=>{$('secs').textContent=fmtS(++s);if(s%2===0)sfx.ping();if(s===2)$('rng').textContent='±150';if(s===6)$('rng').textContent='±250'},1000);sfx.ping();wsSend(NET.blitz?{type:'mm.join',blitz:true}:{type:'mm.join'})};
$('cancelS').onclick=()=>{if(NET.on)wsSend({type:'mm.leave'});stopSearch();show('menu')};
$('acc').onclick=()=>{if(!NET.on){stopSearch();show('game');newGame();return}clearInterval(accIv);wsSend({type:'mm.answer',id:NET.prop,accept:true});$('accT').textContent='…'};
$('decl').onclick=()=>{if(!NET.on)return startSearch();wsSend({type:'mm.answer',id:NET.prop,accept:false});startSearch()};
$('resB').onclick=()=>!over&&dialog('🏳',t('resignQ'),`<p class="mut">${t('resignS')}</p>`,[[t('no'),()=>{}],[t('yes'),()=>NET.game?wsSend({type:'game.resign'}):finish('l','resigned'),1]]);
const _drawB=$('drawB').onclick;$('drawB').onclick=()=>{if(!NET.game)return _drawB();if(over||moveNo<2)return;say('🤝',true);toast(t('offered'));wsSend({type:'game.draw.offer'})};
// stickers online: sendSticker (08-chat.js) sends them over the socket
const _adB=$('adB').onclick;$('adB').onclick=()=>{if(!NET.on)return _adB();
 // AdsGram rewarded video. The coins are granted by the server when AdsGram calls our reward URL,
 // so the client only shows the ad and then refreshes the balance.
 if(!adsReady(ADS_CFG.reward)){toastG(mt('adsNo'));return}
 adsShow(ADS_CFG.reward).then(ok=>{if(ok){sfx.coin();toastG('+50 🪙');setTimeout(netRefresh,2000);setTimeout(netRefresh,6000)}else if(ADS_STATE.off)toastG(mt('adsNo'))})};
const _shPay=$('shPay').onclick;$('shPay').onclick=()=>{if(!NET.on)return _shPay();if(!shBuy)return;const product=shBuy.prem?'premium':['coins_500','coins_1200','coins_3000','coins_7000'][PACKS.indexOf(shBuy.pk)];
 $('shPay').disabled=true;api('/pay/invoice',{product}).then(r=>{$('sheet').classList.remove('on');$('shPay').disabled=false;
  tg.openInvoice(r.link,st=>{if(st==='paid'){sfx.win();confetti();toastG('✅ '+t('payOk'));setTimeout(netRefresh,1500);setTimeout(netRefresh,5000)}})}).catch(e=>{$('shPay').disabled=false;netErr(e)})};
const _show=show;show=function(id){if(NET.on&&id==='bot'){dialog('BOT',t('lvlQ'),'',t('lv').map((x,i)=>[x,()=>{S.botLv=i;save();netBot(i)},i===(S.botLv??0)]).concat([[t('back'),()=>{}]]),1);return}if(NET.on&&id==='fb')netFeedback();return _show(id)};
function netBadge(){const n=$('protoNote');if(n)n.textContent=NET.on?'🟢 Server: ulangan':'⚪ Oflayn rejim — natijalar saqlanmaydi'}
const _render=render;render=function(id){_render(id);if(NET.on||NET.failed)netBadge();if(NET.on&&id==='profile'&&!NET.histBusy)netHistory()};
// server history mapped to the prototype's {o: opponent, d: rating change, r: w|l|d}
function netHistory(){NET.histBusy=1;api('/me/games').then(list=>{NET.hist=list.map(g=>({o:g.vsBot?'◉ '+t('vsBot')+' · '+g.opponent:noTag(g.opponent),d:g.delta,r:g.outcome==='WIN'?'w':g.outcome==='LOSS'?'l':'d'}));NET.histBusy=0;if($('s-profile').classList.contains('on'))_render('profile')}).catch(()=>NET.histBusy=0)}
// ---- signing in. One lost request must not leave the player in the offline demo: a temporary failure (no network,
// no answer, server restarting) is tried again, first behind the splash and then quietly in the background.
const AUTH_TIMEOUT=10000,AUTH_BOOT_TRIES=3,AUTH_LATER={ms:5000,max:60000,timer:null,on:false,busy:false,ready:null};
const authTemporary=e=>!e.status||e.status>=500||e.status===429;
function netAuth(){let to;const p=IN_TG?api('/auth',{initData:Telegram.WebApp.initData}):api('/auth/widget',webLoginSaved());
 return Promise.race([p,new Promise((_,no)=>{to=setTimeout(()=>no(new Error('timeout')),AUTH_TIMEOUT)})]).finally(()=>clearTimeout(to))}
function goOnline(r){NET.token=r.token;NET.on=true;NET.failed=false;delete S.active;
 ['protoAdminBtn','shDemo','shBal'].forEach(id=>{const e=$(id);if(e)e.hidden=true});
 document.body.classList.add('online');applyProfile(r.profile);connectWs();if(NET.pendingJoin){wsSend({type:'friend.join',code:NET.pendingJoin});NET.pendingJoin=null}}
async function netInit(){if(!NET.booting)return;
 try{let r;
  for(let i=1;!r;i++)try{r=await netAuth()}catch(e){if(!authTemporary(e)||i>=AUTH_BOOT_TRIES)throw Object.assign(e,{auth:true});await new Promise(z=>setTimeout(z,i*1000))}
  goOnline(r)}
 catch(e){NET.failed=true;const again=e.auth&&authTemporary(e);if(!IN_TG&&!again)try{localStorage.removeItem('shk_web')}catch(_){}
  console.warn('Shashkist: offline mode',e);toastG('⚠️ Server bilan aloqa yo\'q — oflayn rejim ('+(e&&(e.code||e.message)||'?')+')');if(again)authLater()}
 finally{NET.booting=false;netBadge()}}
// never switch in the middle of an offline game, a search or an open dialog
const offlineBusy=()=>$('s-game').classList.contains('on')&&!over||$('s-search').classList.contains('on')||$('dlg').classList.contains('on');
function authLater(){AUTH_LATER.on=true;clearTimeout(AUTH_LATER.timer);AUTH_LATER.timer=setTimeout(authAgain,AUTH_LATER.ms)}
async function authAgain(){const A=AUTH_LATER;if(NET.on||!A.on||A.busy)return;clearTimeout(A.timer);
 if(document.hidden)return; // visibilitychange below brings us back
 if(offlineBusy()){authLater();return}
 A.busy=true;
 try{A.ready=A.ready||await netAuth();if(offlineBusy()){A.busy=false;authLater();return}
  const r=A.ready;A.ready=null;goOnline(r);netBadge();toastG('🟢 '+okT())}
 catch(e){if(!NET.on&&authTemporary(e)){A.ms=Math.min(A.max,A.ms*2);authLater()}else A.on=false}
 A.busy=false}
const OKT={uz:'Server bilan aloqa tiklandi',ru:'Связь с сервером восстановлена',en:'Connected to the server again'};
const okT=()=>OKT[S.lang]||(S.lang==='uzc'?deep(OKT.uz,cyrS):S.lang==='kaa'?OKT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?OKT.ru:OKT.en);
addEventListener('online',authAgain);document.addEventListener('visibilitychange',()=>{if(!document.hidden)authAgain()});
// the splash (#boot) stays until we know whether we are online, at most 8 s
function bootDone(){const b=$('boot');if(!b||b.classList.contains('out'))return;b.classList.add('out');setTimeout(()=>b.remove(),450)}
setTimeout(bootDone,8000);
netInit().finally(bootDone);
