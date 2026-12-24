// ---------- end, rating, ads
const BOT_SVG='<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#2d3352" stroke="#e9b356" stroke-width="1.5"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#e9b356" stroke-opacity=".45"/><path d="M8.4 14l3.6-4.4 3.6 4.4" stroke="#e9b356" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.4" cy="14" r="1.5" fill="#8fd19e"/><circle cx="12" cy="9.6" r="1.5" fill="#8fd19e"/><circle cx="15.6" cy="14" r="1.5" fill="#8fd19e"/></svg>';
function dialog(i,ti,body,btns,col){$('dlg').classList.remove('endD','ew','ed','el');$('dBtns').style.flexDirection='';$('dBtns').classList.toggle('col',!!col);if(i==='BOT')$('dI').innerHTML=BOT_SVG.replace('class="bi"','class="bi big"');else if(DICO[i])$('dI').innerHTML=`<span class="gm dI${i==='🏳'?' red':''}">${gi(DICO[i],i==='🏳')}</span>`;else $('dI').textContent=i;$('dT').textContent=ti;$('dB').innerHTML=body;$('dBtns').innerHTML='';
 btns.forEach(([l,f,p])=>{const b=document.createElement('button');b.textContent=l;if(p)b.className='pri';b.onclick=()=>{$('dlg').classList.remove('on');f()};$('dBtns').append(b)});$('dlg').classList.add('on')}
$('resB').onclick=()=>!over&&dialog('🏳',t('resignQ'),`<p class="mut">${t('resignS')}</p>`,[[t('no'),()=>{}],[t('yes'),()=>finish('l','resigned'),1]]);
$('drawB').onclick=()=>{if(over||moveNo<2)return;say('🤝',true);toast(t('offered'));const ok=evalB(B)>=-.3&&Math.random()<.6;
 setTimeout(()=>ok?finish('d','agreed'):(say('😅',false),toast(t('refused'))),1100)};
function finish(res,why){if(over)return;over=true;delete S.active;clearInterval(oppIv);$('oppBar')?.remove();clearInterval(timer);let d=0,coins=0;
 if(res!=='c'){S.games++;task(1);
  if(!opp.bot){const ex=1/(1+10**((opp.rating-S.rating)/400)),sc=res==='w'?1:res==='d'?.5:0;d=Math.round(32*(sc-ex))}
  if(res==='w'){S.streak=S.streak>0?S.streak+1:1;S.w++;task(0);coins=20;if(!opp.bot&&S.streak>1)d+=Math.min(10,2*(S.streak-1))}
  else if(res==='l'){S.streak=S.streak<0?S.streak-1:-1;S.l++;if(!opp.bot&&S.streak<-1)d-=Math.min(10,2*(-S.streak-1))}
  else{S.streak=0;S.d++;coins=5}
  S.maxStreak=Math.max(S.maxStreak,S.streak);
  var xpG=res==='w'?30:res==='d'?15:10,lv0=lvlOf(S.xp);S.xp+=xpG;var lvUp=lvlOf(S.xp)>lv0;if(lvUp)coins+=50;
  if(S.tour&&!opp.bot)S.tp=(S.tp||0)+(res==='w'?3:res==='d'?1:0)*10;
  // online: show what the server really paid (the balance itself is refreshed from the server afterwards)
  const ns=typeof NET!=='undefined'&&NET.sum&&NET.sum.outcome?NET.sum:null;if(ns){d=ns.ratingDelta|0;coins=ns.coins|0;xpG=ns.xp|0;lvUp=!!ns.levelUp}
  S.rating+=d;S.coins+=coins;S.hist.push({o:opp.bot?'◉ '+t('vsBot'):opp.name,d,r:res});save()}
 res==='w'?(sfx.win(),confetti()):res==='l'&&sfx.lose();vib('n',res==='w'?'success':'warning');
 const ti={w:['🏆',t('win')],l:['😔',t('loss')],d:['🤝',t('drawN')],c:['⏱',t('cancelled')]}[res];
 // end of game: black-gold card (medal, headline, rating change, rewards); 'c' (cancelled) keeps the plain dialog
 const why_=t('why')[why]||'';
 const body=res==='c'?`<p class="mut">${why_}</p><p>${t('noChange')}</p>`:
  `<div class="endM">${endMedal(res)}</div><h1 class="endT">${ti[1].replace(/!$/,'')}</h1>`
  +`<p class="endVs">${esc(S.name)}  vs  ${esc(opp.bot?t('vsBot'):opp.name||'')}</p>`
  +`<div class="endR"><small>${t('rating')}</small><b>${S.rating}</b>${d?`<span class="dl ${d>0?'up':'dn'}">${d>0?'+':'\u2212'}${Math.abs(d)}</span>`:''}</div>`
  +(why_?`<p class="mut endWhy">${why_}</p>`:'')+(res==='l'?`<p class="endGg">${t('goodGame')}</p>`:'')
  +`<div class="endRw"><span>${gi('star')}+${xpG} XP</span>${coins?`<span>${gi('coin')}+${coins}</span>`:''}${S.streak>1?`<span>${gi('flame')}${S.streak}</span>`:''}</div>`
  +(lvUp?`<p class="lvup">${t('levelUp')} ${lvlOf(S.xp)}</p>`:'')
  +`<img id="card" alt="" hidden src="${resultCard(res,opp.bot?0:d)}">`;
 const again=()=>{const go=()=>show(opp.bot?'bot':'search');(typeof NET==='undefined'||!NET.on)&&S.games%3===0&&res!=='c'?showAd(go):go()};
 const menu=[t('menu'),()=>show('menu')],shareB=[t('share'),()=>{show('invite');share(false)}],
  rematch=[t('rematch'),()=>{if(NET.on){opp.bot?netBot(opp.lvl??1):wsSend({type:'rematch.offer'})}else{show('game');newGame()}}];
 // one gold button: Share after a win or draw, Rematch after a loss
 const btns=res==='c'?[menu,shareB,[t('again'),again,1]]:res==='l'?[[...rematch,1],menu,[t('again'),again]]:[[...shareB,1],menu,rematch,[t('again'),again]];
 setTimeout(()=>{dialog(res==='c'?ti[0]:'',res==='c'?ti[1]:'',body,btns);if(res!=='c')$('dlg').classList.add('endD','e'+res)},500)}
// gold crown (win), silver handshake (draw), dark flag (loss), with laurels for a win
function endMedal(res){const ic={w:'<path d="M3 8l4.5 4 4.5-7 4.5 7L21 8l-2 11H5z"/><path d="M6 16h12"/>',d:GI.hand,l:GI.flag}[res];
 const lau=res==='w'?'<svg class="endL" viewBox="0 0 190 110" aria-hidden="true"><path d="M60 100C25 90 12 60 22 22M130 100c35-10 48-40 38-78"/><g><ellipse cx="22" cy="40" rx="5" ry="11" transform="rotate(-20 22 40)"/><ellipse cx="22" cy="62" rx="5" ry="11" transform="rotate(-45 22 62)"/><ellipse cx="34" cy="82" rx="5" ry="11" transform="rotate(-65 34 82)"/><ellipse cx="168" cy="40" rx="5" ry="11" transform="rotate(20 168 40)"/><ellipse cx="168" cy="62" rx="5" ry="11" transform="rotate(45 168 62)"/><ellipse cx="156" cy="82" rx="5" ry="11" transform="rotate(65 156 82)"/></g></svg>':'';
 return lau+`<span class="endC"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg></span>`}
