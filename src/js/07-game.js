// ---------- game
let kmv=0,fromSq=[0,0],B,turn,sel,partial,legal,timer,left,moveNo,last,over,newSq,capW,capB;
function newGame(){B=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
 turn=1;kmv=0;lastMv=null;animating=false;goneSq=null;sel=partial=null;moveNo=0;last=[];over=false;newSq='';capW=capB=0;$('msgs').innerHTML='';applySkin();
 if(opp.bot)$('gOav').innerHTML=BOT_SVG;else $('gOav').textContent=opp.name[0];$('gOnm').textContent=opp.bot?(opp.persona?opp.name+' · '+cpT(0):t('vsBot')+' · '+t('lv')[opp.lvl??1].split(' —')[0].split(' · ')[0]):opp.flag+' '+opp.name+' · '+opp.rating;if(!opp.bot&&(opp.ps||opp.cr))$('gOnm').textContent+=' · 🎨'+CROWNS[opp.cr].c;applySkin();$('gMnm').textContent=full()+' · '+S.rating;
 $('stk').innerHTML=[...new Set(S.ownS.flatMap(i=>STKP[i]?.l||[]))].map(s=>`<button data-s="${s}" aria-label="sticker">${s}</button>`).join('');$('sndB').innerHTML=gm(S.snd?'snd':'mute');renderPhrases();
 toast(t('yourMove'));startTurn()}
function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1100)}
function saveActive(){if(over)return;S.active={B,turn,moveNo,opp,capW,capB,kmv,ts:Date.now()};save()}
function startTurn(){saveActive();legal=moves(B,turn);draw();
 if(!legal.length)return finish(turn===1?'l':'w',turn===1?'noMoves':'oppNoMoves');
 const p=count();if(p.wk===1&&p.bk===1&&p.w===1&&p.b===1)return finish('d','kings');
 if(turn===1&&legal[0].cap.length)toast(t('mustCap'));
 left=60;clearInterval(timer);tick();timer=setInterval(tick,1000);
 if(turn===-1)setTimeout(function ai(){if(over||turn!==-1)return;if(animating)return setTimeout(ai,400);if(!maybeOppDrop())return;doMove(aiMove(B));if(!opp.bot&&Math.random()<.15)say(OPP_STK[Math.random()*9|0],false)},600+Math.random()*1000)}
function tick(){$('tMe').innerHTML=turn===1?gi('clock')+left:'';$('tOpp').innerHTML=turn===-1?gi('clock')+left:'';
 [$('tMe'),$('tOpp')].forEach(e=>e.classList.toggle('low',left<=10));$('pMe').classList.toggle('turn',turn===1);$('pOpp').classList.toggle('turn',turn===-1);
 if(turn===1&&left<=5&&left>0)sfx.tick();
 if(left--<=0){clearInterval(timer);if(moveNo<2)return finish('c','first');finish(turn===1?'l':'w',turn===1?'time':'oppTime')}}
function count(){let w=0,b=0,wk=0,bk=0;for(const r of B)for(const v of r){if(v>0){w++;if(v===2)wk++}if(v<0){b++;if(v===-2)bk++}}return{w,b,wk,bk}}
function draw(){const iAmBlack=typeof NET!=='undefined'&&!!NET.game&&NET.game.you==='BLACK',col=mine=>mine!==iAmBlack?'w':'b';const must=new Set(turn===1&&legal[0]?.cap.length?legal.map(m=>m.path[0].join()):[]),hints=new Set();
 if(sel&&turn===1){const pre=partial||[sel];legal.filter(m=>pre.every((p,i)=>m.path[i]&&m.path[i][0]===p[0]&&m.path[i][1]===p[1])).forEach(m=>{const n=m.path[pre.length];if(n)hints.add(n.join())})}
 const cur=(partial?partial[partial.length-1]:sel)?.join();let h='';
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=B[r][c],k=r+','+c;
  const coord=(c===0?`<span class="co r">${iAmBlack?r+1:8-r}</span>`:'')+(r===7?`<span class="co f">${'abcdefgh'[iAmBlack?7-c:c]}</span>`:'');
  h+=`<div class="c ${(r+c)%2?'d':'l'} ${cur===k?'sel':''} ${hints.has(k)?'hint':''} ${last.includes(k)?'last':''}" data-r="${r}" data-c="${c}">${v?`<div class="p ${col(v>0)} ${must.has(k)&&!sel?'must':''} ${turn===1&&!sel&&!over&&!must.size&&legal.some(m=>m.path[0][0]===r&&m.path[0][1]===c)?'can'+(moveNo<1?' first':''):''} ${newSq===k?'new':''}" ${newSq===k?`style="--dx:${fromSq[1]-c};--dy:${fromSq[0]-r}"`:''}>${Math.abs(v)===2?`<span class="cr">${CROWNS[v>0||S.showOpp===false||!opp?S.crown:(opp.cr??S.crown)].c}</span>`:''}</div>`:goneSq&&goneSq.k===k?`<div class="p ${col(!!goneSq.w)} gone"></div>`:''}${coord}</div>`}
 $('board').innerHTML=h;newSq='';document.querySelector('.bw').classList.toggle('myturn',turn===1&&!over);
 const P_=count(),lab={uz:['urdi','qoldi'],ru:['взял','осталось'],tg:['зад','монд'],ky:['урду','калды'],uzc:['урди','қолди'],kaa:['urdı','qaldı']}[S.lang]||(S.lang==='kk'?['ұрды','қалды']:['took','left']);$('gMc').innerHTML=`<span class="capn">${gi('target')}${capB} ${lab[0]}</span> · ${P_.w} ${lab[1]} <span class="capi">${(iAmBlack?'⚪':'⚫').repeat(capB)}</span>`;$('gOc').innerHTML=`<span class="capn">${gi('target')}${capW} ${lab[0]}</span> · ${P_.b} ${lab[1]} <span class="capi">${(iAmBlack?'⚫':'⚪').repeat(capW)}</span>`}
