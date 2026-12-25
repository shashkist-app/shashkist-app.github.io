// ---------- "Storiga" after a win or draw: one sheet to post the picture to a Telegram or an Instagram Story.
// Telegram shows a tappable link only in Premium members' Stories. Instagram takes no link from a web page at all, so
// the link is copied and three steps explain how to add it as a sticker. Both links credit the sharer as inviter.
const STT={
 uz:{title:"Storisga joylash",tg:"Telegram storis",tgS:"Rasm tayyor holda ochiladi",ig:"Instagram storis",igS:"Rasm va havola tayyorlab beriladi",save:"Rasmni saqlash",saveS:"Keyin istalgan joyga joylaysiz",
  cancel:"Bekor qilish",back:"Orqaga",copied:"Havolangiz nusxalandi",copy:"Havolani nusxalash uchun bosing",go:"Instagramga o'tish",link:"Meni yeng-chi!",fail:"Rasm tayyor bo'lmadi, qayta urinib ko'ring",again:"Yana bir marta bosing",
  steps:[["Instagramni tanlang","Ochilgan ro'yxatdan Instagram, keyin Storis"],["Stiker qo'shing","Yuqoridagi stiker belgisi, keyin «Havola» (Link)"],["Havolani qo'ying","Bosib turing va «Qo'yish» ni tanlang. Tayyor!"]]},
 ru:{title:"Поделиться в истории",tg:"История Telegram",tgS:"Откроется готовая картинка",ig:"История Instagram",igS:"Подготовим картинку и ссылку",save:"Сохранить картинку",saveS:"Потом выложите её где угодно",
  cancel:"Отмена",back:"Назад",copied:"Ваша ссылка скопирована",copy:"Нажмите, чтобы скопировать ссылку",go:"Перейти в Instagram",link:"Обыграй меня!",fail:"Картинка не готова, попробуйте ещё раз",again:"Нажмите ещё раз",
  steps:[["Выберите Instagram","В открывшемся списке: Instagram, затем «История»"],["Добавьте стикер","Значок стикера сверху, затем «Ссылка»"],["Вставьте ссылку","Удерживайте и нажмите «Вставить». Готово!"]]},
 en:{title:"Post to a Story",tg:"Telegram Story",tgS:"Opens with the picture ready",ig:"Instagram Story",igS:"We prepare the picture and the link",save:"Save the picture",saveS:"Then post it anywhere",
  cancel:"Cancel",back:"Back",copied:"Your link is copied",copy:"Tap to copy the link",go:"Go to Instagram",link:"Beat me!",fail:"The picture is not ready, try again",again:"Tap once more",
  steps:[["Choose Instagram","In the list that opens: Instagram, then Story"],["Add a sticker","The sticker icon at the top, then Link"],["Paste the link","Press and hold, then Paste. Done!"]]}};
const stt=k=>(STT[S.lang]||(S.lang==='uzc'?deep(STT.uz,cyrS):S.lang==='kaa'?STT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?STT.ru:STT.en))[k];
GI.insta='<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.4 7.6h.01"/>';
GI.chev='<path d="M9 5l7 7-7 7"/>';GI.down='<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 20h14"/>';
const STY={p:null,file:null,gid:null};
const canTgStory=()=>twaAt('7.8')&&typeof twa().shareToStory==='function';
// Instagram Stories are posted from a phone; on a computer the picture is saved instead
function onPhone(){const pl=twa()?.platform;if(pl&&pl!=='unknown')return /^(android|android_x|ios)$/.test(pl);return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)}
const canSendFile=()=>{try{return !!STY.file&&typeof navigator.share==='function'&&(!navigator.canShare||navigator.canShare({files:[STY.file]}))}catch(_){return false}};

function openStory(){if(!SHR.gid)return;const gid=SHR.gid;
 if(STY.gid!==gid){Object.assign(STY,{gid,p:null,file:null})}
 let o=$('stySh');if(!o){o=document.createElement('div');o.id='stySh';o.innerHTML='<div class="in" role="dialog" aria-modal="true"></div>';document.body.append(o);
  o.addEventListener('click',onStyTap)}
 paintStory();o.classList.add('on');loadStory(gid)}
