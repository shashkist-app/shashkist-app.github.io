// ---------- money, part 1: "watch an ad to double this game's coins", one ad between games for players without
// Premium, and Premium as a monthly Stars subscription. The server decides every amount; this file shows and asks.
const INTER_EVERY=3;      // an ad after every 3rd finished online game (never with Premium)
const MT={
 uz:{x2t:"Tangani 2 baravar qiling",x2s:"Qisqa video ko'ring va yana +{c} tanga oling",x2b:"Ko'rish va +{c} olish",x2l:"Bugun yana {n} ta video ko'rsa bo'ladi",
  x2ok:"+{c} tanga qo'shildi",x2no:"Video ko'rsatilmadi, keyinroq urinib ko'ring",adsNo:"Video hozircha mavjud emas",month:"Oylik obuna",perM:"/ oyiga",sub:"Obuna bo'lish",subT:"Premium · oylik obuna",
  note:"Har 30 kunda avtomatik uzayadi. Telegram'da istalgan payt bekor qilasiz.",b1:"O'yinlar orasida reklama yo'q",b2:"Premium doska, dona, toj, effekt va stikerlar",
  b3:"Har g'alabada 1.5 baravar tanga",b4:"Faqat Premium'ga oltin ramka",on:"Premium faol",next:"Keyingi to'lov: {d}",ends:"Tugaydi: {d}",
  cancel:"Bekor qilish",resume:"Qayta yoqish",cancelQ:"Premium uzaytirilmasinmi?",cancelS:"Premium {d} gacha qoladi, keyin to'lov olinmaydi.",resumed:"Premium yana har oy uzayadi"},
 ru:{x2t:"Удвойте монеты",x2s:"Посмотрите короткое видео и получите ещё +{c} монет",x2b:"Смотреть и получить +{c}",x2l:"Сегодня можно посмотреть ещё {n}",
  x2ok:"+{c} монет добавлено",x2no:"Видео не показано, попробуйте позже",adsNo:"Видео пока недоступно",month:"Подписка на месяц",perM:"/ в месяц",sub:"Оформить подписку",subT:"Premium · подписка на месяц",
  note:"Продлевается каждые 30 дней. Отменить можно в Telegram в любой момент.",b1:"Без рекламы между играми",b2:"Premium доски, шашки, короны, эффекты и стикеры",
  b3:"В 1.5 раза больше монет за победу",b4:"Золотая рамка только для Premium",on:"Premium активен",next:"Следующий платёж: {d}",ends:"Заканчивается: {d}",
  cancel:"Отменить",resume:"Включить снова",cancelQ:"Не продлевать Premium?",cancelS:"Premium останется до {d}, дальше оплаты не будет.",resumed:"Premium снова продлевается каждый месяц"},
 en:{x2t:"Double your coins",x2s:"Watch a short video and get +{c} more coins",x2b:"Watch and get +{c}",x2l:"Videos left today: {n}",
  x2ok:"+{c} coins added",x2no:"The video did not play, try again later",adsNo:"Videos are not available right now",month:"Monthly subscription",perM:"/ month",sub:"Subscribe",subT:"Premium · monthly subscription",
  note:"Renews every 30 days. Cancel any time in Telegram.",b1:"No ads between games",b2:"Premium boards, pieces, crowns, effects and stickers",
  b3:"1.5x coins for every win",b4:"Gold frame only for Premium",on:"Premium is active",next:"Next payment: {d}",ends:"Ends: {d}",
  cancel:"Cancel",resume:"Turn back on",cancelQ:"Stop renewing Premium?",cancelS:"Premium stays until {d}, then no more payments.",resumed:"Premium renews every month again"}};
function mt(k,v){let s=(MT[S.lang]||(S.lang==='uzc'?deep(MT.uz,cyrS):S.lang==='kaa'?MT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?MT.ru:MT.en))[k]||MT.en[k]||'';
 if(v)for(const x in v)s=s.split('{'+x+'}').join(String(v[x]));return s}
const mDate=iso=>{const d=new Date(iso);if(isNaN(d))return '';const p=n=>String(n).padStart(2,'0');return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()};

// the server's profile carries the subscription and how many rewarded videos are left today
const _apMon=applyProfile;applyProfile=function(p){_apMon(p);S.premSub=p.premiumSub||null;S.adsLeft=p.adsLeft??null;
 if($('s-pay')?.classList.contains('on')||$('s-shop')?.classList.contains('on'))prem3()};

// ---- after a game: the x2 offer on a win, and the ad between games
const MON={since:+(localStorage.getItem('shk_inter')||0),cur:null,watched:null};
function interDue(){return adsReady(ADS_CFG.inter)&&!S.prem&&MON.since>=INTER_EVERY}
function showInter(done){MON.since=0;try{localStorage.setItem('shk_inter','0')}catch(_){}
 adsShow(ADS_CFG.inter).then(()=>done())}
const _finMon=finish;finish=function(res,why){
 const online=typeof NET!=='undefined'&&NET.on&&NET.ending&&NET.game,gid=online?NET.game.id:null,sum=online?NET.sum:null;
 const r=_finMon.apply(this,arguments);
 if(online&&res!=='c'){MON.since++;try{localStorage.setItem('shk_inter',String(MON.since))}catch(_){}}
 if(online)setTimeout(()=>endExtras(res,gid,sum),560);return r};
