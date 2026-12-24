// ---------- navigation & render
const NAVI=[['menu','home','home'],['shop','bag','shop'],['tour','trophy','tourS'],['rating','chart','top'],['profile','user','profile']];
function bnav(id){const hide=['game','search'].includes(id);document.body.classList.toggle('nav',!hide);const n=$('bnav');n.hidden=hide;const rg=$('retG'),live=typeof over!=='undefined'&&!over&&(S.active||(typeof NET!=='undefined'&&NET.game))&&B;rg.hidden=!(live&&id!=='game');rg.innerHTML=gi('swords')+(t('retG')||'');if(hide)return;
 n.innerHTML=NAVI.map(([k,ic,lab])=>`<button data-go="${k}" class="${k===id?'on':''}" aria-label="${t(lab)||k}"><b>${gi(ic)}</b>${t(lab)||''}</button>`).join('');
 const tg=window.Telegram?.WebApp;try{if(id==='menu')tg?.BackButton?.hide();else tg?.BackButton?.show()}catch(e){}}
try{window.Telegram?.WebApp?.BackButton?.onClick(()=>{if($('dlg').classList.contains('on'))return;if(!$('s-game').classList.contains('on'))show('menu')})}catch(e){}
function show(id){if(id==='bot'){dialog('BOT',t('lvlQ'),'',t('lv').map((x,i)=>[x,()=>{opp=mkOpp(true);opp.lvl=i;show('game');newGame()},i===(S.botLv??0)]).map((b,i)=>[b[0],()=>{S.botLv=i;save();b[1]()},b[2]]).concat([[t('back'),()=>{}]]),1);return}
 document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));render(id);vib('s');scrollTo(0,0)}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)show(g.dataset.go)});
