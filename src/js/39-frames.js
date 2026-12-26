// ---------- profile frames: a decorative frame around the Telegram photo (cosmetic only; the server sells and checks them)
const FRT={uz:{t:"Ramkalar",go:"Profil ramkalari",goS:"Rasmingiz atrofidagi bezak",all:"Hammasi",mine:"Meniki",coins:"Tangaga",stars:"Stars",own:"Bor",buy:"Sotib olish",use:"Tanlash",using:"Tanlangan",league:"Oltin liga",leagueL:"Oltin ligaga chiqing",note:"Ramka faqat bezak, o'yinda ustunlik bermaydi",tg:"Telegram rasmingiz",elite:"Elita",legend:"Afsona",lg:"Liga",sub:"Profilda, o'yinda va reytingda ko'rinadi",starsT:"Telegram Stars",starsS:"Bir marta, abadiy sizniki",payB:"Stars bilan sotib olish",where:["Profilda","O'yin doskasida","Reytingda"],
  n:["Klassik","Bronza","Kumush","Oltin","Zumrad","Safir","Yoqut","Imperator","Chempion","Premium"]},
 ru:{t:"Рамки",go:"Рамки профиля",goS:"Украшение вокруг вашего фото",all:"Все",mine:"Мои",coins:"За монеты",stars:"Stars",own:"Есть",buy:"Купить",use:"Выбрать",using:"Выбрано",league:"Золотая лига",leagueL:"Дойдите до Золотой лиги",note:"Рамка — только украшение, в игре не помогает",tg:"Ваше фото из Telegram",elite:"Элита",legend:"Легенда",lg:"Лига",sub:"Видна в профиле, в игре и в рейтинге",starsT:"Telegram Stars",starsS:"Один раз, навсегда ваша",payB:"Купить за Stars",where:["В профиле","В игре","В рейтинге"],
  n:["Классика","Бронза","Серебро","Золото","Изумруд","Сапфир","Рубин","Император","Чемпион","Premium"]},
 en:{t:"Frames",go:"Profile frames",goS:"A border around your photo",all:"All",mine:"Mine",coins:"Coins",stars:"Stars",own:"Owned",buy:"Buy",use:"Use",using:"In use",league:"Gold league",leagueL:"Reach the Gold league",note:"Frames are decoration only and give no advantage",tg:"Your Telegram photo",elite:"Elite",legend:"Legend",lg:"League",sub:"Shown on your profile, in games and in the rating",starsT:"Telegram Stars",starsS:"One time, yours forever",payB:"Buy with Stars",where:["Profile","Game board","Rating"],
  n:["Classic","Bronze","Silver","Gold","Emerald","Sapphire","Ruby","Emperor","Champion","Premium"]}};
const frt=k=>(FRT[S.lang]||(S.lang==='uzc'?deep(FRT.uz,cyrS):S.lang==='kaa'?FRT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FRT.ru:FRT.en))[k];
// rarity shown on the card: 4-6 elite, 7 and 9 (Premium) legend, 8 league reward
const FR_RAR=[0,0,0,0,1,1,1,2,3,2,0,2];
// same prices as the server catalog until /catalog answers; the server always decides
let FR_ITEMS=[[0,0,null],[800,0,null],[1500,0,null],[3000,0,null],[0,50,null],[0,75,null],[0,100,null],[0,250,null],[0,0,'GOLD'],[0,0,null,1]].map(([coins,stars,league,premium],i)=>({code:'frame:'+i,index:i,coins,stars,league,premium:!!premium}));

// the tournament champion's frame comes with the server's catalog; it is listed only while there are tournaments
const FR_CHAMP=11,frName=f=>f.index===FR_CHAMP?tt('frameN'):frt('n')[f.index]||f.code,frListed=f=>f.league!=='TOURNAMENT'||tourOn()||frOwned(f);

// ---- drawing: each frame is one self-contained SVG (photo circle r=39 in a 120 box), used as a CSS background
const FR_G={gold:['#fff6d0','#f2cc6a','#9a6516','#f7d885','#7a4d0e'],silver:['#ffffff','#cdd3de','#6b7280','#eef1f6','#555b67'],
 bronze:['#ffd9b0','#cf8a4e','#6a3713','#e6a771','#53290c'],rose:['#ffe6dc','#eba58d','#8a4434','#f6c1ad','#6a3026'],
 plat:['#ffffff','#e2e9f5','#7d89a3','#f6f8fc','#606a80'],obs:['#5b6070','#1a1c24','#000000','#2e323e','#2e323e']};
