// The Sunday tournament: hidden until the server runs it, sign-up, waiting for a game, the after-game dialog, results.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/?tab=tour',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.AudioContext=undefined;w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:true});w.fetch=()=>Promise.reject(new Error('no network'))}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i),errs=[];w.addEventListener('error',e=>errs.push(e.message));
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)},wait=ms=>new Promise(r=>setTimeout(r,ms));
const sent=[],last=()=>sent[sent.length-1],MIN=60e3;
const row=(id,name,place,points)=>({id,name,place,points,games:place+2,prize:null,flag:'',founder:false,photo:null});
// startsIn: minutes until the start (negative: it has started)
const state=(startsIn,o={})=>{const n=Date.now(),s=n+startsIn*MIN;return Object.assign({type:'tour.state',enabled:true,status:startsIn>0?'PLANNED':'RUNNING',startsAt:s,joinUntil:s+40*MIN,endsAt:s+50*MIN,serverNow:n,
 joined:false,paused:false,count:23,playing:0,me:null,table:[],prizes:[500,300,200],thanks:50,minGames:3,minPlayers:4},o)};
const game=(id,o={})=>({type:'game.state',gameId:id,you:'WHITE',turn:'WHITE',moveNo:0,result:'ONGOING',serverNow:Date.now(),deadline:Date.now()+15000,lastMove:null,tour:true,
 board:Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0)),white:{id:1,name:'Ali',rating:1240},black:{id:2,name:'Nurullo',rating:1264},...o});