function endExtras(res,gid,sum){if(!$('dlg').classList.contains('on'))return;
 const c=sum&&sum.coins|0;
 if(res==='w'&&sum&&sum.outcome==='WIN'&&c>0&&gid&&S.adsLeft!==0&&adsReady(ADS_CFG.reward)&&!$('x2')){MON.cur={id:gid,c};
  const left=S.adsLeft==null?'':`<small class="x2l">${esc(mt('x2l',{n:S.adsLeft}))}</small>`;
  $('dB').insertAdjacentHTML('beforeend',`<div class="x2" id="x2"><div class="x2h">${gi('tv')}<span><b>${esc(mt('x2t'))}</b><small>${esc(mt('x2s',{c}))}</small></span></div>`
   +`<button class="x2b" id="x2b">${gi('play')}<span>${esc(mt('x2b',{c}))}</span></button>${left}</div>`)}
 // one ad between games, when the player chooses to play again (never right after an x2 video)
 const again=[...$('dBtns').children].find(b=>b.textContent===t('again'));
 if(again){const go=again.onclick;again.onclick=()=>{if(interDue()&&MON.watched!==gid)showInter(()=>go());else go()}}}
document.addEventListener('click',e=>{const b=e.target.closest('#x2b');if(!b||b.disabled||!MON.cur)return;b.disabled=true;const {id,c}=MON.cur;
 api('/ads/double',{gameId:id}).then(()=>adsShow(ADS_CFG.reward)).then(ok=>{
  if(!ok){b.disabled=false;if(ADS_STATE.off){$('x2')?.remove();toastG(mt('adsNo'))}return}
  MON.watched=id;if(S.adsLeft)S.adsLeft--;sfx.coin();toastG(mt('x2ok',{c}));
  const x=$('x2');if(x){x.classList.add('ok');x.innerHTML=`<b>${gi('check')}<span>${esc(mt('x2ok',{c}))}</span></b>`}
  setTimeout(netRefresh,2000);setTimeout(netRefresh,6000)})
 .catch(er=>{b.disabled=false;if(er&&(er.code==='NO_DOUBLE'||er.code==='AD_LIMIT')){$('x2')?.remove();return}toastG(mt('x2no'))})});

// ---- Premium: monthly subscription card in the shop and on the pay screen
prem3=function(){
 const items=['b1','b2','b3','b4'].map(k=>`<li>${gi('check')}<span>${esc(mt(k))}</span></li>`).join('');
 const L=$('p3L');if(L)L.innerHTML=items;const d=$('p3D');if(d)d.textContent=mt('month');
 const pb=$('premB');if(pb)pb.textContent=S.premSub?mt('on'):'⭐ 150 Stars '+mt('perM');
 const pk=$('s-pay')?.querySelector('[data-pk="prem"]');if(!pk)return;const card=pk.closest('.card');
 card.querySelector('[data-t="premS"]')?.setAttribute('hidden','');
 let ul=card.querySelector('.p3L');if(!ul){ul=document.createElement('ul');ul.className='p3L';(card.querySelector('[data-t="premS"]')||card.firstChild).after(ul)}ul.innerHTML=items;
 let pr=card.querySelector('.p3P');if(!pr){pr=document.createElement('div');pr.className='p3P';ul.before(pr)}
 pr.innerHTML=`<b>150 Stars</b><span>${esc(mt('perM'))}</span>`;
 let n=card.querySelector('.p3N');if(!n){n=document.createElement('small');n.className='p3N';pk.after(n)}n.textContent=mt('note');
 let st=card.querySelector('.p3S');if(!st){st=document.createElement('div');st.className='p3S';n.after(st)}
 const sub=S.premSub;pk.hidden=n.hidden=!!sub;st.hidden=!sub;pk.textContent=mt('sub')+' · ⭐ 150 Stars';
 if(sub){const dd=mDate(sub.until);st.innerHTML=`${gi('crown')}<span><b>${esc(mt('on'))}</b><small>${esc(sub.renews?mt('next',{d:dd}):mt('ends',{d:dd}))}</small></span>`
  +`<button class="p3X" id="p3X" data-cancel="${sub.renews?1:0}">${esc(sub.renews?mt('cancel'):mt('resume'))}</button>`}};
function setRenewal(cancel){api('/pay/premium/renewal',{cancel}).then(r=>{if(S.premSub)S.premSub.renews=r.renews;prem3();toastG(r.renews?mt('resumed'):mt('ends',{d:mDate(S.premSub?.until)}))}).catch(netErr)}
document.addEventListener('click',e=>{
 const x=e.target.closest('#p3X');if(x){if(x.dataset.cancel==='1')dialog('',mt('cancelQ'),`<p class="mut">${esc(mt('cancelS',{d:mDate(S.premSub?.until)}))}</p>`,[[t('no'),()=>{}],[t('yes'),()=>setRenewal(true),1]]);else setRenewal(false);return}
 if(e.target.closest('[data-pk="prem"]'))$('shItem').textContent=mt('subT')});
// the shop's "+50 coins for a video" card shows only when ads can really play
const _rMon=render;render=function(id){const r=_rMon(id);if(id==='shop'){const c=$('adB')?.closest('.adbox');if(c)c.hidden=!!(NET.on&&!adsReady(ADS_CFG.reward))}return r};
Object.assign(window.__shkTest||{},{money:{end:endExtras,inter:()=>MON,prem:()=>prem3(),setAdsLeft:n=>S.adsLeft=n,t,ads:ADS_CFG,adsState:ADS_STATE,adsShow}}); // test hook
