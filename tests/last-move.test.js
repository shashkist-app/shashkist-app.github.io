// The opponent's last move is shown quietly until I move: a faint tint on its two squares and on squares where my
// pieces were taken. No text, arrow, bar or toast with the move.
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
 if($('lmBar'))errs.push('the move bar should be gone');

 // 1) a quiet opponent move: two faint squares, nothing over the board, no move text in the toast
 click(5,2);click(4,3);
 board[5][2]=0;board[4][3]=1;ws.recv(st(1,'BLACK',[[5,2],[4,3]]));
 board[2][5]=0;board[3][4]=-1;ws.recv(st(2,'WHITE',[[2,5],[3,4]]));
 await sleep(900);
 if(!cell(2,5).classList.contains('lmF'))errs.push('start square of the opponent move not marked');
 if(!cell(3,4).classList.contains('lmT'))errs.push('end square of the opponent move not marked');
 if($('board').querySelector('svg, .lmG'))errs.push('nothing should be drawn over the board');
 if(/[a-h][1-8]\s*[–:-]\s*[a-h][1-8]/.test($('toast').textContent))errs.push('toast should not name the move: '+$('toast').textContent);

 // 2) I capture, the opponent recaptures: the square of my taken piece is tinted
 click(4,3);click(2,5);
 if(d.querySelector('#board .lmF, #board .lmT'))errs.push('my move should clear the opponent marks');
 board[4][3]=0;board[3][4]=0;board[2][5]=1;ws.recv(st(3,'BLACK',[[4,3],[2,5]]));
 board[1][6]=0;board[2][5]=0;board[3][4]=-1;ws.recv(st(4,'WHITE',[[1,6],[3,4]]));
 await sleep(1500);
 if(!cell(2,5).classList.contains('lmC'))errs.push('no tint where my piece was taken');
 if(!cell(1,6).classList.contains('lmF')||!cell(3,4).classList.contains('lmT'))errs.push('capture squares not marked');

 // 3) my next move clears the marks
 click(5,0);click(4,1);
 if(d.querySelector('#board .lmF, #board .lmT, #board .lmC'))errs.push('marks should go after my move');
 console.log('marks ok');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)})();