setTimeout(async()=>{try{const net=w.__shkTest.net,T=w.__shkTest.tour,tab=()=>d.querySelector('#bnav [data-go="tour"]'),on=id=>$('s-'+id).classList.contains('on');
 const go=k=>d.querySelector(`#bnav [data-go="${k}"]`).click();
 assert(!tab()&&$('tour3').hidden,'a guest sees no tournament');
 assert(!/8 ?4\d\d|2 500/.test($('s-tour').textContent),'no made-up players or prizes');
 T.online({readyState:1,send:x=>sent.push(JSON.parse(x))});
 T.profile({id:1,name:'Ali',tag:7,rating:1240,coins:10,wins:0,losses:0,draws:0,games:5,streak:0,maxStreak:0,xp:0,equipped:{},owned:[],lang:'uz',tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}});
 net({type:'hello',online:5});assert(sent.some(m=>m.type==='tour.get'),'the app asks for the tournament');
 net({type:'tour.state',enabled:false});assert(!tab()&&$('tour3').hidden&&on('menu'),'switched off: nothing is shown');

 // planned: the bot's button (?tab=tour) opens the screen
 net(state(28*60));assert(on('tour')&&tab(),'the reminder button opens the tournament tab');
 assert(d.querySelectorAll('#bnav button').length===5&&d.querySelectorAll('#bnav button')[2]===tab(),'the tab is in the middle');
 assert(/1/.test(d.querySelector('[data-tcd="0"]').textContent)&&/04/.test(d.querySelector('[data-tcd="1"]').textContent),'countdown in days and hours');
 assert(/23 kishi/.test($('tourBox').textContent)&&/500/.test($('tourBox').textContent),'sign-ups and prizes');
 go('menu');assert(!$('tour3').hidden&&/Kechki turnir/.test($('tour3').textContent),'card on home');
 assert(sent.slice(-4).some(m=>m.type==='tour.here'&&m.on===false),'leaving the screen is told to the server');
 $('tour3').querySelector('[data-tour="join"]').click();assert(last().type==='tour.join','one tap signs up from home');
 net(state(28*60,{joined:true,count:24}));assert(/yozilgansiz/.test($('tour3').textContent),'the card shows the sign-up');
 net(state(28*60,{joined:true,last:{id:4,status:'CANCELLED',startsAt:Date.now()-20*MIN,joined:true,me:null,table:[]}}));go('tour');
 assert(/yetmadi/.test($('tourBox').textContent),'a cancelled tournament is explained');
 d.querySelector('[data-tour="leave"]').click();assert(last().type==='tour.leave','the sign-up can be undone');
 net(state(28*60));assert(d.querySelector('#tourBox [data-tour="join"]'),'and made again');

 // running: on the screen we wait for a game, a break and watching
 const tb=[row(5,'Sardor',1,12),row(6,'<b>x</b>',2,11),row(1,'Ali',3,9)];
 net(state(-10,{joined:true,playing:3,table:tb,me:{place:3,points:9,games:5,prize:null}}));
 assert(last().type==='tour.here'&&last().on&&last().play,'waiting for the next game: '+JSON.stringify(last()));
 assert(/Raqib tanlanmoqda/.test($('tourBox').textContent)&&d.querySelectorAll('.tTab .lb').length===3,'waiting and the table');
 assert($('tourBox').textContent.includes('<b>x</b>'),'names are text, not HTML');assert(d.querySelector('.tTab .you .tPt').textContent==='9','own row is marked');
 const n0=sent.length,el=d.querySelector('.tTab');net(state(-10,{joined:true,playing:3,table:tb,me:{place:3,points:9,games:5,prize:null}}));
 assert(sent.length===n0&&d.querySelector('.tTab')===el,'the same news repeats nothing');
 d.querySelector('[data-tour="watch"]').click();assert(on('watch')&&T.T.sent==='true|true','watching keeps the seat');
 $('wBack').click();assert(on('tour'),'back from watching');
 d.querySelector('[data-tour="pause"]').click();assert(last().on&&!last().play&&/Tanaffusdasiz/.test($('tourBox').textContent),'break');
 d.querySelector('[data-tour="go"]').click();assert(last().play&&last().resume,'back from the break');

 // a game: afterwards points and place, no rematch, and the next one in 5 seconds
 net(game('g1'));assert(on('game'),'the game opens by itself');
 const k=sent.length;net({type:'game.end',gameId:'g1',result:'WHITE_WINS',reason:'RESIGN',card:'https://x.test/c.jpg',summary:{outcome:'WIN',ratingDelta:16,coins:20,xp:30},tour:{points:2,total:11,place:2,was:3}});
 await wait(620);const dl=$('dlg');assert(dl.classList.contains('on')&&dl.classList.contains('tEnd'),'tournament dialog');
 assert(/\+2 ochko/.test(dl.textContent)&&/1240 → 1256/.test(dl.textContent),'points and rating: '+dl.textContent);
 assert(dl.querySelector('.old').textContent==='3'&&dl.querySelector('.new').textContent==='2','place before and after');
 assert(!/Revansh/.test(dl.textContent)&&!$('shr')&&$('dBtns').children.length===2,'no rematch in a tournament');
 assert(!sent.slice(k).some(m=>m.type==='tour.here'&&m.play),'no new opponent while the result is read');
 await wait(5300);assert(on('tour')&&!dl.classList.contains('on')&&last().type==='tour.here'&&last().play,'after 5 seconds ready again');

 // no first move: the game is void and the player is asked
 net(game('g2'));net({type:'game.end',gameId:'g2',result:'ONGOING',reason:'CANCELLED',summary:{outcome:'CANCELLED'},tour:{void:true,paused:true}});await wait(620);
 assert(/hisoblanmadi/.test(dl.textContent)&&!$('tSec'),'a void game does not lead to the next one');
 net(state(-12,{joined:true,paused:true,playing:3,table:tb}));dl.querySelector('.pri').click();assert(on('tour')&&last().resume&&last().play,'the player goes on by a tap');

 // an ordinary game keeps its ordinary dialog
 net(game('g3',{tour:false}));net({type:'game.end',gameId:'g3',result:'WHITE_WINS',reason:'RESIGN',summary:{outcome:'WIN',ratingDelta:8,coins:20,xp:30},tour:null});await wait(620);
 assert(!dl.classList.contains('tEnd')&&dl.classList.contains('ew'),'ordinary dialog');dl.classList.remove('on');

 // the end
 go('menu');net(state(-12,{joined:true,playing:3,table:tb}));assert(w.getComputedStyle($('tour3')).display!=='none'&&/Kirish/.test($('tour3').textContent),'the home card leads to the running tournament');
 go('tour');net(state(7*1440-50,{last:{id:9,status:'FINISHED',startsAt:Date.now()-50*MIN,joined:true,me:{place:4,points:14,games:9,prize:50},table:[...tb,row(1,'Ali',4,14)]}}));
 assert(/yakunlandi/.test($('tourBox').textContent)&&d.querySelectorAll('.tPod .st').length===3,'podium');
 assert(/\+50/.test(d.querySelector('.tMine').textContent),'own place and prize');assert(d.querySelector('.tNx [data-tour="join"]'),'sign-up for the next one');
 for(const l of ['ru','en','uzc','kk']){w.__shkTest.tour.profile({id:1,name:'Ali',rating:1240,coins:10,equipped:{},owned:[],lang:l,tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}});go('tour');
  assert(!/undefined|\{\w\}/.test($('tourBox').textContent),'texts in '+l);go('menu');assert(!/undefined|\{\w\}/.test($('tour3').textContent),'card in '+l)}
 net({type:'tour.state',enabled:false});assert(!tab()&&$('tour3').hidden,'switched off again');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},700);
