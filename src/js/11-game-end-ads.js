// ---------- end, rating, ads
const BOT_SVG='<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#2d3352" stroke="#e9b356" stroke-width="1.5"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#e9b356" stroke-opacity=".45"/><path d="M8.4 14l3.6-4.4 3.6 4.4" stroke="#e9b356" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.4" cy="14" r="1.5" fill="#8fd19e"/><circle cx="12" cy="9.6" r="1.5" fill="#8fd19e"/><circle cx="15.6" cy="14" r="1.5" fill="#8fd19e"/></svg>';
function dialog(i,ti,body,btns,col){$('dBtns').style.flexDirection='';$('dBtns').classList.toggle('col',!!col);if(i==='BOT')$('dI').innerHTML=BOT_SVG.replace('class="bi"','class="bi big"');else if(DICO[i])$('dI').innerHTML=`<span class="gm dI${i==='🏳'?' red':''}">${gi(DICO[i],i==='🏳')}</span>`;else $('dI').textContent=i;$('dT').textContent=ti;$('dB').innerHTML=body;$('dBtns').innerHTML='';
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
 const body=(res!=='c'?`<img id="card" alt="" src="${resultCard(res,opp.bot?0:d)}">`:'')+`<p class="mut">${t('why')[why]}</p>`+(res==='c'?`<p>${t('noChange')}</p>`:'')+(res==='l'?`<p>${t('goodGame')}</p>`:'')+(res!=='c'?`<p>+${xpG} XP${coins?` · +${coins} 🪙`:''}</p>`:'')+(lvUp?`<p class="lvup">⭐ ${t('levelUp')} ${lvlOf(S.xp)}</p>`:'')+(S.streak>1?`<p>🔥 ${t('streak')}: ${S.streak}</p>`:'');
 const again=()=>{const go=()=>show(opp.bot?'bot':'search');(typeof NET==='undefined'||!NET.on)&&S.games%3===0&&res!=='c'?showAd(go):go()};
 setTimeout(()=>dialog(res==='c'?ti[0]:'',res==='c'?ti[1]:'',body,[[t('menu'),()=>show('menu')],[t('share'),()=>{show('invite');share(false)}],...(res!=='c'?[[t('rematch'),()=>{if(NET.on){opp.bot?netBot(opp.lvl??1):wsSend({type:'rematch.offer'})}else{show('game');newGame()}}]]:[]),[t('again'),again,1]]),500)}