function closeStory(){$('stySh')?.classList.remove('on')}
// the link and the picture are fetched as the sheet opens: the phone's share list must open straight from the tap
function loadStory(gid){if(STY.load&&STY.loadGid===gid)return STY.load;STY.loadGid=gid;
 return STY.load=prepShare().then(async p=>{if(STY.gid!==gid)return;STY.p=p;const im=$('styImg');if(im)im.src=p.story;
  // its own address (dl=1): a copy cached by <img> has no permission header and could not be read here
  if(onPhone())try{const r=await fetch(p.story+'&dl=1');if(!r.ok)throw 0;const b=await r.blob();if(STY.gid===gid)STY.file=new File([b],'shashkist.jpg',{type:'image/jpeg'})}catch(_){}
 }).catch(()=>{if(STY.gid===gid)toastG(stt('fail'))}).finally(()=>{if(!STY.file||!STY.p)STY.load=null})}

const styRow=(id,ic,k)=>`<button type="button" class="styR" id="${id}"><span class="styM">${gi(ic)}</span><span class="x"><b>${esc(stt(k))}</b><small>${esc(stt(k+'S'))}</small></span>${gi('chev')}</button>`;
function paintStory(){const b=$('stySh').firstElementChild;
 b.innerHTML=`<i class="gr"></i><h2>${esc(stt('title'))}</h2><div class="styP"><img id="styImg" alt=""></div>`
  +(canTgStory()?styRow('styTg','send','tg'):'')+(onPhone()?styRow('styIg','insta','ig'):styRow('stySv','down','save'))
  +`<button type="button" class="styC" id="styX">${esc(stt('cancel'))}</button>`;
 if(STY.p)$('styImg').src=STY.p.story}
const igLink=()=>STY.p?.linkIg||STY.p?.link||refLink();
function paintInsta(ok){const b=$('stySh').firstElementChild;
 b.innerHTML=`<i class="gr"></i><h2>${esc(stt('ig'))}</h2><button type="button" class="styL${ok?' ok':''}" id="styCp">${ok?gi('check'):''}<span class="x"><b>${esc(stt(ok?'copied':'copy'))}</b><small>${esc(igLink().replace('https://',''))}</small></span>${gi('copy')}</button>`
  +stt('steps').map(([a,c],i)=>`<div class="styS"><i>${i+1}</i><span class="x"><b>${esc(a)}</b><small>${esc(c)}</small></span></div>`).join('')
  +`<button type="button" class="styG" id="styGo">${gi('insta')}<span>${esc(stt('go'))}</span></button><button type="button" class="styC" id="styBk">${esc(stt('back'))}</button>`}
async function copyText(s){try{await navigator.clipboard.writeText(s);return true}catch(_){}
 const a=document.createElement('textarea');a.value=s;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();
 let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}

async function onStyTap(e){const hit=q=>e.target.closest(q);
 if(e.target.id==='stySh'||hit('#styX'))return closeStory();
 if(hit('#styBk'))return paintStory();
 if(hit('#styTg')){if(!STY.p)await loadStory(STY.gid);if(STY.p)postTgStory();return}
 if(hit('#styIg')){if(!STY.p)await loadStory(STY.gid);if(STY.p)paintInsta(await copyText(igLink()));return}
 if(hit('#styCp'))return paintInsta(await copyText(igLink()));
 if(hit('#styGo'))return sendInsta();
 if(hit('#stySv')){if(!STY.p)await loadStory(STY.gid);if(STY.p)savePic()}}
function postTgStory(){const w=twa(),p=STY.p,premium=!!w.initDataUnsafe?.user?.is_premium,at='@ShashkistGameBot';
 let text=String(p.text||'').slice(0,200);
 // without Premium the picture and the caption name the bot instead of a link
 if(!premium&&text.length+at.length<200)text+='\n'+at;
 const o={text};if(premium)o.widget_link={url:p.linkTg||p.link,name:stt('link')};
 closeStory();w.shareToStory(p.story,o)}
async function sendInsta(){if(!STY.file)await loadStory(STY.gid);
 if(!canSendFile())return STY.p&&savePic();
 // only the file: with a text or address next to it Instagram may drop out of the phone's list
 try{await navigator.share({files:[STY.file]});closeStory()}
 catch(e){if(e?.name==='NotAllowedError')toastG(stt('again'));else if(e?.name!=='AbortError')savePic()}}
function savePic(){const u=STY.p.story+'&dl=1',w=twa();
 if(twaAt('8.0')&&typeof w.downloadFile==='function')try{w.downloadFile({url:u,file_name:'shashkist.jpg'});return}catch(_){}
 try{if(w?.openLink&&w.initData)w.openLink(u);else window.open(u,'_blank')}catch(_){}}
shareStory=openStory; // the button under the win picture (43-retention.js) opens the sheet
const _shSty=show;show=function(id){closeStory();return _shSty(id)};
Object.assign(window.__shkTest||{},{story:{st:STY,tap:sendInsta}}); // test hook
