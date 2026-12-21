// The opponent's last move stays on the board until I move: start/end squares, arrow, marks where my pieces were taken,
// notation in the bar under the opponent card, and Replay (a tap on the board stops it).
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
 if(!$('lmBar'))throw new Error('no last-move bar under the opponent card');
 if($('lmB').disabled!==true)errs.push('Replay should be off before the opponent moved');

 // 1) a quiet opponent move: start ring, end square, arrow, notation, toast
 click(5,2);click(4,3);
 board[5][2]=0;board[4][3]=1;ws.recv(st(1,'BLACK',[[5,2],[4,3]]));
 board[2][5]=0;board[3][4]=-1;ws.recv(st(2,'WHITE',[[2,5],[3,4]]));
 await sleep(900);
 if(!cell(2,5).classList.contains('lmF'))errs.push('start square of the opponent move not marked');
 if(!cell(3,4).classList.contains('lmT'))errs.push('end square of the opponent move not marked');
 if(!$('board').querySelector('svg.lmA polyline'))errs.push('no arrow on the board');
 if(!/f6–e5/.test($('lmT').textContent))errs.push('bar text: '+$('lmT').textContent);

 // 2) I capture, the opponent recaptures: my taken piece leaves a mark, the bar counts it
 click(4,3);click(2,5);
 if(d.querySelector('#board .lmF'))errs.push('my move should clear the opponent marks');
 board[4][3]=0;board[3][4]=0;board[2][5]=1;ws.recv(st(3,'BLACK',[[4,3],[2,5]]));
 board[1][6]=0;board[2][5]=0;board[3][4]=-1;ws.recv(st(4,'WHITE',[[1,6],[3,4]]));
 await sleep(1500);
 if(!cell(2,5).querySelector('.lmG'))errs.push('no mark where my piece was taken');
 if(!/g7:e5/.test($('lmT').textContent))errs.push('capture text: '+$('lmT').textContent);
 if(!/1/.test($('lmS').textContent)||!$('lmS').classList.contains('bad'))errs.push('taken count: '+$('lmS').textContent);
 if(!/g7:e5/.test($('toast').textContent))errs.push('toast should name the opponent move: '+$('toast').textContent);
 if($('lmB').disabled)errs.push('Replay should be on after the opponent moved');

 // 3) Replay shows the position before the move, then puts the board back
 const want=board.map(r=>r.map(v=>v>0?'w':v<0?'b':'.').join('')).join('/');
 const shown=()=>[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>piece(r,c)).join('')).join('/');
 $('lmB').click();await sleep(150);
 if(piece(1,6)!=='b'||piece(2,5)!=='w')errs.push('replay should start from the position before the move: '+shown());
 if(!$('lmBar').classList.contains('rep'))errs.push('bar should say the move is replaying');
 await sleep(2000);
 if(shown()!==want)errs.push('board not restored after replay:\n'+shown()+'\n'+want);
 if(!cell(2,5).querySelector('.lmG'))errs.push('marks should come back after replay');

 // 4) a tap on the board stops a replay at once and selects nothing
 $('lmB').click();await sleep(150);click(5,0);
 if(shown()!==want)errs.push('tap did not stop the replay:\n'+shown());
 if(cell(5,0).classList.contains('sel'))errs.push('the tap that stops a replay must not select a piece');

 // 5) my next move clears the marks
 click(5,0);click(4,1);
 if(d.querySelector('#board .lmG, #board .lmF, #board .lmA'))errs.push('marks should go after my move');
 if(!/a3–b4/.test($('lmT').textContent))errs.push('bar should show my move: '+$('lmT').textContent);
 console.log('last move bar:',$('lmT').textContent);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)})();
