// ------------------------------------------------------------ player cards with Telegram photos (online)
const PCT={uz:['Reyting','O\'yinlar','G\'alaba','Eng uzun seriya','Oxirgi o\'yinlar','O\'rin','Chaqirish','Yopish','Rasmimni boshqalarga ko\'rsatma','Telegram rasmingiz o\'rniga ismingiz harfi chiqadi','Hali o\'ynamagan','Daraja'],
 ru:['Рейтинг','Игры','Побед','Лучшая серия','Последние игры','Место','Вызвать','Закрыть','Не показывать моё фото','Вместо фото из Telegram будет буква имени','Ещё не играл','Уровень'],
 en:['Rating','Games','Win rate','Best streak','Recent games','Rank','Challenge','Close','Hide my photo from others','Others will see your initial instead of your Telegram photo','No games yet','Level']};
const pc=i=>(PCT[S.lang]||(S.lang==='uzc'?deep(PCT.uz,cyrS):S.lang==='kaa'?PCT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PCT.ru:PCT.en))[i];
// photo -> <img>, falls back to the first letter if missing or blocked; built with DOM APIs, no HTML from data
const photoOk=u=>/^https:\/\/([a-z0-9-]+\.)*(t\.me|telegram\.org)\//i.test(u||'');
function avatarInto(el,photo,name){if(!el)return;el.textContent=initialOf(name);el._ph=photo; // a slow photo of the previous player must not land here
 if(!photoOk(photo))return;
 const im=new Image();im.alt='';im.referrerPolicy='no-referrer';im.decoding='async';
 im.onload=()=>{if(el._ph!==photo)return;el.textContent='';el.appendChild(im)};im.src=photo}
function playerCard(id){if(!NET.on||!id)return;
 if(id===S.netId)return show('profile');
 api('/players/'+id).then(p=>{
  const on=(PL.last||[]).find(x=>x.id===id),canCh=on&&!on.playing&&!(NET.game&&!over);
  const OUT={WIN:'✅',LOSS:'❌',DRAW:'➖'};
  dialog('','',`<div class="pc"><div class="av" id="pcAv"></div><h2 id="pcNm" style="margin:0">${p.flag||''} ${esc(p.displayName)}${p.premium?' 👑':''}</h2>
   <div class="lg">⭐ ${p.rating} · ${esc(league(p.rating))}</div><div class="mut">${pc(11)} ${p.level}${p.rank?` · ${pc(5)} #${p.rank}`:''}</div>
   <div class="gr"><div><b>${p.games}</b><span class="mut">${pc(1)}</span></div><div><b>${p.winRate}%</b><span class="mut">${pc(2)}</span></div><div><b>${p.maxStreak}</b><span class="mut">${pc(3)}</span></div></div>
   <div class="mut">${pc(4)}</div><div class="lst">${p.last.length?p.last.map(o=>OUT[o]||'').join(''):`<span class="mut" style="font-size:14px">${pc(10)}</span>`}</div></div>`,
   canCh?[[pc(7),()=>{}],['⚔️ '+pc(6),()=>challengeSend(id),1]]:[[pc(7),()=>{},1]]);
  avatarInto($('pcAv'),p.photo,p.name);founderCard(p)}).catch(netErr)}
document.addEventListener('click',e=>{const el=e.target.closest('[data-pid]');if(!el||e.target.closest('button'))return;playerCard(+el.dataset.pid)});
// remember the online list so the card knows whether "Challenge" makes sense
const _pl=playersList;playersList=function(m){PL.last=m.players;return _pl(m)};
// opponent in a live game: tap the avatar or name
const _ns=netState;netState=function(m){const first=!NET.game||NET.game.id!==m.gameId;_ns(m);const o=m.you==='WHITE'?m.black:m.white;if(!o)return;
 NET.oppId=o.bot?null:o.id;
 // once per game: the new-game render resets the avatar to a letter, then the photo replaces it
 if(first&&NET.oppId)api('/players/'+o.id).then(p=>{if(NET.oppId===o.id)avatarInto($('gOav'),p.photo,p.name)}).catch(()=>{})};
['gOav','gOnm'].forEach(k=>$(k)&&$(k).addEventListener('click',()=>{if(NET.on&&NET.oppId)playerCard(NET.oppId)}));
// own photo on the menu and profile + the hide switch
const _ap=applyProfile;applyProfile=function(p){_ap(p);S.photo=p.photo||null;S.hidePhoto=!!p.hidePhoto;paintMe()};
function paintMe(){if(!NET.on)return;const ph=window.Telegram?.WebApp?.initDataUnsafe?.user?.photo_url||S.photo;
 ['av','av2'].forEach(k=>avatarInto($(k),ph,S.name));
 if($('hidePh')){$('hidePh').checked=!!S.hidePhoto;$('hidePhT').textContent=pc(8);$('hidePhS').textContent=pc(9)}}
const _sh4=show;show=function(id){const r=_sh4(id);if(id==='menu'||id==='profile')setTimeout(paintMe,0);return r};
$('hidePh')&&($('hidePh').onchange=e=>{S.hidePhoto=e.target.checked;api('/me/settings',{hidePhoto:S.hidePhoto}).catch(netErr)});