const full=()=>S.name+'#'+S.tag;
function applySkin(){const k=SKINS[S.skin],r=document.documentElement.style;r.setProperty('--lt',k.lt);r.setProperty('--dk',k.dk);r.setProperty('--frame',k.fr);const q=PIECES[S.pskin],inGame=document.getElementById('s-game')?.classList.contains('on'),oq=PIECES[(inGame&&S.showOpp!==false&&opp)?opp.ps:S.pskin]||q;['wA','wB','wE','wk'].forEach(x=>r.setProperty('--'+x,q[x]));['bA','bB','bE','bk'].forEach(x=>r.setProperty('--'+x,oq[x]))}
function i18n(){document.documentElement.lang=LHTML[S.lang]||'uz';document.documentElement.dir=RTL.has(S.lang)?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('langB').innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.3 3.3 5 3.3 8.5s-1 6.2-3.3 8.5c-2.3-2.3-3.3-5-3.3-8.5s1-6.2 3.3-8.5z"/></svg>'+(LSHORT[S.lang]||S.lang.toUpperCase())}
let ltab=0;
function render(id){i18n();applySkin();
 ['av','av2','gMav'].forEach(i=>$(i).textContent=S.name[0].toUpperCase());
 $('nm').textContent=full();$('rt').textContent=S.rating;$('league').textContent=league(S.rating);$('coins').textContent=$('coins2').textContent=S.coins;
 const dd=S.day===today();$('dailyB').disabled=dd;$('dailyB').textContent=dd?t('taken'):t('take');
 const lv=lvlOf(S.xp),a=xpAt(lv),b=xpAt(lv+1);$('lvN').textContent=lv;$('xpT').textContent=(S.xp-a)+' / '+(b-a)+' XP';$('xpB').style.width=((S.xp-a)/(b-a)*100)+'%';
 const LB=[1200,1300,1500,1700,2000],li=LB.findIndex(x=>S.rating<x),lo=LB[Math.max(0,li-1)],hi=LB[li<0?4:li];
 $('lgT').textContent=li<0?league(S.rating):`${hi-S.rating} ${t('toLeague')} · ${t('leagues')[Math.min(3,li)]}`;$('lgB').style.width=li<0?'100%':Math.max(4,(S.rating-lo)/(hi-lo)*100)+'%';
 const live=S.day===today()||S.day===yday()?S.ls:0,pos=dd?(live-1)%7:live%7;$('lsN').textContent=live;
 $('week').innerHTML=DR.map((r,i)=>`<div class="${i<pos||(dd&&i===pos)?'ok':''} ${!dd&&i===pos?'now':''}">${t('dayN')} ${i+1}<b>${i<pos||(dd&&i===pos)?'✓':r}</b></div>`).join('');
 if(id==='profile'){$('nm2').textContent=full();$('uid').textContent=`${t('rating')} ${S.rating} · ${league(S.rating)} · ${t('streak')} ${S.streak>0?S.streak:0}`;
  $('stats').innerHTML=[[t('win'),S.w],[t('loss'),S.l],[t('drawN'),S.d]].map(([a,b])=>`<div><b>${b}</b><span class="mut">${a}</span></div>`).join('');
  $('achL').innerHTML=t('ach').map((x,i)=>{const ok=[S.w>=1,S.w>=10,S.maxStreak>=3,S.rating>=1400,S.games>=50,S.bought][i];return `<div class="lb" style="opacity:${ok?1:.4}">${gm(['trophy','medal','flame','gem','pad','bag'][i])}<span class="x">${x}</span><b class="achS">${gi(ok?'check':'lock')}</b></div>`}).join('');
  $('hist').innerHTML=(NET.on?(NET.hist||[]):S.hist.slice(-8).reverse()).length?(NET.on?(NET.hist||[]).slice(0,8):S.hist.slice(-8).reverse()).map(h=>`<div class="lb"><span>${h.r==='w'?'🏆':h.r==='l'?'❌':'🤝'}</span><div class="x">${esc(h.o)}</div><b class="${h.d>=0?'up':'dn'}">${h.d>=0?'+':''}${h.d}</b></div>`).join(''):`<p class="mut">${t('noGames')}</p>`}
 if(id==='rating'){$('ltabs').innerHTML=[t('week'),t('all'),t('country')].map((x,i)=>`<button class="${i===ltab?'on':''}" data-lt="${i}">${x}</button>`).join('');
  let rows=NET.on?(NET.top||[]).map(r=>[r.name+'#'+r.tag,flagOf(r.country),r.rating,r.name===S.name&&r.tag===S.tag?1:0,r.id]):[...LEAD.map(r=>[r[0],r[1],ltab===0?r[2]-200+(r[0].length*13%90):r[2]]),[full(),'🇺🇿',S.rating,1]];if(!NET.on&&ltab===2)rows=rows.filter(r=>r[1]==='🇺🇿');if(NET.on&&!NET.topBusy){NET.topBusy=1;api('/leaderboard'+(ltab===2&&S.country?'?country='+S.country:'')).then(r=>{NET.top=r.top;NET.topBusy=0;if($('s-rating').classList.contains('on'))render('rating')}).catch(()=>NET.topBusy=0)}
  rows.sort((a,b)=>b[2]-a[2]);$('lead').innerHTML=rows.map((r,i)=>`<div class="lb ${r[3]?'you':''}"${r[4]&&NET.on?` data-pid="${+r[4]}"`:''}><span class="n">${i<3?gmed(i):i+1}</span><span>${r[1]}</span><span class="x">${esc(r[0])}</span><b>${r[2]}</b></div>`).join('')}
 if(id==='tasks')$('taskL').innerHTML=t('tasksL').map((x,i)=>{const v=Math.min(S.tasks.v[i],TGOAL[i]),dn=v>=TGOAL[i],g=S.tasks.got[i];
  return `<div class="task"><div class="x"><b>${x}</b><div class="mut">${v}/${TGOAL[i]} · +${TREW[i]} 🪙</div><div class="prog"><i style="width:${v/TGOAL[i]*100}%"></i></div></div><button class="${dn&&!g?'pri':''}" data-tk="${i}" ${!dn||g?'disabled':''}>${g?'✓':t('take')}</button></div>`}).join('');
 if(id==='shop'){const boards=SKINS.map((k,i)=>{const own=S.owned.includes(i);
  return `<div class="skin ${S.skin===i?'on':''}"><div class="mini" style="border:4px solid ${k.fr}">${Array.from({length:16},(_,j)=>{const d=((j>>2)+j)%2;return `<i style="background:${d?k.dk:k.lt}">${d&&j<6?'<b style="background:#222"></b>':d&&j>9?'<b style="background:#eee"></b>':''}</i>`}).join('')}</div><b style="font-size:14px">${t('skins')[i]||((BNAMES[S.lang]||(['uz','kaa'].includes(S.lang)?BNAMES.uz:S.lang==='uzc'?BNAMES.uz.map(cyr):['ru','kk','ky','tg'].includes(S.lang)?BNAMES.ru:BNAMES.en))[i-5])}</b><button style="width:100%;margin-top:6px;font-size:14px" class="${own&&S.skin!==i?'pri':''}" data-sk="${i}" ${S.skin===i?'disabled':''}>${S.skin===i?t('using'):own?t('use'):k.p<0?'⭐ Premium':k.p+' 🪙'}</button></div>`}).join('');
  const btn=(own,on,p,attr)=>`<button style="width:100%;margin-top:6px;font-size:14px" class="${own&&!on?'pri':''}" ${attr} ${on?'disabled':''}>${on?t('using'):own?t('use'):p<0?'⭐ Premium':p+' 🪙'}</button>`;
  const pcs=PIECES.map((q,i)=>`<div class="skin ${S.pskin===i?'on':''}"><div class="pv" style="background:var(--dk);--wA:${q.wA};--wB:${q.wB};--wE:${q.wE};--wk:${q.wk};--bA:${q.bA};--bB:${q.bB};--bE:${q.bE};--bk:${q.bk}">${pieceHtml(1,0)}${pieceHtml(0,0)}${pieceHtml(1,1)}</div><b style="font-size:14px">${nm(q.n)}</b>${btn(S.ownP.includes(i),S.pskin===i,q.p,`data-ps="${i}"`)}</div>`).join('');
  const crs=CROWNS.map((q,i)=>`<div class="skin ${S.crown===i?'on':''}"><div class="pv" style="background:var(--dk)"><div class="p w"><span class="cr">${q.c}</span></div><div class="p b"><span class="cr">${q.c}</span></div></div><b style="font-size:14px">${nm(q.n)}</b>${btn(S.ownC.includes(i),S.crown===i,q.p,`data-cr="${i}"`)}</div>`).join('');
  const stk=STKP.map((q,i)=>{const own=S.ownS.includes(i);return `<div class="skin ${own?'on':''}"><div class="pv" style="background:var(--pan2);flex-wrap:wrap;font-size:24px;gap:4px">${q.l.join('')}</div><b style="font-size:14px">${nm(q.n)}</b>${own?`<button style="width:100%;margin-top:6px;font-size:14px" disabled>✓</button>`:btn(false,false,q.p,`data-sp="${i}"`)}</div>`}).join('');
  const efx=EFX.map((q,i)=>`<div class="skin ${S.efx===i?'on':''}"><div class="pv" style="background:var(--pan2);font-size:34px" data-ex="${i}">${q.i}</div><b style="font-size:14px">${nm(q.n)}</b>${btn(S.ownE.includes(i),S.efx===i,q.p,`data-ef="${i}"`)}</div>`).join('');
  $('skinL').innerHTML=`<div class="stabs" style="grid-column:1/-1">${(STABS[S.lang]||(S.lang==='uzc'?STABS.uz.map(cyr):S.lang==='kaa'?STABS.uz:S.lang==='kk'?STABS.ru:STABS.en)).map((x,i)=>`<button class="${i===stab?'on':''}" data-st="${i}">${x}</button>`).join('')}</div>`+[boards,pcs,crs,stk,efx][stab]}
 if(id==='rules')$('rulesT').innerHTML=t('rulesL').map(x=>`<p>• ${x}</p>`).join('');
 if(id==='invite'){$('link').textContent='https://t.me/ShashkistGameBot?start=ref_'+(S.netId||S.tag);$('invN').textContent=S.invN;$('copied').textContent=''}
 if(id==='invite')$('tierL').innerHTML=TIERS.map((n,i)=>{const ok=S.invN>=n;return `<div class="tr" style="opacity:${ok?1:.75}">${gm(ok?'check':'gift')}<div class="x"><b class="tierN">${n} ${gi('group')}</b><div class="prog"><i style="width:${Math.min(100,S.invN/n*100)}%"></i></div></div><b>${t('tierR')[i]}</b></div>`}).join('');
 if(id==='tour'){S.tp??=0;const end=new Date();end.setDate(end.getDate()+((7-end.getDay())%7||7));end.setHours(23,59,0,0);const ms=end-new Date();
  $('tourC').textContent=Math.floor(ms/864e5)+'d '+Math.floor(ms/36e5%24)+'h';$('tourN').textContent=(8400+S.tag%900).toLocaleString();
  $('tourB').textContent=S.tour?t('joined'):t('join');$('tourB').disabled=!!S.tour;
  const rows=LEAD.slice(0,10).map((r,i)=>[r[0],r[1],420-i*31]);if(S.tour)rows.push([full(),'🇺🇿',S.tp,1]);rows.sort((a,b)=>b[2]-a[2]);
  $('tourL').innerHTML=rows.map((r,i)=>`<div class="lb ${r[3]?'you':''}"><span class="n">${i+1}</span><span>${r[1]}</span><span class="x">${esc(r[0])}</span><b>${r[2]}</b></div>`).join('')}
 if(id==='pay'){$('coins3').textContent=S.coins;$('packs').innerHTML=PACKS.map(([c,st,tg2],i)=>`<button class="${tg2==='best'?'best':''}" data-pk="${i}">${tg2?`<span class="tag">${t(tg2)}</span>`:''}<b>🪙 ${c.toLocaleString()}</b>⭐ ${st}</button>`).join('')}
 if(id==='admin'){const sl=S.sales||[],tot=sl.reduce((a,x)=>a+x.stars,0),D21=21*864e5,ok=sl.filter(x=>Date.now()-x.at>=D21).reduce((a,x)=>a+x.stars,0),usd=v=>'$'+(v*0.013).toFixed(2);
  const ads=(S.games||0)*3,adUsd=ads/1000*1;
  $('kpi').innerHTML=[['⭐ Jami Stars',tot.toLocaleString(),'≈ '+usd(tot)],['⏳ Kutilmoqda (21 kun)',(tot-ok).toLocaleString(),'yechib bo\'lmaydi'],['✅ Yechsa bo\'ladi',ok.toLocaleString(),ok>=1000?usd(ok):'min 1 000 ⭐'],['📺 Reklama ko\'rsatish',ads,'≈ $'+adUsd.toFixed(2)]].map(([a,b,c])=>`<div><span class="mut">${a}</span><b>${b}</b><span class="mut">${c}</span></div>`).join('');
  $('howto').innerHTML="1) Telegram'da botingiz profilini oching → <b>Edit</b> → <b>Balance</b>: jami, kutilayotgan va yechsa bo'ladigan Stars.<br>2) Yechish: Balance → <b>Withdraw</b> → Fragment.com → TON hamyon (masalan Tonkeeper) → birjada so'mga yoki dollarga.<br>3) Reklama daromadi Adsgram kabi tarmoqning o'z kabinetida ko'rinadi.<br>4) Backendda: Bot API <code>getStarTransactions</code> bilan har bir to'lovni bazaga yozib, shu paneldagidek o'z statistikangizni yuritasiz.";
  $('txL').innerHTML=sl.length?sl.slice(-10).reverse().map(x=>`<div class="lb"><span>⭐</span><div class="x">${esc(x.item)}<div class="mut">${new Date(x.at).toLocaleString()}</div></div><b class="up">+${x.stars}</b></div>`).join(''):'<p class="mut">Hali xarid yo\'q — "Tanga sotib olish"dan demo xarid qilib ko\'ring.</p>'}
 if(id==='fb'){$('fbType').innerHTML=t('fbTypes').map((x,i)=>`<button type="button" class="${i===fbType?'on':''}" data-fbt="${i}">${x}</button>`).join('');$('fbTx').placeholder=t('fbPh');
  const L_=S.fb||[];$('fbL').innerHTML=L_.length?L_.slice().reverse().map(f=>`<div class="lb"><span>${t('fbTypes')[f.type].split(' ')[0]}</span><div class="x">${esc(f.text.slice(0,90))}</div><span class="mut">${t('fbSt')[f.st]}</span></div>`).join(''):'<p class="mut">—</p>'}
 if(id==='shop')$('showOpp').checked=S.showOpp!==false;
 bnav(document.querySelector('.scr.on')?.id.slice(2)||'menu');
 if($('what'))$('what').innerHTML=t('what').map((x,i)=>`<span>${gm(['swords','trophy','gift'][i])}${x}</span>`).join('');
 if(id==='search')startSearch();
}
let shBuy=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;const prem=b.dataset.pk==='prem',pk=PACKS[b.dataset.pk];const stars=prem?150:pk[1];
 // Haqiqiy versiya: backend createInvoiceLink(currency:'XTR') -> tg.openInvoice(link,status=>status==='paid' && ...)
 shBuy={prem,pk,stars};$('shItem').textContent=prem?'Premium · 30 kun':'🪙 '+pk[0].toLocaleString()+' tanga';$('shPrice').textContent='⭐ '+stars;$('shPay').textContent=t('pay')+' ⭐ '+stars;$('sheet').classList.add('on');vib('i','light')});
