// Online game sync: a repeated state keeps the selection, a state that arrives during an animation is not painted over,
// and a connection taken over by another window (close code 4000) does not reconnect by itself (no reload ping-pong).
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[],sockets=[];
const noop=new Proxy(function(){},{get:(t,k)=>k==='initData'?'query_id=test':k==='initDataUnsafe'?{}:k==='platform'?'web':k==='version'?'7.0':k==='colorScheme'?'light':k==='themeParams'?{}:noop,apply:()=>undefined});
const profile={id:1,name:'Me',tag:1,rating:1200,coins:100,wins:0,losses:0,draws:0,games:3,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,referral:null,country:'UZ',showOppStyle:true,
 dailyClaimed:true,tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]},owned:['board:0','piece:0','crown:0','stickers:0','effect:0'],equipped:{},lang:'uz'};
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};
 w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message));
 w.Telegram={WebApp:noop};
 w.fetch=async url=>({ok:true,json:async()=>String(url).endsWith('/auth')?{token:'t',profile}:String(url).includes('/me/games')||String(url).includes('/feedback')?[]:String(url).endsWith('/me')?profile:{}});
 w.WebSocket=class{constructor(u){this.url=u;this.readyState=0;this.sent=[];sockets.push(this);setTimeout(()=>{this.readyState=1;this.onopen&&this.onopen()},5)}
  send(x){this.sent.push(JSON.parse(x))}close(){}
  recv(m){this.onmessage({data:JSON.stringify(m)})}drop(code){this.readyState=3;this.onclose({code})}}}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pl=(id,name)=>({id,name,flag:'',rating:1200,bot:false,botLevel:null,persona:false,pieces:'piece:0',crown:'crown:0'});
let board=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const st=(moveNo,turn,lastMove)=>({type:'game.state',gameId:'g1',you:'WHITE',board:board.map(r=>r.slice()),turn,moveNo,deadline:Date.now()+60000,serverNow:Date.now(),lastMove,legal:[],
 white:pl(1,'Me'),black:pl(2,'Ali'),result:'ONGOING',reason:null,friendly:false,stakes:null,watchers:0,blitz:false});
const cell=(r,c)=>$('board').querySelector(`[data-r="${r}"][data-c="${c}"]`);
const click=(r,c)=>cell(r,c).dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const piece=(r,c)=>{const p=cell(r,c).querySelector('.p:not(.gone)');return p?(p.classList.contains('w')?'w':'b'):'.'};
(async()=>{await sleep(1500);try{
 const ws=sockets[0];if(!ws)throw new Error('no socket opened');
 ws.recv({type:'hello',activeGame:true,online:2});
 ws.recv(st(0,'WHITE',null));
 if(!$('s-game').classList.contains('on'))errs.push('game screen should open');

 // 1) a repeated state (reconnect, spectator) must not drop the selected piece
 click(5,2);
 const selBefore=!!cell(5,2).classList.contains('sel');
 ws.recv(st(0,'WHITE',null));
 const selAfter=!!cell(5,2).classList.contains('sel');
 if(!selBefore||!selAfter)errs.push('selection lost on a repeated state: '+selBefore+' -> '+selAfter);

 // 2) my move is sent and confirmed
 click(4,3);
 const mv=ws.sent.find(x=>x.type==='game.move');
 if(!mv||JSON.stringify(mv.path)!=='[[5,2],[4,3]]')errs.push('move not sent: '+JSON.stringify(ws.sent));
 board[5][2]=0;board[4][3]=1;ws.recv(st(1,'BLACK',[[5,2],[4,3]]));
 // black answers so that white must capture, then white captures and black recaptures (an animated capture)
 board[2][5]=0;board[3][4]=-1;ws.recv(st(2,'WHITE',[[2,5],[3,4]]));
 await sleep(100);
 click(4,3);click(2,5);
 board[4][3]=0;board[3][4]=0;board[2][5]=1;ws.recv(st(3,'BLACK',[[4,3],[2,5]]));
 board[1][6]=0;board[2][5]=0;board[3][4]=-1;ws.recv(st(4,'WHITE',[[1,6],[3,4]]));
 // the same state arrives again while the capture is still animating: it must not be painted over
 ws.recv(st(4,'WHITE',[[1,6],[3,4]]));
 await sleep(1500);
 const shown=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>piece(r,c)).join('')).join('/');
 const want=board.map(r=>r.map(v=>v>0?'w':v<0?'b':'.').join('')).join('/');
 if(shown!==want)errs.push('board differs from the server after the animation:\n'+shown+'\n'+want);
 if(!d.querySelector('.bw').classList.contains('myturn'))errs.push('should be my turn after the opponent moved');

 // 3) closed because another window took the connection: no automatic reconnect
 const n=sockets.length;ws.drop(4000);await sleep(1200);
 if(sockets.length!==n)errs.push('reconnected after being replaced by another window');
 // used again (a move, a button): connects again
 w.__shkTest.net({type:'noop'});
 d.dispatchEvent(new w.Event('visibilitychange'));await sleep(50);
 if(sockets.length!==n+1)errs.push('should reconnect when the window is used again, sockets='+sockets.length);
 // a normal drop reconnects by itself
 const s2=sockets.at(-1);await sleep(20);s2.drop(1006);await sleep(800);
 if(sockets.length!==n+2)errs.push('should reconnect after a network drop, sockets='+sockets.length);
 console.log('selection kept:',selAfter,'| board ok:',shown===want,'| sockets:',sockets.length);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)})();
