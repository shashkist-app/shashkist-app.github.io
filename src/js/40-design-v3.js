// ---------- design v3: daily gift on top, gold icons instead of emoji, podium lists, Premium first in the shop
// Texts: small {uz,ru,en} table, same fallback rule as 37-home-v2.js.
const HV3={uz:{you:'Siz',go:'Qatnashish',days:'30 kun',left:'qoldi',st:["G'alaba","Mag'lubiyat",'Durang']},
 ru:{you:'Вы',go:'Участвовать',days:'30 дней',left:'осталось',st:['Победы','Поражения','Ничьи']},
 en:{you:'You',go:'Join',days:'30 days',left:'left',st:['Wins','Losses','Draws']}};
const hv3=k=>{const l=S.lang;if(HV3[l])return HV3[l][k];if(l==='uzc')return typeof HV3.uz[k]==='string'?cyr(HV3.uz[k]):HV3.uz[k].map(cyr);if(l==='kaa')return HV3.uz[k];
 return (['kk','ky','tg','tk','az'].includes(l)?HV3.ru:HV3.en)[k]};

// extra line icons for the emoji swap below
Object.assign(GI,{
 bolt:'<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12z"/>',
 crown:'<path d="M3.5 8l4.5 4 4-7 4 7 4.5-4-2 11h-13z"/><path d="M5.5 19h13"/>',
 xmark:'<path d="M6 6l12 12M18 6L6 18"/>',
 warn:'<path d="M12 4L2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
 bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4.5M2 13v3M22 13v3"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'});

// ---------- emoji -> gold icon, everywhere except what players send each other and the shop previews
// (chat, stickers, emotes, phrases, crowns on the pieces, shop item previews stay as they are)
const COIN_SVG='<svg class="eic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#e9b356"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#a8761f" stroke-width="1.6"/></svg>';
const STAR_SVG='<svg class="eis" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>';
const EMO_MAP={'🪙':'COIN','⭐':'STAR','🌟':'STAR','🏆':'trophy','✅':'check','🔒':'lock','🎨':'brush','🔥':'flame','⚔':'swords','🎁':'gift','💎':'gem','📺':'tv','🎮':'pad',
 '🔁':'replay','🤝':'hand','🏳':'flag','📊':'chart','🌐':'globe','⚡':'bolt','❌':'xmark','⚠':'warn','🤖':'bot','🎉':'spark','👀':'eye','📡':'signal','⏳':'hourglass','⏱':'clock',
 '😔':'sad','👑':'crown','▶':'play','🐣':'','🙂':'','😤':'','🧠':'','💡':'','😠':'','🐞':'','💀':'','🐉':'','👇':'','🟢':''};
const EMO_RX=new RegExp('('+Object.keys(EMO_MAP).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','gu');
const EMO_SKIP='#chat,.bub,.emoPop,#emoBar,#phrBox,#stk,.pv,.cr,#board,#wBoard,canvas,script,style,textarea,title,.langs,[data-keep-emoji]';
function emoIcon(k){const v=EMO_MAP[k];if(v==='COIN')return COIN_SVG;if(v==='STAR')return STAR_SVG;return gi(v)}
function swapEmoji(tn){const s=tn.nodeValue;if(!s)return;EMO_RX.lastIndex=0;if(!EMO_RX.test(s))return;const p=tn.parentElement;if(!p||p.closest(EMO_SKIP))return;
 EMO_RX.lastIndex=0;const fr=document.createDocumentFragment();let i=0,m;
 while((m=EMO_RX.exec(s))){let a=s.slice(i,m.index);const k=m[1];
  if(EMO_MAP[k]===''){i=m.index+m[0].length;if(s[i]===' ')i++;if(a)fr.append(a);continue}
  if(a)fr.append(a);const sp=document.createElement('span');sp.className='ei';sp.innerHTML=emoIcon(k);fr.append(sp);i=m.index+m[0].length}
 if(i<s.length)fr.append(s.slice(i));tn.replaceWith(fr)}
function swapIn(el){if(!el)return;if(el.nodeType===3)return swapEmoji(el);if(el.nodeType!==1||el.closest(EMO_SKIP))return;
 const w=document.createTreeWalker(el,4),L=[];let n;while((n=w.nextNode()))L.push(n);L.forEach(swapEmoji)}
try{new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')swapEmoji(m.target);else m.addedNodes.forEach(swapIn)}})
 .observe(document.body,{childList:true,subtree:true,characterData:true})}catch(_){}
swapIn(document.body);

// ---------- home: weekly tournament card (prototype only: hidden online like the Tournament tab)
(function(){const m=$('s-menu');if(!m||$('tour3'))return;const b=document.createElement('button');b.id='tour3';b.className='tour3';b.dataset.go='tour';
 b.innerHTML=`${gm('trophy')}<span class="x"><b id="t3T"></b><small id="t3S"></small></span><span class="go" id="t3G"></span>`;m.append(b)})();
function home3(){const end=new Date();end.setDate(end.getDate()+((7-end.getDay())%7||7));end.setHours(23,59,0,0);const ms=end-new Date();
 const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};set('t3T',t('tourT'));set('t3S','5 000 ⭐ · '+Math.floor(ms/864e5)+'d '+Math.floor(ms/36e5%24)+'h '+hv3('left'));set('t3G',hv3('go'))}

// ---------- lists: avatars, a podium for the top three, your own row pinned above the menu
function av3(name){return `<span class="av3">${esc((String(name||'?').replace(/^[^\p{L}\p{N}]+/u,'')[0]||'?').toUpperCase())}</span>`}
function listV3(box){if(!box)return;[...box.querySelectorAll('.lb')].forEach((r,i)=>{if(r.querySelector('.av3'))return;const nm=r.querySelector('.x')?.textContent||'?';const n=r.querySelector('.n');
 if(n){if(i<3&&!n.querySelector('svg'))n.innerHTML=gmed(i);n.insertAdjacentHTML('afterend',av3(nm))}})}
function rating3(){const L=$('lead');if(!L)return;let P=$('ldPod');if(!P){P=document.createElement('div');P.id='ldPod';L.before(P)}
 const rows=[...L.querySelectorAll('.lb')],top=rows.slice(0,3).map(r=>({nm:r.querySelector('.x')?.textContent||'?',pt:[...r.querySelectorAll('b')].pop()?.textContent||'',pid:r.dataset.pid,you:r.classList.contains('you')}));
 listV3(L);rows.forEach((r,i)=>r.classList.toggle('inPod',i<3&&rows.length>=3));
 P.hidden=rows.length<3;if(!P.hidden)P.innerHTML=[1,0,2].map(i=>{const p=top[i];return `<div class="pd ${['pdA','pdB','pdC'][i]}${p.you?' you':''}"${p.pid?` data-pid="${+p.pid}"`:''}><div class="ring">${av3(p.nm)}</div><b class="nm">${esc(p.nm.split('#')[0])}</b><span class="pt">${esc(p.pt)}</span><div class="st">${i+1}</div></div>`}).join('');
 let M=$('ldMe');if(!M){M=document.createElement('div');M.id='ldMe';M.className='ldMe';document.body.append(M)}
 const yi=rows.findIndex(r=>r.classList.contains('you'));M.hidden=yi<5;
 if(yi>=5){const r=rows[yi];M.innerHTML=`<span class="n">${yi+1}</span>${av3(S.name)}<span class="x"><b>${hv3('you')}</b><small>${esc(full())}</small></span><b>${esc([...r.querySelectorAll('b')].pop()?.textContent||'')}</b>`}}

// ---------- shop and pay: Premium at the top in gold, coin packs show their bonus
(function(){const sh=$('s-shop'),pb=$('premB'),pc=pb?.closest('.card');if(sh&&pc&&!pc.classList.contains('prem3')){pc.classList.add('prem3');
 const h=sh.querySelector('h2');h&&h.after(pc);const b=pc.querySelector('b');if(b)b.innerHTML=`<span class="pcr">${gi('crown')}</span><span>Shashkist Premium<small id="p3D"></small></span>`;
 pc.querySelector('[data-t="premS"]')?.insertAdjacentHTML('afterend','<ul class="p3L" id="p3L"></ul>')}
 const pp=$('s-pay')?.querySelector('[data-pk="prem"]')?.closest('.card');if(pp){pp.removeAttribute('style');pp.classList.add('prem3','pay3');pp.querySelector('.mut')?.removeAttribute('style')}})();
function prem3(){const L=$('p3L');if(L){L.innerHTML=String(t('premS')||'').split(/\s*[,،]\s*/).filter(Boolean).map(x=>`<li>${gi('check')}<span>${esc(x)}</span></li>`).join('')}
 const d=$('p3D');if(d)d.textContent=hv3('days');const pk=$('s-pay')?.querySelector('[data-pk="prem"]');if(pk)pk.textContent='⭐ 150 Stars · '+hv3('days')}
function pay3(){const base=PACKS[0][0]/PACKS[0][1];document.querySelectorAll('#packs [data-pk]').forEach(b=>{const p=PACKS[+b.dataset.pk];if(!p||b.querySelector('.bn'))return;
 const bonus=Math.round((p[0]/p[1])/base*100-100);if(bonus>0)b.insertAdjacentHTML('beforeend',`<span class="bn">+${bonus}%</span>`)})}

// ---------- profile: plain stat labels (the win dialog says "Victory!", the profile says "Wins")
function profile3(){const L=hv3('st');document.querySelectorAll('#stats .mut').forEach((e,i)=>{if(L[i])e.textContent=L[i]})}

const _r3=render;render=function(id){const r=_r3(id);try{
 if(id==='menu')home3();if(id==='rating')rating3();if(id==='tour')listV3($('tourL'));if(id==='profile')profile3();
 if(id==='shop'||id==='pay')prem3();if(id==='pay')pay3()}catch(e){console.error(e)}
 const M=$('ldMe');if(M&&!$('s-rating')?.classList.contains('on'))M.hidden=true;return r};
const _sh3=show;show=function(id){const r=_sh3(id);const M=$('ldMe');if(M&&id!=='rating')M.hidden=true;return r};
// "back to game" pill must go as soon as the game is over, not on the next screen change
const _fin3=finish;finish=function(...a){const r=_fin3.apply(this,a);const g=$('retG');if(g)g.hidden=true;return r};
home3();prem3();