$('shX').onclick=()=>$('sheet').classList.remove('on');
$('shPay').onclick=()=>{if(!shBuy)return;const {prem,pk,stars}=shBuy;$('shPay').textContent='…';$('shPay').disabled=true;
 setTimeout(()=>{$('shPay').disabled=false;$('sheet').classList.remove('on');if(prem){S.prem=1;if(!S.owned.includes(4))S.owned.push(4);if(!S.ownP.includes(5))S.ownP.push(5);if(!S.ownC.includes(5))S.ownC.push(5);if(!S.ownS.includes(5))S.ownS.push(5);if(!S.ownE.includes(5))S.ownE.push(5)}else S.coins+=pk[0];
  (S.sales??=[]).push({at:Date.now(),stars,item:prem?'Premium':pk[0]+' tanga',who:full()});save();sfx.win();confetti();toastG('✅ '+t('payOk'));render('pay')},1200)};
$('tourB').onclick=()=>{S.tour=1;S.tp=0;save();sfx.win();confetti();render('tour')};
const refLink=()=>'https://t.me/ShashkistGameBot?start=ref_'+(S.netId||S.tag);
function share(group){const txt=t('shareTxt'),url='https://t.me/share/url?url='+encodeURIComponent(refLink())+'&text='+encodeURIComponent(txt);let ok=false;
 // Opens Telegram's own "send to chat" picker (works for friends and groups; inline mode is not needed).
 try{if(tg?.openTelegramLink){tg.openTelegramLink(url);ok=true}else{ok=!!window.open(url,'_blank')}}catch(e){}
 if(!ok){try{navigator.clipboard.writeText(txt+' '+refLink())}catch(e){}$('copied').textContent=t('copied')}
 if(typeof NET!=='undefined'&&(NET.on||NET.booting))return; // real bonus comes from the server when the friend plays
 // DEMO (offline prototype only): simulate a friend joining
 setTimeout(()=>{S.invN++;S.coins+=200;save();sfx.coin();confetti();toastG('🎉 '+NAMES[Math.random()*10|0][0]+' — '+t('friendJoined'));render('invite')},2500)}
