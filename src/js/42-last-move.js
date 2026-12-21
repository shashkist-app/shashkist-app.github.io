// ------------------------------------------------------------ the opponent's last move stays visible on the board
// Before: the opponent's move only slid by once and its squares got a faint tint, so a player who looked away
// could not tell what moved, where, or which of their pieces were taken.
// Now, until the player moves: the start square has a gold ring, the end square is gold, an arrow shows the whole path
// (stops of a multi-jump get a dot), captured pieces leave a dashed red mark, and a row under the opponent card says
// the move in notation ("d6–e5", "b6:d4:f2") with a Replay button. Works vs the computer and online.
const LMT={uz:{moved:'Raqib yurdi',took:'Raqib urdi',lost:n=>n+' ta toshingiz olindi',last:'Oxirgi yurish',none:'Raqib hali yurmadi',mine:'Siz yurdingiz',again:'Qayta',stop:"To'xtat",rep:"Qayta ko'rsatilmoqda",turn:'Navbat sizda',opp:'raqib'},
 uzc:{moved:'Рақиб юрди',took:'Рақиб урди',lost:n=>n+' та тошингиз олинди',last:'Охирги юриш',none:'Рақиб ҳали юрмади',mine:'Сиз юрдингиз',again:'Қайта',stop:'Тўхтат',rep:'Қайта кўрсатилмоқда',turn:'Навбат сизда',opp:'рақиб'},
 ru:{moved:'Соперник походил',took:'Соперник взял',lost:n=>'Взято ваших шашек: '+n,last:'Последний ход',none:'Соперник ещё не ходил',mine:'Ваш ход',again:'Повтор',stop:'Стоп',rep:'Повтор хода',turn:'Ваш ход',opp:'соперник'},
 en:{moved:'Opponent moved',took:'Opponent captured',lost:n=>n+(n>1?' of your pieces':' of your piece')+' taken',last:'Last move',none:'No opponent move yet',mine:'You moved',again:'Replay',stop:'Stop',rep:'Replaying',turn:'Your move',opp:'opponent'}};
const lmt=k=>(LMT[S.lang]||(S.lang==='kaa'?LMT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?LMT.ru:LMT.en))[k];
// OM: the opponent's last move {key,path,cap,before,mv,fresh}; MY: my last move's path. Squares are board coords [r,c].
let OM=null,MY=null,LM_REP=null;
const lmKey=p=>p.map(q=>q.join()).join('|');
const lmFlip=()=>typeof NET!=='undefined'&&!!NET.game&&NET.game.you==='BLACK';
const lmSq=([r,c])=>{const b=lmFlip();return 'abcdefgh'[b?7-c:c]+(b?r+1:8-r)};
const lmText=(path,cap)=>cap&&cap.length?path.map(lmSq).join(':'):lmSq(path[0])+'–'+lmSq(path.at(-1));
function lmSet(path,cap,before,mv,fresh){OM={key:lmKey(path),path,cap:cap||[],before:before||null,mv:mv||null,fresh:!!fresh}}

// the bar under the opponent card (always there during a game, so the board never jumps when it fills in)
$('pOpp').insertAdjacentHTML('afterend',`<div id="lmBar" class="lm"><svg class="lmI" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10"/></svg>
 <div class="x"><b id="lmT"></b><small id="lmS"></small></div><button id="lmB" class="lmBtn" type="button" disabled>${gi('replay')}<span id="lmBt"></span></button><i id="lmP" hidden></i></div>`);
function lmBar(){const T=$('lmT');if(!T)return;let t1,t2='',bad=false;
 if(LM_REP){t1=lmt('rep')+' · '+LM_REP.i+' / '+LM_REP.n;t2=lmText(OM.path,OM.cap)}
 else if(OM){t1=(OM.cap.length?lmt('took'):lmt('moved'))+': '+lmText(OM.path,OM.cap);if(OM.cap.length){t2=lmt('lost')(OM.cap.length);bad=true}else t2=lmt('last')}
 else if(MY){t1=lmt('mine')+': '+lmText(MY.path,MY.cap);t2=lmt('last')}
 else t1=lmt('none');
 T.textContent=t1;$('lmS').textContent=t2;$('lmS').classList.toggle('bad',bad);
 $('lmBt').textContent=LM_REP?lmt('stop'):lmt('again');
 $('lmB').disabled=!LM_REP&&!(OM&&OM.mv&&OM.before&&!animating);
 $('lmBar').classList.toggle('rep',!!LM_REP);$('lmBar').classList.toggle('on',!!OM);$('lmP').hidden=!LM_REP;
 if(LM_REP)$('lmP').style.setProperty('--p',(LM_REP.i/LM_REP.n*100)+'%')}

