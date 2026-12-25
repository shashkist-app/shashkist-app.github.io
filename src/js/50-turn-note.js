// ------------------------------------------------------------ whose turn it is: a note under the clock of the active player
// "Thinking", "Your turn", "Must capture" or "No connection". Same for the computer, online and friend games;
// spectators see it on the seat that is to move.
const TN={ // thinking, your turn, must capture, opponent lost connection
 uz:['O\'ylayapti','Navbat sizda','Urish shart','Aloqa uzildi'],
 kaa:['Oylanıp atır','Gezek sizde','Urıw shárt','Baylanıs úzildi'],
 ru:['Думает','Ваш ход','Нужно бить','Нет связи'],
 kk:['Ойланып жатыр','Кезек сізде','Ұру міндетті','Байланыс үзілді'],
 ky:['Ойлонуп жатат','Кезек сизде','Уруу керек','Байланыш үзүлдү'],
 tg:['Фикр мекунад','Навбати шумо','Задан ҳатмист','Алоқа канда шуд'],
 tk:['Oýlanýar','Nobat sizde','Urmak hökman','Baglanyşyk ýok'],
 az:['Düşünür','Növbə sizdə','Vurmaq şərtdir','Əlaqə kəsildi'],
 en:['Thinking','Your turn','Must capture','Offline'],
 fa:['در حال فکر','نوبت شما','زدن اجباری','اتصال قطع شد'],
 ps:['فکر کوي','ستاسو وار','وهل لازم دي','اړیکه پرې شوه'],
 ug:['ئويلاۋاتىدۇ','نۆۋەت سىزدە','يېيىش شەرت','ئالاقە ئۈزۈلدى']};
TN.uzc=deep(TN.uz,cyrS);
const tn=i=>(TN[S.lang]||TN.en)[i];
const DOTS='<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
const GO='<svg class="gi go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
// written only when it changes: the clock repaints every second and must not restart the dots
const noteSet=(el,html)=>{if(el&&el._h!==html){el._h=html;el.innerHTML=html}};

let tnSince=0,tnMine=null,tnOff=false; // when the opponent began to think; whose turn was painted last; were they offline
const LONG_WAIT=3000; // a quick reply needs no signal: the player is still looking at the board
function paintTurn(){if(!B)return;const live=!over,mine=turn===1,off=awayLeft!==null&&live;
 const my=live&&mine,op=live&&!mine;
 $('pMe').classList.toggle('turn',my);$('pOpp').classList.toggle('turn',op);
 $('pMe').classList.toggle('idle',op);$('pOpp').classList.toggle('idle',my&&!off);$('pOpp').classList.toggle('off',off);
 noteSet($('nMe'),my?(legal?.[0]?.cap.length?gi('target')+tn(2):GO+tn(1)):'');
 noteSet($('nOpp'),off?tn(3):op?tn(0)+DOTS:'');
 if(off){$('tOpp').innerHTML=gi('clock')+awayLeft;$('gOaw').textContent=aw()}
 else if(tnOff)$('tOpp').innerHTML=op?gi('clock')+left:'';
 tnOff=off;
 if(!live){tnMine=null;return}
 if(tnMine===mine)return;
 if(mine&&tnMine===false&&Date.now()-tnSince>=LONG_WAIT)turnSignal();
 if(!mine)tnSince=Date.now();
 tnMine=mine}
/** A soft two-note bell (silent when the game sound is off) and a light vibration: the opponent has moved at last. */
function turnSignal(){bell(784,.12,.05);bell(1046,.26,.05);vib('n','success')}

const _tkTn=tick;tick=function(){const r=_tkTn();paintTurn();return r};
const _drTn=draw;draw=function(){const r=_drTn.apply(this,arguments);if(over)paintTurn();return r};
const _fnTn=finish;finish=function(){const r=_fnTn.apply(this,arguments);paintTurn();return r};
const _ngTn=newGame;newGame=function(){tnMine=null;return _ngTn.apply(this,arguments)};

// spectators
const _wsTn=watchState;watchState=function(m){const r=_wsTn(m);if(r)paintWatch(m.result&&m.result!=='ONGOING'?null:m.turn);return r};
function paintWatch(side){[['wTurn','WHITE'],['wTurnB','BLACK']].forEach(([id,s])=>{const on=side===s;noteSet($(id),on?tn(0)+DOTS:'');$(id).parentElement.classList.toggle('turn',on)})}
handle('watch.end',m=>{if(W.id===m.gameId)paintWatch(null)});
Object.assign(window.__shkTest||{},{turnNote:{texts:TN,lang:l=>{S.lang=l;paintTurn()},onSignal:f=>{turnSignal=f},ago:ms=>{tnSince-=ms}}}); // test hook
