// ---------- Telegram photos in the lists: rating, players online, live games, the offered opponent, own seat in a game.
// The server sends the address with the list (null when the player has none or hides it), so there is no request per player.
const LPH={ok:new Set(),bad:new Set()};
/** Lays the photo over the letter. The letter stays when the photo is missing, blocked or still loading. */
function photoOver(el,url){if(!el||!photoOk(url)||LPH.bad.has(url)||el.querySelector('img'))return;
 const im=document.createElement('img'),seen=LPH.ok.has(url);im.className='lph';im.alt='';im.referrerPolicy='no-referrer';
 // lists are redrawn every few seconds: a photo already seen is shown at once, without a blink of the letter
 im.loading=seen?'eager':'lazy';im.decoding=seen?'sync':'async';if(seen)el.classList.add('hasPh');
 im.onload=()=>{LPH.ok.add(url);el.classList.add('hasPh')};
 im.onerror=()=>{LPH.bad.add(url);LPH.ok.delete(url);el.classList.remove('hasPh');im.remove()};
 im.src=url;el.appendChild(im)}
const _rPh=render;render=function(id){const r=_rPh(id);if(NET.on)avatarInto($('gMav'),myPhoto(),S.name); // every render writes the letter back
 if(id==='rating'&&NET.on){
  (NET.top||[]).forEach(p=>p.photo&&document.querySelectorAll(`#lead [data-pid="${+p.id}"] .av3,#ldPod [data-pid="${+p.id}"] .av3`).forEach(a=>photoOver(a,p.photo)));
  photoOver(document.querySelector('#ldMe .av3'),myPhoto())}
 return r};
const _plPh=playersList;playersList=function(m){const r=_plPh(m);m.players.forEach(p=>p.photo&&photoOver(document.querySelector(`#plList .av[data-pid="${+p.id}"]`),p.photo));return r};
const _wlPh=watchList;watchList=function(g){_wlPh(g);if(W.id)return;g.forEach(q=>{if(!q.whitePhoto&&!q.blackPhoto)return;
 const a=document.querySelectorAll(`#wList [data-w="${q.id}"] .av3`);photoOver(a[0],q.whitePhoto);photoOver(a[1],q.blackPhoto)})};
after('mm.found',m=>avatarInto($('oav'),m.opponent.photo,m.opponent.name));
Object.assign(window.__shkTest||{},{photos:LPH}); // test hook
