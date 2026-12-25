// ------------------------------------------------------------ online players & direct challenge (online only)
const PT={uz:['Onlayn o\'yinchilar','Hozir onlayn: ','Hozircha boshqa hech kim onlayn emas','Chaqirish','o\'ynayapti','Sizni o\'yinga chaqiryapti','Qabul','Rad etish','Taklif yuborildi — javob kutilmoqda','Taklif rad etildi','Javob bo\'lmadi','O\'yinchi hozir band','Reytingingizga yaqin o\'yinchilar birinchi turadi'],
 ru:['Игроки онлайн','Сейчас онлайн: ','Пока больше никого нет онлайн','Вызвать','играет','Вызывает вас на партию','Принять','Отклонить','Вызов отправлен — ждём ответа','Вызов отклонён','Нет ответа','Игрок сейчас занят','Сначала игроки близкие по рейтингу'],
 en:['Players online','Online now: ','Nobody else is online yet','Challenge','playing','Challenges you to a game','Accept','Decline','Challenge sent — waiting for an answer','Challenge declined','No answer','The player is busy right now','Players close to your rating come first']};
const pt=i=>(PT[S.lang]||(S.lang==='uzc'?deep(PT.uz,cyrS):S.lang==='kaa'?PT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PT.ru:PT.en))[i];
$('playersBtnT').textContent=pt(0);
const PL={list:null};
// an outgoing challenge: the button says "waiting" from the tap until an answer, and silence is never left unexplained
const CLGT={uz:['Kutilmoqda','Server javob bermadi, qayta bosib ko\'ring'],ru:['Ждём ответа','Сервер не ответил, попробуйте ещё раз'],en:['Waiting','No answer from the server, try again']};
const clgT=i=>(CLGT[S.lang]||(S.lang==='uzc'?deep(CLGT.uz,cyrS):S.lang==='kaa'?CLGT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?CLGT.ru:CLGT.en))[i];
const CLG={to:null,timer:null,ackMs:5000};
function clgPaint(){document.querySelectorAll('#plList [data-ch]').forEach(b=>{const w=+b.dataset.ch===CLG.to;if(b.disabled===w)return;b.disabled=w;if(!b.classList.contains('go')){b.textContent='⚔️ '+(w?clgT(0):pt(3))}})}
function clgDone(){clearTimeout(CLG.timer);if(CLG.to===null)return;CLG.to=null;clgPaint()}
function challengeSend(to,blitz){
 // a game left through the home button is still running: the server would only repeat its position, which changes nothing here
 if(NET.game&&!over){show('game');toastG(ogT());return}
 clearTimeout(CLG.timer);CLG.to=to;clgPaint();
 wsSend(blitz?{type:'challenge.send',to,blitz:true}:{type:'challenge.send',to});
 // no reply at all: the connection is dead although the browser still calls it open, so take a new one
 CLG.timer=setTimeout(()=>{clgDone();toastG('⚠️ '+clgT(1));const ws=NET.ws;NET.ws=null;try{ws&&ws.close()}catch(_){}connectWs()},CLG.ackMs)}
function playersOpen(){$('plTitle').textContent='🟢 '+pt(0);$('plHint').textContent=pt(12);$('plList').innerHTML='…';connectWs();liveAsk()}
function playerRow(p){
 if(p.bot)return`<div class="pr bot"><div class="av">🤖</div><div class="x"><div>${esc(p.name)} <span class="mut">· ${cpStyle(p.style)}</span></div><div class="mut">⭐ ${p.rating} · ${cpT(0)}</div></div><span class="two"><button class="go" data-ch="${p.id}">⚔️ ${pt(3)}</button><button class="go bz" data-ch="${p.id}" data-bz="1">⚡ 15s</button></span></div>`;
 return`<div class="pr"><div class="av" data-pid="${+p.id}">${esc(initialOf(p.name))}</div><div class="x" data-pid="${+p.id}"><div>${p.flag||''} ${esc(noTag(p.name))}</div><div class="mut">⭐ ${p.rating} · ${league(p.rating)}${p.idle?` · 💤 ${cpIdle()}`:''}</div></div>${p.playing?`<span class="busy">🎮 ${pt(4)}</span>`:`<button data-ch="${p.id}"${CLG.to===p.id?' disabled':''}>⚔️ ${CLG.to===p.id?clgT(0):pt(3)}</button>`}</div>`}
function playersList(m){const humans=m.players.filter(p=>!p.bot).length;$('plTitle').textContent='🟢 '+pt(0)+' · '+m.total;
 $('plList').innerHTML=(humans?'':`<p class="mut" style="padding:6px 4px">${cpT(1)}</p>`)+m.players.map(playerRow).join('')}
$('plList').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b)return;challengeSend(+b.dataset.ch,!!b.dataset.bz)});
function challengeIncoming(m){vib('n','success');try{sfx.found()}catch(_){}
 dialog('⚔️',(m.from.flag||'')+' '+noTag(m.from.name),`<p class="mut">${pt(5)} · ⭐ ${m.from.rating}</p>`,
  [[pt(7),()=>wsSend({type:'challenge.answer',id:m.id,accept:false})],[pt(6),()=>wsSend({type:'challenge.answer',id:m.id,accept:true}),1]])}
const _show3=show;show=function(id){_show3(id);if(id==='players')playersOpen();if(id==='menu'&&$('playersBtnT'))$('playersBtnT').textContent=pt(0)};
const refreshPlayers=()=>{if($('s-players').classList.contains('on'))liveAsk()};
const playersDraw=()=>liveDraw(()=>playersList(PL.list));
handle('players.online',m=>{liveGot(m);PL.list=m;playersDraw();return true});
// the same order as on the server: closest rating first, the computer players stay at the end
handle('players.changed',m=>{if(!PL.list)return true;const near=PL.list.near,far=p=>Math.abs(p.rating-near),bots=PL.list.players.filter(p=>p.bot);
 PL.list={...PL.list,total:m.total,players:liveMerge(PL.list.players.filter(p=>!p.bot),m).sort((a,b)=>far(a)-far(b)||a.id-b.id).concat(bots)};playersDraw();return true});
handle('challenge.incoming',m=>{challengeIncoming(m);return true});
handle('challenge.sent',m=>{clearTimeout(CLG.timer);
 // the server says nothing when the other player disconnects, so stop waiting a little after the challenge runs out
 CLG.timer=setTimeout(()=>{clgDone();toastG('⌛ '+pt(10));refreshPlayers()},((+m.ttlSeconds||30)+3)*1000);toastG('⚔️ '+pt(8));return true});
handle('challenge.declined',()=>{clgDone();toastG('😅 '+pt(9));refreshPlayers();return true});
handle('challenge.expired',()=>{clgDone();toastG('⌛ '+pt(10));refreshPlayers();return true});
handle('challenge.failed',m=>{clgDone();toastG('⚠️ '+(m.code==='BUSY'?pt(11):pt(10)));$('dlg').classList.remove('on');return true});
handle('game.state',()=>{clgDone()});
