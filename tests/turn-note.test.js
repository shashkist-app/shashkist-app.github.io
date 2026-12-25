// Whose turn it is: the active player's card is lit and says so; long waits end with a soft signal.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[],sockets=[];
const noop=new Proxy(function(){},{get:(t,k)=>k==='initData'?'query_id=test':k==='initDataUnsafe'?{}:k==='platform'?'web':k==='version'?'7.0':k==='colorScheme'?'light':k==='themeParams'?{}:noop,apply:()=>undefined});
const profile={id:1,name:'Me',tag:1,rating:1200,coins:100,wins:0,losses:0,draws:0,games:3,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,referral:null,country:'UZ',showOppStyle:true,
 dailyClaimed:true,tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]},owned:['board:0','piece:0','crown:0','stickers:0','effect:0'],equipped:{},lang:'uz'};
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};
 w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:10}):()=>({addColorStop(){}})});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message));w.Telegram={WebApp:noop};
 w.fetch=async url=>({ok:true,json:async()=>String(url).endsWith('/auth')?{token:'t',profile}:String(url).includes('/me/games')||String(url).includes('/feedback')?[]:String(url).endsWith('/me')?profile:{}});
 w.WebSocket=class{constructor(){this.readyState=0;sockets.push(this);setTimeout(()=>{this.readyState=1;this.onopen&&this.onopen()},5)}send(){}close(){}recv(m){this.onmessage({data:JSON.stringify(m)})}}}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const eq=(a,b,what)=>{if(a!==b)errs.push(`${what}: expected "${b}", got "${a}"`)};
const lit=()=>['pMe','pOpp'].filter(i=>$(i).classList.contains('turn')).join();
const pl=(id,name)=>({id,name,flag:'',rating:1200,bot:false,botLevel:null,persona:false,pieces:'piece:0',crown:'crown:0'});
const board=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const st=(moveNo,turn,lastMove,x)=>({type:'game.state',gameId:'g1',you:'WHITE',board:board.map(r=>r.slice()),turn,moveNo,deadline:Date.now()+60000,serverNow:Date.now(),lastMove,legal:[],
 white:pl(1,'Me'),black:pl(2,'Ali'),result:'ONGOING',reason:null,friendly:false,stakes:null,watchers:0,blitz:false,...x});
(async()=>{await sleep(1200);try{
 const ws=sockets[0],T=w.__shkTest.turnNote;let signals=0;T.onSignal(()=>signals++);T.lang('uz');
 ws.recv({type:'hello',activeGame:true,online:2});ws.recv(st(0,'WHITE',null));
 eq(lit(),'pMe','my turn');eq($('nMe').textContent,'Navbat sizda','my note');eq($('nOpp').textContent,'','their note is empty');

 board[5][2]=0;board[4][3]=1;ws.recv(st(1,'BLACK',[[5,2],[4,3]]));
 eq(lit(),'pOpp','their turn');eq($('nOpp').textContent,"O'ylayapti",'their note');eq($('nMe').textContent,'','my note is empty');
 const dots=$('nOpp').querySelector('.dots');await sleep(1100);
 if($('nOpp').querySelector('.dots')!==dots)errs.push('the clock must not restart the dots');

 ws.recv({type:'opponent.away',data:24});
 eq($('nOpp').textContent,'Aloqa uzildi','offline note');eq($('tOpp').textContent,'24','countdown');eq($('gOaw').textContent,'qaytmasa, siz yutasiz','what happens next');
 ws.recv({type:'opponent.back'});
 eq($('nOpp').textContent,"O'ylayapti",'back again');if($('tOpp').textContent==='24')errs.push('the move clock must come back');

 // the reply comes after a long wait and makes a capture compulsory
 T.ago(10000);board[2][5]=0;board[3][4]=-1;ws.recv(st(2,'WHITE',[[2,5],[3,4]]));await sleep(900);
 eq(lit(),'pMe','my turn again');eq($('nMe').textContent,'Urish shart','must capture');eq(signals,1,'signal after a long wait');

 // a quick reply: no signal
 board[4][3]=0;board[3][4]=0;board[2][5]=1;ws.recv(st(3,'BLACK',[[4,3],[2,5]]));
 board[1][6]=0;board[2][5]=0;board[3][4]=-1;ws.recv(st(4,'WHITE',[[1,6],[3,4]]));await sleep(1500);
 eq($('nMe').textContent,'Navbat sizda','no capture now');eq(signals,1,'no signal after a quick reply');

 // offline during my turn, then the game ends: nothing stays lit
 ws.recv({type:'opponent.away',data:9});eq(lit(),'pMe','still my turn');eq($('nOpp').textContent,'Aloqa uzildi','offline in my turn');
 ws.recv({type:'game.end',gameId:'g1',result:'WHITE_WINS',reason:'AWAY',summary:{outcome:'WIN',ratingDelta:0,coins:0}});
 eq(lit(),'','no turn after the end');eq($('nMe').textContent+$('nOpp').textContent+$('tOpp').textContent,'','notes cleared');

 // every language has its own four texts
 const langs=Object.keys(w.__shkTest.i18n());langs.forEach(l=>{if(T.texts[l]?.length!==4)errs.push('no turn texts for '+l)});

 // watching: the note is on the seat that is to move
 $('watchBtn').click();ws.recv({type:'watch.list',games:[{id:'g2',white:'A',whiteRating:1,black:'B',blackRating:1,botLevel:null,moveNo:5,watchers:2}]});
 d.querySelector('[data-w]').click();
 ws.recv(st(5,'BLACK',null,{gameId:'g2',you:null}));eq($('wTurnB').textContent,"O'ylayapti",'black thinks');eq($('wTurn').textContent,'','white waits');
 ws.recv(st(6,'WHITE',null,{gameId:'g2',you:null}));eq($('wTurn').textContent,"O'ylayapti",'white thinks');eq($('wTurnB').textContent,'','black waits');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)})();
