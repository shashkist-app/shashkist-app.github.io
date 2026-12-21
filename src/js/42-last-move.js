// ------------------------------------------------------------ the opponent's last move, shown quietly
// Until the player moves, the two squares of the opponent's last move get a faint gold tint (the end square a little
// more), and squares where the player's pieces were taken get a faint red tint. No text, arrow or rings: the player
// asked for marks that are barely visible. Works vs the computer and online.
let OM=null; // the opponent's last move {key,path,cap}; squares are board coords [r,c]
const lmKey=p=>p.map(q=>q.join()).join('|');
const lmSet=(path,cap)=>{OM={key:lmKey(path),path,cap:cap||[]}};

// marks on the board, painted after every draw() (not while a move is still sliding)
const _lmDraw=draw;draw=function(){_lmDraw();if(!OM||animating)return;
 const cell=(r,c)=>$('board').querySelector(`.c[data-r="${r}"][data-c="${c}"]`),p=OM.path;
 cell(...p[0])?.classList.add('lmF');cell(...p.at(-1))?.classList.add('lmT');OM.cap.forEach(q=>cell(...q)?.classList.add('lmC'))};
function lmClear(){$('board').querySelectorAll('.lmF,.lmT,.lmC').forEach(e=>e.classList.remove('lmF','lmT','lmC'))}

// every animated opponent move goes through playSeq (vs computer from doMove, online from netState): remember it
const _lmPlay=playSeq;playSeq=function(before,m,done){const s=m.path[0];if(side(before[s[0]][s[1]])===-1)lmSet(m.path,m.cap);return _lmPlay(before,m,done)};

// my own move: the opponent's marks go away (a new draw() would cut short the slide of my piece)
const _lmDo=doMove;doMove=function(m){const before=B,mine=turn===1;const r=_lmDo.apply(this,arguments);
 if(mine&&B!==before){OM=null;lmClear()}return r};

// online: a state can bring the opponent's move without an animation (reconnect, a state that came late)
if(typeof netApply==='function'){const _lmNet=netApply;netApply=function(m,nb,lm){
 if(lm&&NET.game){const mineNow=m.turn===NET.game.you;
  if(mineNow&&(!OM||OM.key!==lmKey(lm))){const mv=m.moveNo===moveNo+1?moves(B,-1).find(x=>lmKey(x.path)===lmKey(lm)):null;lmSet(lm,mv?mv.cap:[])}
  else if(!mineNow&&m.moveNo>moveNo)OM=null}
 return _lmNet.apply(this,arguments)}}

const _lmNew=newGame;newGame=function(){OM=null;return _lmNew.apply(this,arguments)};