$('shareF').onclick=()=>share(false);$('link').onclick=()=>share(false);$('link').style.cursor='pointer';$('shareG').onclick=()=>share(true);
function shake(){const b=$('board');b.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:300})}
function toastG(s){let e=$('gt');if(!e){e=document.createElement('div');e.id='gt';e.style.cssText='position:fixed;left:50%;top:16px;transform:translateX(-50%);background:#ffb526;color:#2a1a05;font-weight:800;padding:12px 18px;border-radius:14px;z-index:20;box-shadow:0 8px 20px #0007;max-width:92vw;text-align:center';document.body.append(e)}
 e.textContent=s;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',2600)}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas');c.width=innerWidth;c.height=innerHeight;c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:30';document.body.append(c);
 const x=c.getContext('2d'),E_=(EFX[S.efx]||EFX[0]).e,P=Array.from({length:E_?60:120},()=>({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:-Math.random()*12-4,c:['#fff1c4','#f6d48a','#e8c27a','#d9a443','#b8862e','#fff8e6'][Math.random()*6|0],r:Math.random()*6+3,a:Math.random()*6,e:E_?E_[Math.random()*E_.length|0]:null}));let f=0;x.font='26px serif';x.textAlign='center';
 (function loop(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.e?p.a*.2:p.a);p.e?x.fillText(p.e,0,0):x.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6);x.restore()});if(++f<110)requestAnimationFrame(loop);else c.remove()})()}
