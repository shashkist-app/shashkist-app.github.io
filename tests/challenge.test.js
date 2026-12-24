// The "Challenge" button in the online list always shows what happened: waiting, no answer, dead connection, game still running.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[],timers=[];
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;Object.defineProperty(w.navigator,"language",{value:"uz"});w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message));
 // long timers are fired by hand: 5 s without a reply, 33 s without an answer
 const st=w.setTimeout.bind(w),ct=w.clearTimeout.bind(w);w.setTimeout=(f,ms,...a)=>{if(ms===5000||ms===33000){timers.push({f,ms,id:-timers.length-1});return timers.at(-1).id}return st(f,ms,...a)};
 w.clearTimeout=id=>{const i=timers.findIndex(x=>x.id===id);if(i>=0)timers[i].f=null;else ct(id)}}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i),ok=(c,m)=>{if(!c)errs.push(m)};
const fire=ms=>{const x=timers.filter(x=>x.ms===ms&&x.f).at(-1);ok(x,'no '+ms+' ms timer');if(x){const f=x.f;x.f=null;f()}};
const list=()=>w.__shkTest.net({type:'players.online',total:2,players:[{id:5,name:'Ali#12',flag:'',rating:1210,playing:false},{id:6,name:'Vali#3',flag:'',rating:1300,playing:false}]});
const btn=id=>d.querySelector(`#plList [data-ch="${id}"]`),waiting=id=>btn(id).disabled&&/Kutilmoqda/.test(btn(id).textContent),free=id=>!btn(id).disabled&&/Chaqirish/.test(btn(id).textContent);
setTimeout(()=>{try{
 const sent=[],ch=()=>sent.filter(x=>x.type==='challenge.send');w.__shkTest.sendTo(sent);
 $('playersBtn').click();list();
 btn(5).click();ok(waiting(5),'the button must say "waiting" at once');ok(ch().length===1&&ch()[0].to===5,'challenge sent');
 list();ok(waiting(5)&&free(6),'the list refresh must keep the waiting state');
 w.__shkTest.net({type:'challenge.sent',id:1,ttlSeconds:30});ok(waiting(5),'still waiting after "sent"');
 w.__shkTest.net({type:'challenge.declined'});ok(free(5),'declined frees the button');
 btn(5).click();w.__shkTest.net({type:'challenge.sent',id:2,ttlSeconds:30});fire(33000);ok(free(5)&&/Javob bo'lmadi/.test($('gt').textContent),'opponent left: must end with "no answer"');
 btn(6).click();btn(5).click();ok(free(6)&&waiting(5),'only the last challenge is waiting');
 fire(5000);ok(free(5)&&/Server javob bermadi/.test($('gt').textContent),'silent server must be reported');
 // a game left through the home button is still running
 w.__shkTest.sendTo(sent);const board=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
 w.__shkTest.net({type:'game.state',gameId:'g',you:'WHITE',board,turn:'WHITE',moveNo:0,serverNow:0,deadline:60000,white:{id:1,name:'Me',rating:1200},black:{id:9,name:'X',rating:1200},result:'ONGOING'});
 $('gHome').click();$('playersBtn').click();list();const n=ch().length;btn(5).click();
 ok($('s-game').classList.contains('on'),'must return to the running game');ok(ch().length===n,'no challenge during a game');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},900);
