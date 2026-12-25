// Live lists: one request, then the server's changes are applied; reconnect, a pressed row and an older server.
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
const last=()=>sockets.at(-1),asks=t=>last().sent.filter(x=>x.type===t),names=()=>[...d.querySelectorAll('#plList .pr:not(.bot) .x')].map(e=>e.textContent.match(/[A-Z][a-z]+/)[0]).join();
const P=(id,name,rating,playing)=>({id,name,flag:'',rating,playing:!!playing,idle:false,founder:false,photo:null});
const G=(id,white,moveNo,startedAt)=>({id,white,whiteRating:1200,black:'Vali',blackRating:1200,botLevel:null,moveNo,watchers:0,startedAt});
const go=(screen,to)=>d.querySelector(`#${screen} [data-go="${to}"]`).click();
const tab=()=>[...d.querySelectorAll('#bnav .on')].map(b=>b.dataset.go).join();
const ok=(c,m)=>{if(!c)errs.push(m)};
const press=(t,el)=>el.dispatchEvent(new w.Event(t,{bubbles:true}));
(async()=>{await sleep(1500);try{
 /* scenario */
 const bot={id:-1,name:'Botir',flag:'',rating:1210,playing:false,bot:true,style:'CALM'};
 last().recv({type:'hello',activeGame:false,online:2});await sleep(20);
 // home screen: the number follows the server
 ok(asks('online.count').at(-1)?.live===true,'home must ask for the live number: '+JSON.stringify(last().sent));
 last().recv({type:'online.count',n:2,live:true});last().recv({type:'online.count',n:7,live:true});
 ok($('liveN').textContent==='7','online number must follow the server: '+$('liveN').textContent);

 // players: one request, then changes only
 $('playersBtn').click();await sleep(20);
 ok(asks('players.online').length===1&&asks('players.online')[0].live===true,'one live request: '+JSON.stringify(asks('players.online')));
 last().recv({type:'players.online',live:true,near:1200,total:3,players:[P(5,'Ali',1210),P(6,'Vali',1300),bot]});
 ok(names()==='Ali,Vali','full list: '+names());
 ok(tab()==='menu','online players belong to Home in the bottom menu: '+tab());
 last().recv({type:'players.changed',total:4,set:[P(7,'Soli',1250),P(5,'Ali',1210,true)],gone:[]});
 ok(names()==='Ali,Soli,Vali','a newcomer takes the place by rating: '+names());
 ok($('plTitle').textContent.includes('4'),'number in the title');
 ok(!d.querySelector('#plList [data-ch="5"]')&&d.querySelector('#plList .busy'),'Ali is playing now');
 last().recv({type:'players.changed',total:3,set:[],gone:[6]});
 ok(names()==='Ali,Soli'&&d.querySelectorAll('#plList .bot').length===1,'Vali left, the computer player stays: '+names());

 // nothing moves under a finger
 const row=d.querySelector('#plList [data-ch="7"]');press('pointerdown',row);
 last().recv({type:'players.changed',total:4,set:[P(8,'Gani',1201)],gone:[]});
 ok(names()==='Ali,Soli'&&row.isConnected,'the list must wait while a row is pressed');
 press('pointerup',row);await sleep(100);
 ok(names()==='Gani,Ali,Soli','and catch up after that: '+names());

 // the connection drops: the list asks again by itself and takes the new full copy
 const n=sockets.length;last().drop(1006);await sleep(800);
 ok(sockets.length===n+1,'reconnect');last().recv({type:'hello',activeGame:false,online:2});await sleep(20);
 ok(asks('players.online').at(-1)?.live===true,'the open list must ask again after a reconnect');
 last().recv({type:'players.online',live:true,near:1200,total:2,players:[P(9,'Nodir',1200),bot]});
 ok(names()==='Nodir','new copy replaces the old one: '+names());

 // live games, newest first; a watched game needs no list
 go('s-players','menu');$('watchBtn').click();await sleep(20);
 ok(asks('watch.list').at(-1)?.live===true,'live games ask');
 ok(tab()==='menu','live games belong to Home: '+tab());
 last().recv({type:'watch.list',live:true,games:[G('g1','Ali',5,'2026-12-25T10:00:00Z')]});
 last().recv({type:'watch.changed',total:2,set:[G('g2','Soli',0,'2026-12-25T10:05:00Z'),G('g1','Ali',6,'2026-12-25T10:00:00Z')],gone:[]});
 ok([...d.querySelectorAll('#wList .wl')].map(e=>e.dataset.w).join()==='g2,g1','new game on top');
 ok(/6/.test(d.querySelector('[data-w="g1"] .x > .mut').textContent),'move number follows');
 last().recv({type:'watch.changed',total:1,set:[],gone:['g2']});
 ok(!d.querySelector('[data-w="g2"]')&&!!d.querySelector('[data-w="g1"]'),'a finished game leaves the list');
 ok(asks('live.stop').length===0,'still live');
 d.querySelector('[data-w="g1"]').click();await sleep(20);
 ok(asks('live.stop').length===1,'watching a game stops the list');

 // an older server answers without "live": no stop message, which it would not know
 $('wBack').click();await sleep(20);ok(asks('watch.list').length===2,'back from a game: the list again');$('wBack').click();await sleep(20);
 go('s-menu','profile');await sleep(20);$('playersBtn').click();await sleep(20);
 last().recv({type:'players.online',total:1,players:[P(5,'Ali',1210)]});
 ok(names()==='Ali','a one-off answer works: '+names());
 const st=asks('live.stop').length;go('s-menu','profile');await sleep(20);
 ok(asks('live.stop').length===st,'no live.stop for an older server');
 /* end */
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)})();