function resultCard(res,d){const W=1200,H=630,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const col={w:['#2f3a8f','#1f6b6b'],l:['#3a2f5f','#2b3352'],d:['#2b4a6b','#2d3352']}[res];
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 const rg=x.createRadialGradient(W*.78,H*.45,20,W*.78,H*.45,420);rg.addColorStop(0,'#f3b24a55');rg.addColorStop(1,'transparent');x.fillStyle=rg;x.fillRect(0,0,W,H);
 // taxta
 const bx=720,by=100,cs=50;x.save();x.translate(bx+cs*4,by+cs*4);x.rotate(-.12);x.translate(-cs*4,-cs*4);
 x.fillStyle='#4b2f1f';x.beginPath();x.roundRect(-14,-14,cs*8+28,cs*8+28,18);x.fill();
 for(let r=0;r<8;r++)for(let q=0;q<8;q++){x.fillStyle=(r+q)%2?'#8a5b3b':'#ecdcbd';x.fillRect(q*cs,r*cs,cs,cs)}
 const pcs=[[1,2,0],[2,5,0],[3,4,1],[4,1,1],[5,6,1],[6,3,1],[2,1,0]];
 pcs.forEach(([r,q,w])=>{const cx=q*cs+cs/2,cy=r*cs+cs/2;x.fillStyle='#0006';x.beginPath();x.arc(cx,cy+4,cs*.38,0,7);x.fill();
  x.fillStyle=w?'#f4ecdc':'#262626';x.beginPath();x.arc(cx,cy,cs*.38,0,7);x.fill();x.strokeStyle=w?'#cbbd9f':'#555';x.lineWidth=3;x.beginPath();x.arc(cx,cy,cs*.26,0,7);x.stroke()});
 x.font='34px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('👑',3*cs+cs/2,4*cs+cs/2-2);x.restore();
 x.textAlign='left';x.textBaseline='alphabetic';
 x.fillStyle='#f3b24a';x.font='800 40px Fredoka,sans-serif';x.fillText('♛ '+t('cardT'),70,110);
 x.fillStyle='#fff';const T_=res==='w'?t('win'):res==='d'?t('drawN'):t('loss');let fs=108;do{x.font=`800 ${fs}px Fredoka,sans-serif`;fs-=4}while(x.measureText(T_).width>620&&fs>40);x.fillText(T_,66,250);
 let y=330;if(d){const tx=(d>0?'+':'')+d;x.font='800 44px Fredoka,sans-serif';const w=x.measureText(tx).width+44;x.fillStyle=d>0?'#7fd88a':'#e2553f';x.beginPath();x.roundRect(70,y-44,w,64,32);x.fill();x.fillStyle='#14202a';x.fillText(tx,92,y+4);
  x.fillStyle='#fff';x.font='600 44px Fredoka,sans-serif';x.fillText(t('rating')+' '+S.rating,70+w+24,y+4)}
 else{x.fillStyle='#fff';x.font='600 44px Fredoka,sans-serif';x.fillText(t('rating')+' '+S.rating,70,y+4)}
 x.fillStyle='#d6d9ee';x.font='34px Fredoka,sans-serif';x.fillText(league(S.rating)+' · '+t('lvl')+' '+lvlOf(S.xp)+(S.streak>1?' · 🔥 '+S.streak:''),70,410);
 const st=t('shareTxt').replace(' 👇','');let f2=32;do{x.font=`800 ${f2}px Fredoka,sans-serif`;f2-=2}while(x.measureText(st).width>1000&&f2>18);const sw=x.measureText(st).width;x.fillStyle='#f3b24a';x.beginPath();x.roundRect(70,522,sw+60,76,38);x.fill();x.fillStyle='#2a1a05';x.fillText(st,100,571);
 return c.toDataURL('image/png')}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function addCoins(n){S.coins+=n;save();sfx.coin();vib('n','success');render(document.querySelector('.scr.on').id.slice(2))}
