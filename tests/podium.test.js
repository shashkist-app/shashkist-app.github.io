// rating podium: free places, nobody listed twice, and the own row says only what the server's list proves
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];let answer=()=>null;
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});
 w.fetch=async u=>{u=String(u);if(!u.includes('/leaderboard'))return{ok:true,json:async()=>({})};const r=answer(u.split('scope=')[1]);return r?{ok:true,json:async()=>r}:{ok:false,status:500,json:async()=>({})}};
 w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id),q=s=>d.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const P=(i,rating,x={})=>({id:i,name:'P'+i,tag:i,country:'UZ',rating,...x});
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const open=async(tab,r)=>{answer=()=>r;w.__shkTest.ratingTabs.on(true);q('#bnav [data-go="rating"]').click();q(`#ltabs [data-lt="${tab}"]`).click();await wait(50)};
const line=()=>$('ldMe').querySelector('small').textContent,free=()=>d.querySelectorAll('#ldPod .free').length;
setTimeout(async()=>{try{
 const T=w.__shkTest.podium;T.me('Me',7);T.games(5);T.rating(1210);
 const me=r=>({id:777,name:'Me',tag:7,country:'UZ',rating:r});

 await open(1,{scope:'all',top:[P(1,1500),P(2,1480),P(3,1460),P(4,1400),P(5,1339),me(1332)]});T.lang('uz');
 assert(!$('ldPod').hidden&&free()===0&&q('#ldPod .pdA').dataset.pid==='1','three players on the podium, best in the middle');
 assert(q('#ldPod .pdA .nm').textContent==='P1'&&d.querySelectorAll('#ldPod .shn').length===1,'only the first place shimmers');
 assert(!$('ldMe').hidden&&q('#ldMe .n').textContent==='6'&&line()==="5-o'ringa 8 · top 3 ga 129 ochko",'points to the next place and to top 3: '+line());
 for(const l of ['uz','uzc','kaa','ru','kk','ky','tg','tk','az','en']){T.lang(l);assert(/8/.test(line())&&/129/.test(line())&&!/[{}<>]|undefined/.test(line()),l+': '+line())}
 T.lang('uz');

 await open(1,{scope:'all',top:[P(1,1500),P(2,1480),P(3,1460),me(1460)]});assert(line()==='Top 3 ga 1 ochko qoldi','fourth with equal points: '+line());
 await open(1,{scope:'all',top:[P(1,1500),me(1480),P(3,1460),P(4,1400)]});assert($('ldMe').hidden&&q('#ldPod .pdB').classList.contains('you'),'on the podium: no own row');
 await open(1,{scope:'all',top:[P(1,1500),P(2,1480),P(3,1460),P(4,1400)]});assert($('ldMe').hidden,'a short list without me: nothing is guessed');
 await open(1,{scope:'all',top:many(100,i=>P(i+1,1700-i))});assert(q('#ldMe .n').textContent==='100+'&&line()==='Top 3 ga 489 ochko qoldi','below the first hundred: '+line());

 await open(0,{scope:'week',top:[P(1,1500,{gain:24})]});
 assert(free()===2&&q('#ldPod .pdA .pt').textContent==='+24'&&$('lead').hidden,'one player: two free places, no second list');
 assert(line()==="2-o'rin bo'sh: yuting va egallang",'invited to the free place: '+line());
 await open(0,{scope:'week',top:[]});assert(free()===3&&!$('lead').hidden&&$('lead').textContent.trim(),'new week: three free places and a word about it');
 T.games(0);await open(0,{scope:'week',top:[]});assert($('ldMe').hidden,'a newcomer sees the first-game banner, not the own row');T.games(5);
 await open(0,{scope:'week',top:[P(1,1500,{gain:80}),P(2,1300,{gain:70}),P(3,1200,{gain:64}),P(4,1200,{gain:9})]});assert(/\+65/.test(line()),'the week: '+line());
 await open(2,{scope:'country',country:null,top:[]});assert($('ldPod').hidden&&$('ldMe').hidden,'unknown country: no podium');
 await open(1,null);assert($('ldPod').hidden&&!$('lead').hidden,'a failure: no podium, the message stays');

 const evil='<img src=x onerror=1>';await open(1,{scope:'all',top:[{...P(1,1500),name:evil}]});assert(!q('#ldPod img')&&q('#ldPod .pdA .nm').textContent===evil,'names are text');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
