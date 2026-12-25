// admin panel in a browser: Telegram Login, owner check, player card, one message per press, pages, sign-in renewal
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const at='2026-12-23T14:00:00Z',calls=[];let owner=false,expired=false;
const U={id:9,name:'Ali',tag:2002,lang:'uz',rating:1200,played:2,wins:1,coins:5,stars:0,invited:0,createdAt:at,lastSeenAt:at,bannedAt:null,botBlocked:false};
const DATA={'/admin/stats':{},'/admin/live':[],'/admin/users':[U],'/admin/daily':{days:[]},
 '/admin/users/9':{player:U,days:Array(14).fill(true),messages:[{id:1,text:'<i>eski</i>',status:'SENT',createdAt:at}]},'/admin/users/9/message':{status:'BLOCKED'},
 '/admin/page/feedback':{rows:[{id:4,userId:9,player:'Ali#2002',kind:'IDEA',text:'matn',status:'NEW',createdAt:at,answer:null}],total:60}};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://shashkist.games/admin.html',beforeParse(w){
 w.fetch=async(u,o)=>{const p=new URL(u).pathname.replace('/api','');calls.push({p,q:new URL(u).search,body:o.body&&JSON.parse(o.body)});
  const res=(status,d)=>({ok:status<300,status,json:async()=>d});
  if(p==='/auth/widget'){expired=false;return res(200,{token:'t'})}
  if(expired)return res(401,{});if(!owner)return res(403,{error:'FORBIDDEN'});
  return DATA[p]?res(200,DATA[p]):res(404,{})};
 w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,wait=(ms=80)=>new Promise(r=>setTimeout(r,ms)),opened=()=>d.body.classList.contains('in');
(async()=>{
 await wait();
 assert(!opened()&&d.querySelector('#tgLogin script').getAttribute('data-telegram-login')==='ShashkistGameBot','sign-in button');
 assert(!calls.length,'nothing is asked before sign-in');
 w.onTelegramAuth({id:1,auth_date:Math.floor(Date.now()/1000),hash:'ab'});await wait();
 assert(!opened()&&/egasiniki emas/.test(d.body.textContent),'another account stays outside');
 owner=true;w.onTelegramAuth({id:2,auth_date:Math.floor(Date.now()/1000),hash:'ab'});await wait(200);
 assert(opened(),'the owner gets in');
 expired=true;d.querySelector('[data-tab=users]').click();await wait();
 assert(opened()&&d.querySelector('[data-tbl=users] [data-user]'),'an old token is renewed without a new sign-in');
 d.querySelector('[data-user="9"]').click();await wait();
 assert(d.querySelector('#player .said').textContent.startsWith('<i>eski</i>'),'earlier message, escaped');
 const f=d.querySelector('#player form');f.querySelector('textarea').value='Salom';
 const press=()=>f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));press();press();await wait();
 const sent=calls.filter(c=>c.p==='/admin/users/9/message');
 assert(sent.length===1&&sent[0].body.text==='Salom','a double press sends once');
 assert(/bloklagan/.test(f.querySelector('[data-result]').textContent)&&f.querySelector('textarea').value==='Salom','not delivered: told, text kept');
 d.querySelector('[data-tab=feedback]').click();await wait();
 assert(/1–25, jami 60/.test(d.querySelector('.pager').textContent),'pager');
 d.querySelector('.reply textarea').value='Rahmat';d.querySelector('.reply form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait();
 assert(calls[calls.length-1].body.feedbackId===4,'an answer names its feedback');
 d.querySelector('[data-page="3"]').click();await wait();
 assert(calls[calls.length-1].q.startsWith('?page=3&'),'page 3 '+calls[calls.length-1].q);
 // a block of the bot page: choices survive a redraw, and it can ask for the 10 second refresh
 DATA['/admin/reminders']={};
 w.eval(`MESSAGE_CARDS.push(async()=>{state.live=true;return '<input data-keep="who"><input type="checkbox" data-keep="uz">'})`);
 d.querySelector('[data-tab=reminders]').click();await wait();
 d.querySelector('[data-keep=who]').value='hamma';d.querySelector('[data-keep=uz]').checked=true;await w.eval('show()');
 assert(d.querySelector('[data-keep=who]').value==='hamma'&&d.querySelector('[data-keep=uz]').checked&&w.eval('state.live'),'choices survive a redraw');
 d.querySelector('#logout').click();
 assert(!opened()&&!w.localStorage.getItem('shk_web')&&!d.querySelector('.pager'),'sign out clears the page');
 console.log('errs',errs);process.exit(0);
})();
