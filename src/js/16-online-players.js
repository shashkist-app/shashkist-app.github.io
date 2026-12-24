// ------------------------------------------------------------ online players & direct challenge (online only)
const PT={uz:['Onlayn o\'yinchilar','Hozir onlayn: ','Hozircha boshqa hech kim onlayn emas','Chaqirish','o\'ynayapti','Sizni o\'yinga chaqiryapti','Qabul','Rad etish','Taklif yuborildi — javob kutilmoqda','Taklif rad etildi','Javob bo\'lmadi','O\'yinchi hozir band','Reytingingizga yaqin o\'yinchilar birinchi turadi'],
 ru:['Игроки онлайн','Сейчас онлайн: ','Пока больше никого нет онлайн','Вызвать','играет','Вызывает вас на партию','Принять','Отклонить','Вызов отправлен — ждём ответа','Вызов отклонён','Нет ответа','Игрок сейчас занят','Сначала игроки близкие по рейтингу'],
 en:['Players online','Online now: ','Nobody else is online yet','Challenge','playing','Challenges you to a game','Accept','Decline','Challenge sent — waiting for an answer','Challenge declined','No answer','The player is busy right now','Players close to your rating come first']};
const pt=i=>(PT[S.lang]||(S.lang==='uzc'?deep(PT.uz,cyrS):S.lang==='kaa'?PT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PT.ru:PT.en))[i];
$('playersBtnT').textContent=pt(0);
const PL={timer:null};
function playersOpen(){$('plTitle').textContent='🟢 '+pt(0);$('plHint').textContent=pt(12);$('plList').innerHTML='…';wsSend({type:'players.online'});
 clearInterval(PL.timer);PL.timer=setInterval(()=>{if($('s-players').classList.contains('on'))wsSend({type:'players.online'});else clearInterval(PL.timer)},8000)}
function playerRow(p){
 if(p.bot)return`<div class="pr bot"><div class="av">🤖</div><div class="x"><div>${esc(p.name)} <span class="mut">· ${cpStyle(p.style)}</span></div><div class="mut">⭐ ${p.rating} · ${cpT(0)}</div></div><span class="two"><button class="go" data-ch="${p.id}">⚔️ ${pt(3)}</button><button class="go bz" data-ch="${p.id}" data-bz="1">⚡ 15s</button></span></div>`;
 return`<div class="pr"><div class="av" data-pid="${+p.id}">${esc((p.name||'?')[0].toUpperCase())}</div><div class="x" data-pid="${+p.id}"><div>${p.flag||''} ${esc(p.name)}</div><div class="mut">⭐ ${p.rating} · ${league(p.rating)}${p.idle?` · 💤 ${cpIdle()}`:''}</div></div>${p.playing?`<span class="busy">🎮 ${pt(4)}</span>`:`<button data-ch="${p.id}">⚔️ ${pt(3)}</button>`}</div>`}
function playersList(m){const humans=m.players.filter(p=>!p.bot).length;$('plTitle').textContent='🟢 '+pt(0)+' · '+m.total;
 $('plList').innerHTML=(humans?'':`<p class="mut" style="padding:6px 4px">${cpT(1)}</p>`)+m.players.map(playerRow).join('')}
$('plList').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b)return;b.disabled=true;wsSend(b.dataset.bz?{type:'challenge.send',to:+b.dataset.ch,blitz:true}:{type:'challenge.send',to:+b.dataset.ch})});
function challengeIncoming(m){vib('n','success');try{sfx.found()}catch(_){}
 dialog('⚔️',(m.from.flag||'')+' '+m.from.name,`<p class="mut">${pt(5)} · ⭐ ${m.from.rating}</p>`,
  [[pt(7),()=>wsSend({type:'challenge.answer',id:m.id,accept:false})],[pt(6),()=>wsSend({type:'challenge.answer',id:m.id,accept:true}),1]])}
const _show3=show;show=function(id){_show3(id);if(id==='players')playersOpen();if(id==='menu'&&$('playersBtnT'))$('playersBtnT').textContent=pt(0)};
const refreshPlayers=()=>{if($('s-players').classList.contains('on'))wsSend({type:'players.online'})};
handle('players.online',m=>{playersList(m);return true});
handle('challenge.incoming',m=>{challengeIncoming(m);return true});
handle('challenge.sent',()=>{toastG('⚔️ '+pt(8));return true});
handle('challenge.declined',()=>{toastG('😅 '+pt(9));refreshPlayers();return true});
handle('challenge.expired',()=>{toastG('⌛ '+pt(10));refreshPlayers();return true});
handle('challenge.failed',m=>{toastG('⚠️ '+(m.code==='BUSY'?pt(11):pt(10)));$('dlg').classList.remove('on');return true});
