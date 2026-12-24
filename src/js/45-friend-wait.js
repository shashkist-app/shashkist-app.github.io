// ---------- friends who miss each other: wait for the host of a game link, and tell an inviter that a friend is here
const FW={uz:['Do\'stingiz kutilmoqda','{n} ilovaga qaytishi bilan o\'yin boshlanadi.','Do\'stingiz keldi','{n} taklifingiz bilan kirdi va hozir onlayn. O\'yinga chaqirasizmi?','Keyinroq','Chaqirish'],
 ru:['Ждём друга','Игра начнётся, как только {n} вернётся в приложение.','Ваш друг пришёл','{n} — по вашему приглашению, сейчас онлайн. Вызвать на партию?','Позже','Вызвать'],
 en:['Waiting for your friend','The game starts as soon as {n} is back in the app.','Your friend is here','{n} joined with your invite and is online now. Challenge them?','Later','Challenge']};
const fw=(i,n)=>(FW[S.lang]||(S.lang==='uzc'?deep(FW.uz,cyrS):S.lang==='kaa'?FW.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FW.ru:FW.en))[i].replace('{n}',()=>n||'');
let fwOpen=false,fwCode=null;
handle('friend.waiting',m=>{dialog('⏳',fw(0),`<p class="mut">${esc(fw(1,m.name))}</p>`,[[ft(4),()=>{fwOpen=false;wsSend({type:'friend.leave'})}]]);fwOpen=true;fwCode=m.code;return true});
// the connection dropped while waiting: the server forgot us, so take the place again
handle('hello',m=>{if(fwOpen&&fwCode&&!m.activeGame)wsSend({type:'friend.join',code:fwCode})});
// the link ran out or the host cancelled: close the waiting window (15-friend-link.js shows the reason)
handle('friend.failed',()=>{if(fwOpen)$('dlg').classList.remove('on');fwOpen=false});
handle('game.state',()=>{fwOpen=false});
handle('friend.arrived',m=>{if(NET.game&&!over)return true;vib('n','success');
 if($('dlg').classList.contains('on')){toastG('🤝 '+fw(2)+': '+m.name);return true} // never replace a window the player is using
 dialog('🤝',fw(2),`<p class="mut">${esc(fw(3,m.name))}</p>`,[[fw(4),()=>{}],[fw(5),()=>wsSend({type:'challenge.send',to:+m.id}),1]]);return true});
Object.assign(window.__shkTest||{},{sendTo:a=>{NET.ws={readyState:1,send:x=>a.push(JSON.parse(x))}}}); // test hook
