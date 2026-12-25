// rating tabs: each asks the server for its own list, once; late answers stay in their tab; an old server leaves only the full list
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[],calls=[];let answer;
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});
 w.fetch=async u=>{u=String(u);if(!u.includes('/leaderboard'))return{ok:true,json:async()=>({})};calls.push(u);const r=await answer(u);if(!r)return{ok:false,status:500,json:async()=>({})};return{ok:true,json:async()=>r}};
 w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const P=(id,name,rating,gain)=>({id,name,tag:id,country:'UZ',rating,gain});
const tab=i=>d.querySelector(`#ltabs [data-lt="${i}"]`).click(),scopes=()=>calls.map(u=>u.split('scope=')[1]).join();
setTimeout(async()=>{try{
 const R=w.__shkTest.ratingTabs;
 d.querySelector('#bnav [data-go="rating"]').click();assert(!$('topNote').hidden&&$('topNote').textContent,'offline the list is called sample data');

 const lists={all:{scope:'all',top:[P(1,'Ali',1300),P(2,'Vali',1290)]},week:{scope:'week',top:[P(2,'Vali',1290,24)]},country:{scope:'country',country:null,top:[]}};
 let slow;answer=u=>u.endsWith('week')?new Promise(r=>slow=()=>r(lists.week)):lists[u.split('scope=')[1]];
 R.on(true);d.querySelector('#bnav [data-go="rating"]').click();await wait(60);
 assert($('lead').textContent.includes('Ali#1'),'all players');assert($('topNote').hidden,'online there is no sample data line');
 assert(scopes()==='all','one request, not a loop: '+scopes());

 tab(0);assert(!$('lead').textContent.includes('Ali'),'the full list is not shown as the week');
 tab(1);slow();await wait(60);assert($('lead').textContent.includes('Ali#1')&&!$('lead').textContent.includes('+24'),'late week answer stays in its tab');
 tab(0);assert($('lead').textContent.includes('Vali#2')&&$('lead').textContent.includes('+24')&&!$('lead').textContent.includes('Ali#1'),'week shows points won');
 tab(2);await wait(60);assert($('lead').querySelectorAll('.lb').length===0&&$('lead').textContent.trim(),'unknown country says so');
 assert(scopes()==='all,week,country','each list asked once: '+scopes());

 answer=()=>null;R.on(true);tab(0);await wait(60);assert($('lead').textContent.trim()&&calls.length===4,'a failure is shown and not retried in a loop');
 answer=()=>({top:[P(1,'Ali',1300)]});R.on(true);tab(0);await wait(60);
 assert($('ltabs').hidden&&$('lead').textContent.includes('Ali#1')&&!$('lead').textContent.includes('+'),'old server: only the full list, no dead tabs');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
