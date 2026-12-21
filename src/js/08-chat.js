// ---------- chat
function say(s,me){const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=s;const sm=document.createElement('small');sm.textContent=me?S.name:opp.name.split('#')[0];d.append(sm);$('msgs').append(d);$('msgs').scrollTop=1e5;snd(me?700:500,.05)}
// ---------- sticker packs: pack i is shop item "stickers:i" (the server checks the player owns it)
// each pack lands on the board with its own move; Premium flies in and leaves gold sparks
const STK_FX=['pop','pop','pop','pop','pop','fly','snow','shake','slam'];
let stkPack=null;
const packOwned=i=>S.ownS.includes(i)||(STKP[i]?.p<0&&!!S.prem);
const packOf=s=>STKP.findIndex(q=>q.l.includes(s));
function stickerPop(s,me){if(!me&&S.chatMute)return;const i=packOf(s),d=document.createElement('div');
 d.className='stkPop '+(me?'me':'op')+' fx-'+(STK_FX[i]||'pop');d.textContent=s;d.setAttribute('aria-hidden','true');d.dataset.keepEmoji='';
 document.querySelector('.bw')?.append(d);setTimeout(()=>d.remove(),2200);try{vib('l')}catch(_){}}
function renderStickers(){if(stkPack==null||!STKP[stkPack])stkPack=Math.max(0,S.ownS.find(i=>STKP[i])??0);
 $('stkTabs').innerHTML=STKP.map((q,i)=>`<button data-sp2="${i}" class="${i===stkPack?'on':''}${packOwned(i)?'':' lock'}" aria-label="${esc(nm(q.n))}">${q.l[0]}${q.nw?'<i></i>':''}</button>`).join('');
 const q=STKP[stkPack];$('stkName').textContent=nm(q.n);$('stkOwn').textContent=packOwned(stkPack)?chT('owned'):'';
 if(packOwned(stkPack)){$('stk').innerHTML=q.l.map(s=>`<button data-s="${s}" aria-label="sticker">${s}</button>`).join('');$('stkPromo').hidden=true}
 else{$('stk').innerHTML='';$('stkPromo').hidden=false;$('stkPv').textContent=q.l.slice(0,4).join('');$('stkPT').textContent=nm(q.n)+(q.nw?' · '+chT('newB'):'');
  $('stkPS').textContent=chT('packS').replace('{n}',q.l.length);$('stkPB').textContent=q.p<0?'Premium':'🪙 '+q.p}}
$('stkTabs').onclick=e=>{const b=e.target.closest('[data-sp2]');if(b){stkPack=+b.dataset.sp2;renderStickers()}};
$('stkPB').onclick=()=>{const q=STKP[stkPack];closeSheets?.();if(q.p<0){show('pay');return}stab=3;show('shop')};
function sendSticker(s){say(s,true);stickerPop(s,true);
 if(typeof NET!=='undefined'&&NET.game){wsSend({type:'chat.sticker',code:s});return}
 task(3);if(!opp.bot&&Math.random()<.5)setTimeout(()=>{const r=OPP_STK[Math.random()*9|0];say(r,false)},900)}
$('stk').onclick=e=>{const b=e.target.closest('[data-s]');if(b)sendSticker(b.dataset.s)};
// a sticker, phrase or emote from the opponent
function stickerIn(code){if(S.chatMute||chatHidden())return;if(EMOTES.includes(code)){emotePop(code,false);return}
 if(packOf(code)>=0){say(code,false);stickerPop(code,false);return}
 const tx=phrText(code);if(tx)say(tx.slice(0,60),false)}
