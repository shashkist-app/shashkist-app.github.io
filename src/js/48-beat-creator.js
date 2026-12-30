// ---------- the first win against the maker of the game: a win dialog of its own, a mark in the profile and on the player card.
// The server decides everything: summary.founderGift (coins, once per player) and profile.founderWin {at, name}. It is never sold.
GI.beat='<path d="M12 2.2C14.6 4 17.4 4.8 20.3 4.9V11.6C20.3 16.6 16.8 20.1 12 22C7.2 20.1 3.7 16.6 3.7 11.6V4.9C6.6 4.8 9.4 4 12 2.2Z"/><path d="M7.8 9.2l2.3 2 1.9-3.3 1.9 3.3 2.3-2-1 5.8H8.8z"/>';
// {c} is the CREATOR label: the same English word in every language and script
const BCT={
 uz:{t1:"{c}'ni",t2:"yutdingiz!",mark:"{c}'ni yutdim",badge:"\"{c}'ni yutdim\" belgisi",keep:"Profilingizda qoladi. Sotib olib bo'lmaydi",coins:"+{n} tanga",once:"Bir marta beriladi",won:"{c}'ni yutgan",over:"{n} ustidan g'alaba"},
 ru:{t1:"Победа над",t2:"{c}!",mark:"Победа над {c}",badge:"Знак «Победа над {c}»",keep:"Останется в профиле. Купить его нельзя",coins:"+{n} монет",once:"Даётся один раз",won:"Победа над {c}",over:"Соперник: {n}"},
 en:{t1:"You beat the",t2:"{c}!",mark:"Beat the {c}",badge:"\"Beat the {c}\" mark",keep:"Stays in your profile. It cannot be bought",coins:"+{n} coins",once:"Given once",won:"Beat the {c}",over:"Won against {n}"}};
const bct=(k,n)=>(BCT[S.lang]||(S.lang==='uzc'?deep(BCT.uz,cyrS):S.lang==='kaa'?BCT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?BCT.ru:BCT.en))[k].replace('{c}',FD_LABEL).replace('{n}',()=>n??'');
const beatPill=()=>`<span class="bcP">${gi('beat')}${esc(bct('mark'))}</span>`;

// the win dialog: 11-game-end-ads.js opens it after 500 ms, 43-retention.js adds the share buttons after 540
const _finBc=finish;finish=function(res,why){const gift=typeof NET!=='undefined'&&NET.ending&&NET.sum?NET.sum.founderGift|0:0,rated=!!(NET.sum&&NET.sum.ratingDelta),paid=!!(NET.sum&&(NET.sum.xp||NET.sum.coins));
 const r=_finBc.apply(this,arguments);if(gift>0&&res==='w')setTimeout(()=>beatDialog(gift,rated,paid),520);return r};
function beatDialog(gift,rated,paid){const D=$('dlg'),b=$('dB');if(!D.classList.contains('on')||!D.classList.contains('ew'))return;
 const ic=b.querySelector('.endC svg'),h=b.querySelector('.endT'),vs=b.querySelector('.endVs');if(!ic||!h||!vs)return;D.classList.add('bcD');
 ic.innerHTML=GI.beat;h.innerHTML=`${esc(bct('t1'))}<br>${esc(bct('t2'))}`;
 vs.innerHTML=`${esc(S.name)}  vs  <span class="fdN">${esc(opp.name||'')}</span>`;founderMark(vs,true);
 // a friendly game gives no XP or coins: rows that would only show zeros are left out
 b.querySelector('.endWhy')?.remove();if(!rated)b.querySelector('.endR')?.remove();if(!paid)b.querySelector('.endRw')?.remove()
 vs.insertAdjacentHTML('afterend',`<div class="bcG"><div>${gi('beat')}<span><b>${esc(bct('badge'))}</b><small>${esc(bct('keep'))}</small></span></div>`
  +`<div>${gi('coin')}<span><b>${esc(bct('coins',gift))}</b><small>${esc(bct('once'))}</small></span></div></div>`)}
const _dgBc=dialog;dialog=function(...a){$('dlg').classList.remove('bcD');return _dgBc(...a)};

// own profile: the mark under the name and a card with the date
function paintBeat(){const u=$('uid');if(!u)return;$('bcMe')?.remove();$('bcW')?.remove();const w=S.founderWin;if(!w)return;
 u.insertAdjacentHTML('afterend',`<div id="bcMe">${beatPill()}</div>`);
 const at=new Date(w.at),d=isNaN(at)?'':mDate(at);
 u.closest('.card').insertAdjacentHTML('afterend',`<div class="card bcW" id="bcW"><span class="bcM">${gi('beat')}</span><span class="x"><b>${esc(bct('won'))}</b><small>${w.name?esc(bct('over',w.name)):''}</small><small>${esc(d)}</small></span></div>`)}
const _apBc=applyProfile;applyProfile=function(p){_apBc(p);S.founderWin=p.founderWin||null;paintBeat()};
const _rBc=render;render=function(id){const r=_rBc(id);if(id==='profile')paintBeat();return r};
// the card other players see
const _fcBc=founderCard;founderCard=function(p){_fcBc(p);if(p.founderWin)$('pcNm')?.insertAdjacentHTML('afterend',`<div class="bcC">${beatPill()}</div>`)};