function task(i,n=1){S.tasks.v[i]+=n;save()}
document.addEventListener('click',e=>{
 const lt=e.target.closest('[data-lt]');if(lt){ltab=+lt.dataset.lt;render('rating')}
 const tk=e.target.closest('[data-tk]');if(tk){const i=+tk.dataset.tk;if(NET.on){if(tk.disabled)return;tk.disabled=true;api('/tasks/'+i+'/claim',{}).then(()=>{sfx.coin();netRefresh()}).catch(e=>{tk.disabled=false;netErr(e)});return}S.tasks.got[i]=1;addCoins(TREW[i])}
 const st=e.target.closest('[data-st]');if(st){stab=+st.dataset.st;render('shop');return}
 const buyX=(list,own,key,i)=>{const q=list[i];if(NET.on){netBuy({PIECES:'piece',CROWNS:'crown',EFX:'effect'}[list===PIECES?'PIECES':list===CROWNS?'CROWNS':'EFX']+':'+i,q.p);return}if(own.includes(i)){S[key]=i;save();render('shop');return}if(q.p<0){show('pay');return}if(S.coins>=q.p){S.coins-=q.p;own.push(i);S.bought=1;S[key]=i;save();sfx.coin();confetti();render('shop')}else dialog('🪙',t('noCoins'),'',[[t('adT'),()=>{show('tasks');$('adB').click()},1],['OK',()=>{}]])};
 const ps=e.target.closest('[data-ps]');if(ps){buyX(PIECES,S.ownP,'pskin',+ps.dataset.ps);hit(MAT[+ps.dataset.ps],1);return}
 const pv=e.target.closest('.pv');if(pv){const card=pv.closest('.skin'),b=card?.querySelector('[data-ps]');if(b)hit(MAT[+b.dataset.ps],1)}
 const cr=e.target.closest('[data-cr]');if(cr){buyX(CROWNS,S.ownC,'crown',+cr.dataset.cr);return}
 const sp=e.target.closest('[data-sp]');if(sp){const i=+sp.dataset.sp,q=STKP[i];if(NET.on){netBuy('stickers:'+i,q.p);return}if(q.p<0){show('pay');return}if(S.coins>=q.p){S.coins-=q.p;S.ownS.push(i);S.bought=1;save();sfx.coin();confetti();render('shop')}else dialog('🪙',t('noCoins'),'',[[t('adT'),()=>{show('tasks');$('adB').click()},1],['OK',()=>{}]]);return}
 const ef=e.target.closest('[data-ef]');if(ef){buyX(EFX,S.ownE,'efx',+ef.dataset.ef);return}
 const ex=e.target.closest('[data-ex]');if(ex){const k=S.efx;S.efx=+ex.dataset.ex;confetti();S.efx=k;return}
 const sk=e.target.closest('[data-sk]');if(sk){const i=+sk.dataset.sk,k=SKINS[i];if(NET.on){netBuy('board:'+i,k.p);return}
  if(S.owned.includes(i)){S.skin=i;save();render('shop')}
  else if(k.p<0)$('premB').click();
  else if(S.coins>=k.p){S.coins-=k.p;S.owned.push(i);S.bought=1;S.skin=i;save();sfx.coin();render('shop')}
  else dialog('🪙',t('noCoins'),'',[[t('adT'),()=>{show('tasks');$('adB').click()},1],['OK',()=>{}]])}
});
function yday(){const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
$('dailyB').onclick=()=>{if(S.day===today())return;if(NET.on){if(NET.dailyBusy)return;NET.dailyBusy=true;api('/daily/claim',{}).then(r=>{sfx.coin();confetti();toastG('+'+r.coins+' 🪙');return netRefresh()}).catch(netErr).finally(()=>{NET.dailyBusy=false});return}S.ls=S.day===yday()?S.ls+1:1;S.day=today();addCoins(DR[(S.ls-1)%7])};
$('langB').onclick=()=>dialog('🌐','Til / Язык','',LANGS.map(([c,n])=>[(c===S.lang?'✓ ':'')+n,()=>{S.lang=c;save();render('menu');if(NET.on)api('/me/settings',{lang:c}).catch(()=>{})},c===S.lang]),1);
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('link').textContent);$('copied').textContent=t('copied')}catch(e){$('copied').textContent=$('link').textContent}};
$('premB').onclick=()=>show('pay');
function showAd(done){let s=5;dialog('📺',t('adPlay'),`<p class="delta" id="adS">${s}</p><p class="mut">Adsgram / Monetag</p>`,[]);
 const iv=setInterval(()=>{s--;const e=$('adS');if(e)e.textContent=s;if(s<=0){clearInterval(iv);$('dlg').classList.remove('on');done()}},1000)}
$('adB').onclick=()=>showAd(()=>addCoins(50));