// marks on the board, painted after every draw()
const _lmDraw=draw;draw=function(){_lmDraw();
 if(OM&&(!animating||LM_REP)){const cell=(r,c)=>$('board').querySelector(`.c[data-r="${r}"][data-c="${c}"]`),p=OM.path;
  if(!LM_REP){cell(...p[0])?.classList.add('lmF');cell(...p.at(-1))?.classList.add('lmT');p.slice(1,-1).forEach(q=>cell(...q)?.classList.add('lmV'));
   // captured pieces: a dashed mark where they stood (only on squares that are still empty)
   OM.cap.forEach(q=>{const el=cell(...q);if(el&&!el.querySelector('.p'))el.insertAdjacentHTML('beforeend','<div class="lmG"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></div>')})}
  else cell(...p[0])?.classList.add('lmF');
  const pts=p.map(([r,c])=>(c+.5)+','+(r+.5)).join(' ');
  $('board').insertAdjacentHTML('beforeend',`<svg class="lmA" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="lmH" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z"/></marker></defs><polyline points="${pts}" marker-end="url(#lmH)"/></svg>`)}
 lmBar()};

// every animated opponent move goes through playSeq (vs computer from doMove, online from netState): remember it
const _lmPlay=playSeq;playSeq=function(before,m,done){
 if(!LM_REP){const s=m.path[0];if(side(before[s[0]][s[1]])===-1)lmSet(m.path,m.cap,before,m,true)}
 return _lmPlay(before,m,done)};

// my own move: the opponent's marks go away
const _lmDo=doMove;doMove=function(m){const before=B,mine=turn===1;const r=_lmDo.apply(this,arguments);
 if(mine&&B!==before){OM=null;MY={path:m.path,cap:m.cap};lmClear();lmBar()}return r};
// take the marks off the board already drawn (a new draw() would cut short the slide of my piece)
function lmClear(){const b=$('board');b.querySelectorAll('.lmF,.lmT,.lmV').forEach(e=>e.classList.remove('lmF','lmT','lmV'));b.querySelectorAll('.lmG,.lmA').forEach(e=>e.remove())}

// online: a state can bring the opponent's move without an animation (reconnect, a state that came late)
if(typeof netApply==='function'){const _lmNet=netApply;netApply=function(m,nb,lm){
 if(lm&&NET.game){const mineNow=m.turn===NET.game.you;
  if(mineNow&&(!OM||OM.key!==lmKey(lm))){const mv=m.moveNo===moveNo+1?moves(B,-1).find(x=>lmKey(x.path)===lmKey(lm)):null;
   lmSet(lm,mv?mv.cap:[],mv?B:null,mv,m.moveNo>moveNo)}
  else if(!mineNow&&m.moveNo>moveNo){OM=null}}
 return _lmNet.apply(this,arguments)}}

// when the turn comes back, say what the opponent did (unless the "you must capture" hint is showing)
const _lmTurn=startTurn;startTurn=function(){const r=_lmTurn.apply(this,arguments);
 if(turn===1&&!over&&OM&&OM.fresh){OM.fresh=false;if(!(legal&&legal[0]&&legal[0].cap.length)){toast(lmt('turn')+' · '+lmt('opp')+' '+lmText(OM.path,OM.cap));const e=$('toast');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}}
 return r};

const _lmNew=newGame;newGame=function(){lmStop(true);OM=null;MY=null;const r=_lmNew.apply(this,arguments);lmBar();return r};
const _lmFin=finish;finish=function(){lmStop();return _lmFin.apply(this,arguments)};

// Replay: plays the opponent's move again from the position before it, then puts the board back.
// The clock keeps running (online it is the server's), so a tap on the board or Stop ends it at once.
function lmReplay(){if(LM_REP||animating||!OM||!OM.mv||!OM.before)return;const m=OM.mv,s=m.path[0],v0=OM.before[s[0]][s[1]];
 LM_REP={i:0,n:m.path.length-1,cur:B,keep:[last,newSq,fromSq,goneSq],t:null};animating=true;
 B=OM.before.map(r=>r.slice());last=[];newSq='';goneSq=null;sel=partial=null;draw();
 const step=()=>{if(!LM_REP)return;const i=++LM_REP.i;if(i>LM_REP.n)return lmStop();
  const nb=OM.before.map(r=>r.slice());nb[s[0]][s[1]]=0;for(let k=0;k<i&&k<m.cap.length;k++){const q=m.cap[k];nb[q[0]][q[1]]=0}
  let v=v0;if(Math.abs(v)===1&&m.path.slice(0,i+1).some(([r])=>(v===1&&r===0)||(v===-1&&r===7)))v*=2;
  const to=m.path[i],g=m.cap[i-1];nb[to[0]][to[1]]=v;goneSq=g?{k:g.join(),w:OM.before[g[0]][g[1]]>0}:null;
  B=nb;fromSq=m.path[i-1];newSq=to.join();last=[m.path[i-1].join(),to.join()];draw();if(g)sfx.cap(v0>0?1:-1);else sfx.move(-1);
  LM_REP.t=setTimeout(step,i>=LM_REP.n?700:560)};
 LM_REP.t=setTimeout(step,450)}
function lmStop(quiet){if(!LM_REP)return;clearTimeout(LM_REP.t);const R=LM_REP;LM_REP=null;
 B=R.cur;[last,newSq,fromSq,goneSq]=R.keep;goneSq=null;newSq='';animating=false;if(!quiet)draw();else lmBar()}
$('lmB').onclick=()=>LM_REP?lmStop():lmReplay();
// a tap on the board during a replay stops it (and does nothing else)
$('board').addEventListener('click',e=>{if(LM_REP){e.stopImmediatePropagation();lmStop()}},true);
lmBar();