const FR_GEM={emerald:['#d6ffe8','#2fc47a','#053d22'],ruby:['#ffd6dc','#e5193f','#4f0412'],sapph:['#dce9ff','#2f6ff0','#081d57'],diam:['#ffffff','#d8ecff','#6d93bb']};
function frSvg(i){const C=60,pt=(r,a)=>[+(C+r*Math.sin(a*Math.PI/180)).toFixed(2),+(C-r*Math.cos(a*Math.PI/180)).toFixed(2)];
 const defs=Object.entries(FR_G).map(([k,s])=>`<linearGradient id="${k}" x1="0" y1="0" x2=".3" y2="1">${s.map((c,j)=>`<stop offset="${[0,.22,.48,.7,1][j]}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')
  +Object.entries(FR_GEM).map(([k,s])=>`<radialGradient id="${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${s[0]}"/><stop offset=".38" stop-color="${s[1]}"/><stop offset="1" stop-color="${s[2]}"/></radialGradient>`).join('');
 const ring=(r,w,g)=>`<circle cx="60" cy="60" r="${r}" fill="none" stroke="#0009" stroke-width="${w+2}"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="url(#${g})" stroke-width="${w}"/><circle cx="60" cy="60" r="${r-w/2+.4}" fill="none" stroke="#0007" stroke-width=".8"/><circle cx="60" cy="60" r="${r+w/2-.4}" fill="none" stroke="#fff6" stroke-width=".6"/>`;
 const gem=(a,r,s,g,f='gold',dia)=>{const [x,y]=pt(r,a);return dia?`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${-s*1.3}L${s} 0 0 ${s*1.3} ${-s} 0z" fill="url(#${g})" stroke="url(#${f})" stroke-width="1.4"/><path d="M0 ${-s*1.3}L${s*.35} 0 0 ${s*1.3}" fill="#fff3"/></g>`
  :`<circle cx="${x}" cy="${y}" r="${s+1.4}" fill="url(#${f})"/><circle cx="${x}" cy="${y}" r="${s}" fill="url(#${g})"/><circle cx="${x-s*.35}" cy="${y-s*.4}" r="${s*.3}" fill="#fff" opacity=".85"/>`};
 const dots=(r,n,s,g,o=0)=>Array.from({length:n},(_,k)=>{const [x,y]=pt(r,o+k*360/n);return `<circle cx="${x}" cy="${y}" r="${s}" fill="url(#${g})"/>`}).join('');
 const laurel=(r,a0,a1,n,g,side)=>Array.from({length:n},(_,k)=>{const a=a0+(a1-a0)*k/(n-1),[x,y]=pt(r,a),rot=a+(side>0?-55:235);
  return `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.6" transform="rotate(${rot} ${x} ${y})" fill="url(#${g})" stroke="#3a2406" stroke-width=".5"/>`}).join('');
 const crown=(g,gm)=>`<g transform="translate(60 11) scale(1.05)"><path d="M-16 8L-18 -8 -9 0 0 -12 9 0 18 -8 16 8z" fill="url(#${g})" stroke="#3a2406" stroke-linejoin="round"/><rect x="-16.5" y="6" width="33" height="5" rx="1.5" fill="url(#${g})" stroke="#3a2406" stroke-width=".8"/><circle cx="0" cy="-12" r="2.4" fill="url(#${gm})"/><circle cx="-18" cy="-8" r="1.8" fill="url(#${g})"/><circle cx="18" cy="-8" r="1.8" fill="url(#${g})"/><circle cx="0" cy="3" r="3" fill="url(#${gm})" stroke="url(#gold)" stroke-width=".8"/></g>`;
 const wing=(side,g)=>`<g transform="translate(${side>0?110:10} 0) scale(${side>0?-1:1} 1)">${Array.from({length:5},(_,k)=>{const L=26-k*3.5,y=50+k*6;return `<path d="M0 ${y}Q${-L*.6} ${y-6} ${-L} ${y-10+k*2}Q${-L*.7} ${y+2} 0 ${y+5}z" fill="url(#${g})" stroke="#0008" stroke-width=".6"/>`}).join('')}</g>`;
 const art=[()=>ring(42,3,'silver'),
  ()=>ring(43,5,'bronze')+dots(43,4,2,'bronze',45),
  ()=>ring(43,6,'silver')+dots(49.5,24,1.1,'silver')+gem(180,43,3.4,'sapph','silver'),
  ()=>ring(43,7,'gold')+dots(50,32,1.2,'gold')+dots(43,4,2.6,'gold'),
  ()=>ring(43,7,'gold')+'<circle cx="60" cy="60" r="38.6" fill="none" stroke="#2fc47a"/>'+dots(50,36,1,'gold')+[0,90,180,270].map(a=>gem(a,43,4.2,'emerald','gold',1)).join('')+[45,135,225,315].map(a=>gem(a,43,1.8,'diam')).join(''),
  ()=>ring(44,8,'plat')+'<circle cx="60" cy="60" r="38.6" fill="none" stroke="#5b8cff"/>'+laurel(51,200,250,6,'plat',-1)+laurel(51,160,110,6,'plat',1)+[0,120,240].map(a=>gem(a,44,4.6,'sapph','plat')).join('')+[60,180,300].map(a=>gem(a,44,2.2,'diam','plat')).join(''),
  ()=>ring(44,8,'rose')+dots(51,40,1,'rose')+laurel(52,205,320,9,'gold',-1)+laurel(52,155,40,9,'gold',1)+gem(180,44,5.2,'ruby','gold',1)+[30,330,90,270].map(a=>gem(a,44,2.4,'ruby','rose')).join(''),
  ()=>laurel(52,195,325,10,'gold',-1)+laurel(52,165,35,10,'gold',1)+ring(44,9,'gold')+'<circle cx="60" cy="60" r="38.2" fill="none" stroke="#e5193f"/>'+[45,90,135,225,270,315].map(a=>gem(a,44,2.3,'diam')).join('')+gem(180,46,6,'ruby','gold',1)+crown('gold','ruby'),
  ()=>wing(-1,'gold')+wing(1,'gold')+ring(44,9,'obs')+'<circle cx="60" cy="60" r="48.2" fill="none" stroke="url(#gold)" stroke-width="1.8"/><circle cx="60" cy="60" r="39.8" fill="none" stroke="url(#gold)" stroke-width="1.8"/>'+dots(44,16,1.1,'gold',11.25)+gem(180,46,5.6,'diam','gold',1)+crown('gold','sapph'),
  ()=>ring(45,10,'gold')+ring(45,5,'obs')+'<circle cx="60" cy="60" r="38.4" fill="none" stroke="url(#gold)" stroke-width="1.4"/>'+dots(53,40,1,'gold')+[45,90,135,225,270,315].map(a=>gem(a,45,2.2,'diam','gold')).join('')+gem(180,46,5,'diam','gold',1)+crown('gold','diam'),
  // 10: the founder's frame (47-founder.js). Not in FR_ITEMS: it is never sold, the server only marks the owner's account
  ()=>laurel(52,190,325,10,'gold',-1)+laurel(52,170,35,10,'gold',1)+ring(43,8,'gold')+'<circle cx="60" cy="60" r="43" fill="none" stroke="#14120c" stroke-width="2.4"/><g transform="translate(44 87) scale(1.35)"><path d="M12 1.2C14.8 3.1 17.8 4 21 4.1V11.6C21 17 17.2 20.8 12 23C6.8 20.8 3 17 3 11.6V4.1C6.2 4 9.2 3.1 12 1.2Z" fill="url(#gold)" stroke="#2a1a05" stroke-width=".8"/><circle cx="12" cy="11.6" r="5.6" fill="#17130a"/><circle cx="12" cy="11.6" r="3.1" fill="none" stroke="#f2cc6a" stroke-width="1.3"/></g>',
  // 11: the tournament champion's frame, worn until the next champion, never sold
  ()=>laurel(53,200,322,11,'gold',-1)+laurel(53,160,38,11,'gold',1)+ring(44,10,'gold')+'<circle cx="60" cy="60" r="44" fill="none" stroke="#7d0a1e" stroke-width="5"/><circle cx="60" cy="60" r="44" fill="none" stroke="#e5193f" stroke-width="2.6"/>'+dots(44,20,1.2,'gold',9)+crown('gold','ruby')
   +'<g transform="translate(60 101)"><circle r="14" fill="url(#gold)" stroke="#2a1a05" stroke-width=".8"/><circle r="11" fill="#1a1408"/><path d="M-5 -7H5V-2.500A5 5 0 0 1 -5 -2.500ZM-5 -5.500H-8C-8 -2 -6.500 -.5 -4.500 -.3M5 -5.500H8C8 -2 6.500 -.5 4.500 -.3M0 2.500V5.500M-4 6.500H4" fill="none" stroke="#f7d885" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>'];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs>${defs}</defs>${(art[i]||art[0])()}</svg>`}
// one CSS rule per frame: .av[data-frame="frame:N"]::after shows it, so it survives the avatar's photo/letter being redrawn
(function(){const st=document.createElement('style');st.id='frameCss';
 st.textContent=[...FR_ITEMS.map(f=>f.index),FR_CHAMP].map(i=>`.av[data-frame="frame:${i}"]::after{background-image:url("data:image/svg+xml,${encodeURIComponent(frSvg(i))}")}`).join('\n');
 document.head.appendChild(st)})();
const frIdx=c=>{const m=/^frame:(\d{1,2})$/.exec(c||''),i=m?+m[1]:0;return i<10||i===FR_CHAMP?i:0};
// frame:0 keeps the avatar's normal look
function setFrame(el,code){if(!el)return;if(code==='founder'){el.dataset.frame=code;return}const i=frIdx(code);if(i)el.dataset.frame='frame:'+i;else delete el.dataset.frame}
function myPhoto(){return NET.on?(window.Telegram?.WebApp?.initDataUnsafe?.user?.photo_url||S.photo):null}
const myFrame=()=>S.founder?'founder':S.frame,frameOf=p=>p.founder?'founder':p.frame;
function paintMyFrames(){['av','av2','sAv','gMav'].forEach(k=>setFrame($(k),myFrame()))}

const _apFr=applyProfile;applyProfile=function(p){_apFr(p);S.frame=p.equipped?.frame||'frame:0';S.ownedCodes=p.owned||[];S.leagueName=p.league;
 if(!NET.frCat)api('/catalog').then(c=>{const f=(c.items||[]).filter(x=>x.type==='FRAME');if(f.length){FR_ITEMS=f.map(x=>({code:x.code,index:x.index,coins:x.coins,stars:x.stars||0,league:x.league||null,premium:!!x.premiumOnly}));NET.frCat=1;if($('s-frames').classList.contains('on'))paintFrames()}}).catch(()=>{});
 paintMyFrames();if($('s-frames')?.classList.contains('on'))paintFrames()};
// opponent's frame comes with the game state; the player card shows it too
const _nsFr=netState;netState=function(m){_nsFr(m);const o=m.you==='WHITE'?m.black:m.white;setFrame($('gOav'),o&&!o.bot?frameOf(o):null);setFrame($('gMav'),myFrame())};
const _pcFr=playerCard;playerCard=function(id){_pcFr(id);if(NET.on&&id&&id!==S.netId)api('/players/'+id).then(p=>setFrame($('pcAv'),frameOf(p))).catch(()=>{})};

// ---- the Frames screen
let frSel=null,frTab=0;
const frOwned=f=>(S.ownedCodes||[]).includes(f.code)||f.index===0;
function frPrice(f){const sp=document.createElement('span');sp.className='frP';
 if(frOwned(f)){sp.classList.add('own');sp.textContent=frt('own')}
 else if(f.league){sp.classList.add('lock');sp.textContent='🔒 '+(f.index===FR_CHAMP?tt('lockP'):frt('league'))}
 else if(f.premium){sp.classList.add('lock');sp.textContent='Premium'}
 else if(f.stars){sp.textContent='⭐ '+f.stars}
 else sp.textContent='🪙 '+f.coins.toLocaleString();return sp}
function frAv(code,size){const a=document.createElement('div');a.className='av';a.style.cssText=`width:${size}px;height:${size}px;font-size:${size*.42}px`;
 avatarInto(a,myPhoto(),S.name);setFrame(a,code);return a}
function paintFrames(){const sec=$('s-frames');if(!sec)return;frSel??=S.frame||'frame:0';
 const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
 set('frTitle',frt('t'));set('frNm',S.name||'');set('frSb',(S.rating||'')+(S.leagueName?' · '+league(S.rating):''));set('frTg',frt('tg'));set('frNote',frt('note'));set('fr2c',S.coins);
 const hv=$('frHero');hv.textContent='';hv.appendChild(frAv(frSel,92));
 const tabs=$('frTabs');tabs.textContent='';[frt('all'),frt('mine'),frt('coins'),frt('stars')].forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.dataset.frt=i;if(i===frTab)b.className='on';tabs.appendChild(b)});
 const g=$('frGrid');g.textContent='';
 FR_ITEMS.filter(frListed).filter(f=>frTab===0||(frTab===1&&frOwned(f))||(frTab===2&&f.coins>0&&!frOwned(f))||(frTab===3&&f.stars>0&&!frOwned(f))).forEach(f=>{
  const c=document.createElement('button');c.className='frIt'+['','',' elite',' legend'][FR_RAR[f.index]==3?3:FR_RAR[f.index]]+(f.code===frSel?' sel':'');c.dataset.frc=f.code;
  if(FR_RAR[f.index]){const r=document.createElement('span');r.className='frR r'+(FR_RAR[f.index]>1?2:1);r.textContent=[0,frt('elite'),frt('legend'),frt('lg')][FR_RAR[f.index]];c.appendChild(r)}
  if(f.code===S.frame||(f.index===0&&!S.frame)){const k=document.createElement('span');k.className='frK';k.textContent='✓';c.appendChild(k)}
  c.appendChild(frAv(f.code,54));const b=document.createElement('b');b.textContent=frName(f);c.appendChild(b);c.appendChild(frPrice(f));g.appendChild(c)});
 const f=FR_ITEMS.find(x=>x.code===frSel)||FR_ITEMS[0],cta=$('frCta');cta.disabled=false;
 if(f.code===(S.frame||'frame:0')){cta.textContent=frt('using');cta.disabled=true}
 else if(frOwned(f))cta.textContent=frt('use');
 else if(f.league){cta.textContent='🔒 '+(f.index===FR_CHAMP?tt('lock'):frt('leagueL'));cta.disabled=true}
 else if(f.premium)cta.textContent='Shashkist Premium';
 else if(f.stars)cta.textContent=frt('buy')+' · ⭐ '+f.stars;
 else cta.textContent=frt('buy')+' · 🪙 '+f.coins.toLocaleString()}
function frSheet(f){const sh=$('frSheet');$('frShAv').textContent='';$('frShAv').appendChild(frAv(f.code,124));
 $('frShN').textContent=frt('n')[f.index];$('frShS').textContent=frt('sub');$('frShT').textContent=frt('starsT');$('frShTs').textContent=frt('starsS');
 $('frShP').textContent='⭐ '+f.stars;$('frShB').textContent=f.stars+' '+frt('payB');$('frShC').textContent=t('cancel');
 $('frShW').textContent='';frt('where').forEach(x=>{const d=document.createElement('div');d.textContent=x;$('frShW').appendChild(d)});
 sh.dataset.code=f.code;sh.classList.add('on')}
document.addEventListener('click',e=>{
 if(e.target.closest('#frGo,#frGo2')){frSel=null;show('frames');return}
 if(!e.target.closest('#s-frames'))return;
 const tb=e.target.closest('[data-frt]');if(tb){frTab=+tb.dataset.frt;paintFrames();return}
 const it=e.target.closest('[data-frc]');if(it){frSel=it.dataset.frc;paintFrames();return}
 if(e.target.closest('#frCta')){const f=FR_ITEMS.find(x=>x.code===frSel);if(!f||!NET.on)return;
  if(!frOwned(f)&&f.premium){show('pay');return}
  if(!frOwned(f)&&f.stars){frSheet(f);return}
  if(!frOwned(f)&&f.coins>S.coins){dialog('🪙',t('noCoins'),'',[['OK',()=>{}]]);return}
  netBuy(f.code,frOwned(f)?0:f.coins);return}
 if(e.target.closest('#frShC')||e.target.id==='frSheet'){$('frSheet').classList.remove('on');return}
 if(e.target.closest('#frShB')){const code=$('frSheet').dataset.code,b=$('frShB');b.disabled=true;
  api('/pay/invoice',{product:code.replace(':','.')}).then(r=>{b.disabled=false;$('frSheet').classList.remove('on');
   tg?.openInvoice?.(r.link,st=>{if(st==='paid'){sfx.win();confetti();setTimeout(netRefresh,1500);setTimeout(netRefresh,5000)}})}).catch(er=>{b.disabled=false;netErr(er)})}});
const _shFr=show;show=function(id){const r=_shFr(id);if(id==='frames')paintFrames();else $('frSheet')?.classList.remove('on');
 if(id==='profile'||id==='shop')['frGoT','frGoT2'].forEach(k=>{const e=$(k);if(e)e.textContent=frt('go')}),['frGoS','frGoS2'].forEach(k=>{const e=$(k);if(e)e.textContent=frt('goS')});
 if(id==='search'||id==='menu'||id==='profile')paintMyFrames();return r};
Object.assign(window.__shkTest||{},{frames:{svg:frSvg,paint:paintFrames,profile:p=>applyProfile(p),items:()=>FR_ITEMS}}); // test hook
