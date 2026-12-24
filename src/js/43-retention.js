// ---------- bringing players back: share a won or drawn game as a picture (drawn by the server from its own
// record), post it to a Story, and the "bot reminders" switch in the profile. Texts are in uz/ru/en here.
const RTT={
 uz:{share:"Ulashish",story:"Storiga",sent:"Yuborildi",noShare:"Rasm tayyor bo'lmadi, havola yuborildi",remT:"Bot eslatmalari",remS:"Kunlik sovg'a va qaytish eslatmalari"},
 ru:{share:"Поделиться",story:"В историю",sent:"Отправлено",noShare:"Картинка не готова, отправили ссылку",remT:"Напоминания бота",remS:"Ежедневный подарок и напоминания вернуться"},
 en:{share:"Share",story:"To Story",sent:"Sent",noShare:"The picture was not ready, the link was shared",remT:"Bot reminders",remS:"Daily gift and come-back reminders"}};
function rtt(k){return (RTT[S.lang]||(S.lang==='uzc'?deep(RTT.uz,cyrS):S.lang==='kaa'?RTT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?RTT.ru:RTT.en))[k]||RTT.en[k]}
if(typeof GI!=='undefined'){
 GI.bell=GI.bell||'<path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 004 0"/>';
 GI.story=GI.story||'<circle cx="12" cy="12" r="9" stroke-dasharray="3 2.2"/><path d="M12 8v8M8 12h8"/>'}
const SHR={card:null,gid:null,prep:null,busy:false};
const twa=()=>window.Telegram?.WebApp;
const twaAt=v=>{const w=twa();return !!(w&&typeof w.isVersionAtLeast==='function'&&w.isVersionAtLeast(v))};
// the server sends the picture's address with the end of a won or drawn game
handle('game.end',m=>{SHR.card=m.card||null;SHR.gid=m.card?m.gameId:null;SHR.prep=null});

const _finRet=finish;finish=function(res,why){
 const online=typeof NET!=='undefined'&&NET.on&&NET.ending&&NET.game&&SHR.card&&SHR.gid===NET.game.id;
 const r=_finRet.apply(this,arguments);
 if(online&&(res==='w'||res==='d'))setTimeout(()=>shareRow(SHR.card),540);
 return r};

// win/draw dialog: the server's picture, then [Share][To Story] in place of the old link-only Share button
function shareRow(card){if(!$('dlg').classList.contains('on')||$('shr'))return;
 const img=$('card');if(img&&card)img.src=card;
 const canStory=twaAt('7.8')&&typeof twa().shareToStory==='function';
 const row=`<div class="shr" id="shr"><button type="button" class="pri" id="shrM">${gi('send')}<span>${esc(rtt('share'))}</span></button>`
  +(canStory?`<button type="button" id="shrS">${gi('story')}<span>${esc(rtt('story'))}</span></button>`:'')+'</div>';
 if(img)img.insertAdjacentHTML('afterend',row);else $('dB').insertAdjacentHTML('afterbegin',row);
 const bs=[...$('dBtns').children];
 bs.find(b=>b.textContent===t('share'))?.remove();
 // one gold button per dialog: Share leads, "Again" sits with Menu and Rematch
 bs.find(b=>b.textContent===t('again'))?.classList.remove('pri')}

function prepShare(){if(SHR.prep)return SHR.prep;
 SHR.prep=api('/share/prepare',{gameId:SHR.gid}).catch(e=>{SHR.prep=null;throw e});return SHR.prep}
// the link as text, the old way: used when Telegram is too old or refused the prepared message
function shareLink(text,link){const url='https://t.me/share/url?url='+encodeURIComponent(link||refLink())+'&text='+encodeURIComponent(text||t('shareTxt'));
 try{const w=twa();if(w?.openTelegramLink)w.openTelegramLink(url);else window.open(url,'_blank')}catch(_){}}
function shareMsg(){if(SHR.busy||!SHR.gid)return;SHR.busy=true;
 prepShare().then(p=>{const w=twa();
  if(p.id&&twaAt('8.0')&&typeof w.shareMessage==='function'){w.shareMessage(p.id,ok=>{if(ok)toastG(rtt('sent'))});return}
  shareLink(p.text,p.link)})
 .catch(()=>{toastG(rtt('noShare'));shareLink()})
 .finally(()=>{SHR.busy=false})}
function shareStory(){if(SHR.busy||!SHR.gid)return;SHR.busy=true;
 prepShare().then(p=>{const w=twa();if(p.story&&w?.shareToStory)w.shareToStory(p.story,{text:String(p.text||'').slice(0,200)})})
 .catch(()=>toastG(rtt('noShare'))).finally(()=>{SHR.busy=false})}
document.addEventListener('click',e=>{if(e.target.closest('#shrM'))shareMsg();else if(e.target.closest('#shrS'))shareStory()});

// ---- profile: the reminders switch, and the player's time zone so the bot never writes at night
const _apRet=applyProfile;applyProfile=function(p){_apRet(p);S.reminders=p.reminders!==false;paintRem();sendTz()};
function paintRem(){const c=$('remOn');if(!c)return;c.checked=S.reminders!==false;$('remT').textContent=rtt('remT');$('remS').textContent=rtt('remS')}
function sendTz(){let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
 if(!tz||!NET.on)return;let was='';try{was=localStorage.getItem('shk_tz')||''}catch(_){}
 if(was===tz)return;try{localStorage.setItem('shk_tz',tz)}catch(_){}
 api('/me/settings',{tz}).catch(()=>{try{localStorage.removeItem('shk_tz')}catch(_){}})}
$('remOn')&&($('remOn').onchange=e=>{S.reminders=e.target.checked;api('/me/settings',{reminders:S.reminders}).catch(netErr)});
const _shRet=show;show=function(id){const r=_shRet(id);if(id==='profile')setTimeout(paintRem,0);return r};
Object.assign(window.__shkTest||{},{retention:{row:shareRow,shr:SHR,msg:shareMsg,story:shareStory,rtt,profile:p=>applyProfile(p)}}); // test hook