$('board').onclick=e=>{const el=e.target.closest('.c');if(!el||turn!==1||over||animating)return;const r=+el.dataset.r,c=+el.dataset.c;
 if(!partial&&side(B[r][c])===1&&legal.some(m=>m.path[0][0]===r&&m.path[0][1]===c)){sel=[r,c];vib('s');softTap(0,.1,1700);draw();return}
 if(!sel)return;const nx=[...(partial||[sel]),[r,c]];
 const cand=legal.filter(m=>nx.every((p,i)=>m.path[i]&&m.path[i][0]===p[0]&&m.path[i][1]===p[1]));
 if(!cand.length)return;const done=cand.find(m=>m.path.length===nx.length);
 if(done)doMove(done);else{partial=nx;softTap(0,.14,1500);draw()}};
let animating=false,goneSq=null,lastBefore=null,lastMv=null;
function playSeq(before,m,done){const s=m.path[0],v0=before[s[0]][s[1]];let i=1;
 const step=()=>{if(i>=m.path.length){goneSq=null;return done()}
  const nb=before.map(r=>r.slice());nb[s[0]][s[1]]=0;for(let k=0;k<i&&k<m.cap.length;k++){const q=m.cap[k];nb[q[0]][q[1]]=0}
  let v=v0;if(Math.abs(v)===1&&m.path.slice(0,i+1).some(([r])=>(v===1&&r===0)||(v===-1&&r===7)))v*=2;
  const to=m.path[i];nb[to[0]][to[1]]=v;const g=m.cap[i-1];goneSq=g?{k:g.join(),w:before[g[0]][g[1]]>0}:null;
  B=nb;fromSq=m.path[i-1];newSq=to.join();last=[m.path[i-1].join(),to.join()];draw();if(g){sfx.cap(v0>0?1:-1);if(i>1)toast('×'+i)}
  i++;setTimeout(step,m.cap.length?520:0)};step()}
function doMove(m){if(animating)return;const before=B;lastBefore=before;lastMv=m;clearInterval(timer);sel=partial=null;
 if(turn===1){if(m.cap.length){goneSq=null;const g=m.cap.at(-1);goneSq={k:g.join(),w:before[g[0]][g[1]]>0};setTimeout(()=>{goneSq=null},500)}fromSq=m.path.at(-2)||m.path[0];finishMove(before,m);return}
 animating=true;playSeq(before,m,()=>{animating=false;finishMove(before,m)})}
function replayLast(){if(animating||!lastMv||over&&!B)return;const cur=B,keep=[last,newSq,fromSq];animating=true;clearInterval(timer);
 playSeq(lastBefore,lastMv,()=>{B=cur;[last,newSq,fromSq]=keep;animating=false;draw();if(!over){tick();timer=setInterval(tick,1000)}})}
function finishMove(before,m){const s=m.path[0],v=before[s[0]][s[1]];kmv=(Math.abs(v)===2&&!m.cap.length)?kmv+1:0;B=apply(before,m);const e=m.path[m.path.length-1];
 last=[s.join(),e.join()];newSq=e.join();fromSq=turn===1?(m.path.at(-2)||s):s;sel=partial=null;moveNo++;clearInterval(timer);
 if(m.cap.length){turn===1?(capB+=m.cap.length,task(2,m.cap.length)):capW+=m.cap.length;if(turn===1)sfx.cap(1);vib('i','light');if(turn===1&&m.cap.length>1){toast(t('combo')[Math.min(4,m.cap.length)]);setTimeout(()=>sfx.combo(m.cap.length),200);confetti();shake()}}else{sfx.move(turn);vib('i','light')}
 if(Math.abs(v)===1&&Math.abs(B[e[0]][e[1]])===2){setTimeout(sfx.king,250);toast('👑 '+t('king'));if(turn===1){confetti();vib('n','success')}}
 const p=count();if(!p.b){draw();return finish('w','oppNone')}if(!p.w){draw();return finish('l','meNone')}
 if(kmv>=30){draw();return finish('d','stall')}
 turn=-turn;startTurn()}
