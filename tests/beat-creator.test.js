// first win against the maker of the game: its own win dialog, a mark in the profile and on the player card, only when the server says so
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:true,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));
const P=(id,name,founder)=>({id,name,flag:'',rating:1200,bot:false,pieces:'piece:0',crown:'crown:0',frame:'frame:0',founder});
const board=()=>Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const state=gameId=>({type:'game.state',gameId,you:'WHITE',turn:'WHITE',moveNo:0,board:board(),lastMove:null,legal:[],white:P(1,'Men#1',false),black:P(5,'Doston<i>',true),result:'NONE',secondsLeft:60});
const end=(gameId,sum)=>({type:'game.end',gameId,result:'WHITE_WINS',reason:'RESIGN',summary:Object.assign({outcome:'WIN',ratingDelta:0,rating:1200,coins:0,xp:0,streak:0,founderGift:0},sum)});
const prof=fw=>Object.assign({name:'Ali',tag:7,rating:1250,coins:0,wins:0,losses:0,draws:0,games:0,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,id:1,league:'SILVER',equipped:{},owned:[],
 tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}},fw?{founderWin:fw}:{});
setTimeout(async()=>{try{
 const T=w.__shkTest;
 T.net(state('g1'));T.net(end('g1',{founderGift:200}));await wait(700);
 assert($('dlg').classList.contains('bcD')&&/CREATOR/.test(d.querySelector('.endT').textContent),'special headline');
 assert(d.querySelectorAll('.bcG>div').length===2&&/200/.test(d.querySelector('.bcG').textContent),'mark and coins');
 assert(!d.querySelector('.endR')&&!d.querySelector('.endRw'),'a friendly win shows no zeros');
 assert(!d.querySelector('.endVs i'),'names are escaped');
 T.net(state('g2'));T.net(end('g2',{founderGift:200,ratingDelta:12,coins:20,xp:30}));await wait(700);
 assert(d.querySelector('.bcG')&&/12/.test(d.querySelector('.endR').textContent)&&/20/.test(d.querySelector('.endRw').textContent),'a rated win keeps its rating and rewards');
 T.net(state('g4'));T.net(end('g4',{founderGift:200,ratingDelta:16}));await wait(700);
 assert(/16/.test(d.querySelector('.endR').textContent)&&!d.querySelector('.endRw'),'a friendly win shows its rating, without zero XP');
 // a friendly game counts like any other: no notice about it at the start
 if($('gt'))$('gt').textContent='';
 T.net(Object.assign(state('g5'),{friendly:true}));await wait(2000);
 assert(!/stona|reyting|рейтинг|rating/i.test(($('gt')||{}).textContent||''),'no notice when a friendly game starts');
 T.net(state('g3'));T.net(end('g3',{}));await wait(700);
 assert(!$('dlg').classList.contains('bcD')&&!d.querySelector('.bcG')&&!/CREATOR/.test(d.querySelector('.endT').textContent),'the next win is the usual dialog');

 T.founder.profile(prof({at:'2026-12-25T10:00:00Z',name:'Doston'}));d.querySelector('[data-go="profile"]').click();
 assert(d.querySelectorAll('#bcMe .bcP').length===1&&/Doston/.test($('bcW').textContent)&&/2026|25/.test($('bcW').textContent),'mark and card in the own profile, once');
 T.founder.profile(prof());assert(!$('bcMe')&&!$('bcW'),'nothing for the others');

 const card=p=>{$('dB').innerHTML='<h2 id="pcNm"></h2>';T.founder.card(p);return $('dB').querySelectorAll('.bcP').length};
 assert(card({founderWin:{at:'2026-12-25T10:00:00Z',name:'x'}})===1&&card({})===0,'mark on the player card');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
