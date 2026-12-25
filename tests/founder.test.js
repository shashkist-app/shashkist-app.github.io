// founder label: only the server's flag turns it on, in the game, lists, rating and own profile; it never sticks to the next player
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const P=(id,name,founder)=>({id,name,flag:'',rating:1200,bot:false,pieces:'piece:0',crown:'crown:0',frame:'frame:3',founder});
const board=()=>Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const state=(gameId,black)=>({type:'game.state',gameId,you:'WHITE',turn:'WHITE',moveNo:0,board:board(),lastMove:null,legal:[],white:P(1,'Men#1',false),black,result:'NONE',secondsLeft:60});
const prof=f=>({name:'Ali',tag:7,rating:1250,coins:0,wins:0,losses:0,draws:0,games:0,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,id:1,league:'SILVER',equipped:{frame:'frame:3'},owned:['frame:0','frame:3'],founder:f,
 tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}});
setTimeout(()=>{try{
 const T=w.__shkTest;
 T.net(state('g1',P(5,'Doston#1',true)));
 assert($('gOst').dataset.fd==='CREATOR'&&$('gOnm').classList.contains('fdN')&&$('gOav').dataset.frame==='founder','founder is marked in a game');
 assert($('gOst').dataset.pid==='5','a tap on the label in a game opens the card');
 assert(!$('gMst').dataset.fd,'the other player is not');
 T.net(state('g2',P(6,'CREATOR#2',false)));
 assert(!$('gOst').dataset.fd&&!$('gOst').dataset.pid&&!$('gOnm').classList.contains('fdN')&&$('gOav').dataset.frame==='frame:3','a name does not give the label, and it is gone in the next game');

 T.net({type:'players.online',total:2,players:[P(5,'Doston#1',true),P(6,'Vali#2',false)]});
 assert(d.querySelectorAll('#plList [data-fd]').length===1&&d.querySelector('#plList [data-fd]').dataset.pid==='5','one label in the online list');

 T.founder.watch([{id:'a',white:'Vali#2',whiteRating:1200,black:'Doston#1',blackRating:1200,moveNo:3,blackFounder:true}]);
 const gp=d.querySelectorAll('#wList .gp');assert(!gp[0].dataset.fd&&gp[1].dataset.fd,'label on the right side in live games');

 T.founder.top([[5,1500,true],[6,1400],[7,1300],[8,1250]].map(([id,rating,founder])=>({id,name:'P'+id,tag:id,country:'UZ',rating,founder:!!founder})));
 assert(d.querySelectorAll('#ldPod [data-fd]').length===1&&d.querySelector('#ldPod .pdA [data-fd]'),'label in the rating');

 T.net({type:'challenge.incoming',id:7,from:P(5,'Doston#1',true),ttlSeconds:30});assert($('dT').dataset.fd,'label on a challenge');
 T.net({type:'challenge.incoming',id:8,from:P(6,'Vali#2',false),ttlSeconds:30});assert(!$('dT').dataset.fd,'gone in the next dialog');

 const card=p=>{$('dB').innerHTML='<h2 id="pcNm"></h2>';T.founder.card(p);return $('dB').querySelector('.fdU')};
 assert(card({founder:true,username:'owner_uz'})?.textContent==='@owner_uz','username on the founder card');
 assert(!card({founder:false,username:'owner_uz'})&&!card({founder:true})&&!card({founder:true,username:'a/b?<i>'}),'only for the founder, only a valid one');

 T.founder.profile(prof(true));d.querySelector('[data-go="profile"]').click();assert($('nm2').textContent==='Ali','no #tag in the founder name');assert($('nm2').dataset.fd&&$('av').dataset.frame==='founder','own profile');
 T.founder.profile(prof(false));d.querySelector('[data-go="profile"]').click();assert($('nm2').textContent==='Ali#7','other names keep the #tag');assert(!$('nm2').dataset.fd&&$('av').dataset.frame==='frame:3','ordinary profile keeps its own frame');
 assert(T.frames.items().length===10,'the founder frame is not in the shop');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
