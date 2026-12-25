// ---------- rating: the top three on gold, silver and bronze pedestals, and the way up for everybody else.
// First place gets a sun of pointed rays: the crown means Premium, the laurel and the shield mean CREATOR.
// Called by rating3() (40-design-v3.js). Founder marks (47) and photos (49) are laid over .pd, .av3 and .nm afterwards.
const PDT={uz:{free:"Bu joy bo'sh",up:"{n}-o'ringa <em>{p}</em> · top 3 ga <em>{q} ochko</em>",top:'Top 3 ga <em>{q} ochko</em> qoldi',win:"<em>{n}-o'rin bo'sh:</em> yuting va egallang",week:'Top 3 uchun bu hafta <em>+{q} ochko</em> kerak'},
 ru:{free:'Место свободно',up:'До {n}-го места <em>{p}</em> · до топ-3 <em>{q}</em>',top:'До топ-3 очков: <em>{q}</em>',win:'<em>{n}-е место свободно:</em> победите и займите',week:'Для топ-3 на этой неделе нужно <em>+{q}</em>'},
 en:{free:'Free place',up:'<em>{p}</em> to place {n} · <em>{q} points</em> to top 3',top:'<em>{q} points</em> to top 3',win:'<em>Place {n} is free:</em> win and take it',week:'Top 3 takes <em>+{q} points</em> this week'}};
const pdT=(k,v={})=>(PDT[S.lang]||(S.lang==='uzc'?deep(PDT.uz,cyrS):S.lang==='kaa'?PDT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PDT.ru:PDT.en))[k].replace(/\{(\w)\}/g,(_,x)=>v[x]);

// drawings: metal gradients and rays once per podium, then a sun for the first place and plain rings for the other two
const PD_METAL={G:['#fff6d0','#f2cc6a','#9a6516','#f7d885','#7a4d0e'],S:['#ffffff','#cdd3de','#6b7280','#eef1f6','#555b67'],B:['#ffd9b0','#cf8a4e','#6a3713','#e6a771','#53290c']};
const PD_BACK=(()=>{const cx=180,cy=82,n=22,R=420,f=x=>x.toFixed(1),at=a=>f(cx+R*Math.cos(a))+' '+f(cy+R*Math.sin(a));
 return `<svg class="rays" viewBox="0 0 360 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><radialGradient id="pdR" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="230"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".42"/><stop offset="1" stop-color="#e8c27a" stop-opacity="0"/></radialGradient>`
  +Object.entries(PD_METAL).map(([k,s])=>`<linearGradient id="pd${k}" x1="0" y1="0" x2=".3" y2="1">${s.map((c,j)=>`<stop offset="${[0,.25,.5,.72,1][j]}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')
  +`</defs><path fill="url(#pdR)" d="${Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return `M${cx} ${cy}L${at(a)}L${at(a+Math.PI/n*.8)}z`}).join('')}"/></svg>`})();
const PD_SUN='<svg class="mtl" viewBox="0 0 120 120" aria-hidden="true">'+Array.from({length:32},(_,i)=>{const w=i%2?2.4:3.4;return `<path transform="rotate(${i*11.25} 60 60)" d="M${60-w} 17L60 ${i%2?8.5:1}L${60+w} 17z" fill="url(#pdG)"/>`}).join('')
 +'<circle cx="60" cy="60" r="43.4" fill="none" stroke="#2a1a05" stroke-width="8"/><circle cx="60" cy="60" r="43.6" fill="none" stroke="url(#pdG)" stroke-width="6"/><circle cx="60" cy="60" r="40.6" fill="none" stroke="#fff3cf" stroke-width=".7"/></svg>';
const pdRing=k=>`<svg class="mtl" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#0008" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="url(#pd${k})" stroke-width="9"/><circle cx="60" cy="60" r="56.5" fill="none" stroke="#fff6"/></svg>`;
const PD_FREE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

/** The three places. `top` holds 0-3 players {nm, pt, pid, you}; a missing one is drawn as a free place. */
function podiumHtml(top){return PD_BACK+[1,0,2].map(i=>{const p=top[i],c=['pdA','pdB','pdC'][i];
 return `<div class="pd ${c}${p?p.you?' you':'':' free'}"${p&&p.pid?` data-pid="${+p.pid}"`:''}><div class="hd">${p?(i?pdRing(i===1?'S':'B'):PD_SUN)+av3(p.nm):`<span class="fr3">${PD_FREE}</span>`}</div>`
  +`<b class="nm">${p?esc(p.nm):pdT('free')}</b><span class="pt">${p?esc(p.pt):'&nbsp;'}</span><div class="cap"></div><div class="st"><b>${i+1}</b>${p&&!i?'<i class="shn"></i>':''}</div></div>`}).join('')}

/** What the own row says: {n: place, line, pct, pt}, or null when there is nothing true to say. pts: points of every listed player, best first. */
function wayUp(pts,yi){const third=pts[2],week=ltab===0,from=week?0:1200; // 1200: everybody's first rating
 const pct=v=>Math.round(Math.max(3,Math.min(97,(v-from)/((third-from)||1)*100)));
 if(yi>=0){if(yi<3)return null;const me=pts[yi],q=third-me+1;
  return{n:yi+1,line:yi===3?pdT('top',{q}):pdT('up',{n:yi,p:pts[yi-1]-me+1,q}),pct:pct(me),pt:(week&&NET.on?'+':'')+me}}
 // not listed: the server sends the first 100 players who finished a game (in the week: only those who are up)
 if(!NET.on||!S.srvGames||!topNow().list)return null;
 if(week)return pts.length<3?{n:'–',line:pdT('win',{n:pts.length+1}),pct:0,pt:''}:{n:'–',line:pdT('week',{q:third+1}),pct:0,pt:''};
 return pts.length>=100?{n:'100+',line:pdT('top',{q:third-S.rating+1}),pct:pct(S.rating),pt:S.rating}:null}

function paintPodium(L,rows){let P=$('ldPod');if(!P){P=document.createElement('div');P.id='ldPod';L.before(P)}
 const pt=r=>[...r.querySelectorAll('b')].pop()?.textContent||'',top=rows.slice(0,3).map(r=>({nm:r.querySelector('.x')?.textContent||'?',pt:pt(r),pid:r.dataset.pid,you:r.classList.contains('you')}));
 rows.forEach((r,i)=>r.classList.toggle('inPod',i<3));
 // an empty list that did load shows three free places; while loading, after a failure or with no country there is no podium
 const c=NET.on?topNow():{};P.hidden=!rows.length&&!(c.list&&!c.list.length&&(ltab!==2||c.country));if(!P.hidden)P.innerHTML=podiumHtml(top);
 L.hidden=rows.length>0&&rows.length<=3; // everybody stands on the podium: no empty card under it
 let M=$('ldMe');if(!M){M=document.createElement('div');M.id='ldMe';M.className='ldMe';document.body.append(M)}
 const w=wayUp(rows.map(r=>parseInt(pt(r),10)||0),rows.findIndex(r=>r.classList.contains('you')));M.hidden=!w;
 if(w)M.innerHTML=`<span class="n">${w.n}</span>${av3(S.name)}<span class="x"><b>${hv3('you')}</b><small>${w.line}</small>${w.pct?`<span class="pg"><i style="width:${w.pct}%"></i></span>`:''}</span><b>${w.pt}</b>`}
Object.assign(window.__shkTest||{},{podium:{games:n=>S.srvGames=n,rating:n=>S.rating=n,lang:l=>{S.lang=l;render('rating')},me:(name,tag)=>{S.name=name;S.tag=tag}}}); // test hook
