// admin panel: a player's own name stays, the traffic source is a separate badge next to it
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const user=(id,name,source)=>({id,name,tag:1000+id,source,lang:'uz',country:null,rating:1200,games:1,coins:5,createdAt:'2026-12-23T14:00:00Z',lastSeenAt:'2026-12-23T14:00:00Z',bannedAt:null});
const inv=Object.assign(user(6,'Bobur','referral'),{invitedBy:'<i>Aziz#1001'});
const old=user(5,'OldServer');delete old.source; // a server without this field yet
const DATA={'/auth':{token:'t'},'/admin/stats':{},'/admin/live':[],'/admin/games':[],'/admin/daily':{days:[]},'/admin/reminders':{},
 '/admin/users':[user(1,'Aziz','instagram'),user(2,'Malika','referral'),user(3,'Sardor','<b>x'),user(4,'Jasur',null),old,inv,Object.assign(user(7,'Lola','story_ig'),{invitedBy:'Aziz#1001'})],
 '/admin/growth':{total:7,active7:7,active30:7,blocked:0,blockedDays:[],online:[],cohorts:[],countries:[],bySource:[],
  sources:[{source:'instagram',users:4,played:2,played3:1,back:1,stars:50}]}};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){
 w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};
 w.fetch=async u=>{const d=DATA[new URL(u).pathname.replace('/api','')];return{ok:!!d,status:d?200:404,json:async()=>d||{}}};
 w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document;
setTimeout(()=>{
 const row=name=>[...d.querySelectorAll('[data-tbl=users] tbody tr')].find(r=>r.textContent.includes(name));
 const tag=name=>{const r=row(name);assert(r,name+' is listed');return r&&r.querySelector('.tag')};
 assert(tag('Aziz')&&tag('Aziz').textContent==='Instagram'&&tag('Aziz').getAttribute('style').includes('--ig'),'ad badge');
 assert(tag('Malika')&&tag('Malika').textContent==="Do'st taklifi",'invite badge');
 assert(tag('Bobur')&&tag('Bobur').textContent==="Do'st taklifi: <i>Aziz",'invite badge names the inviter, escaped, without the number');
 assert(tag('Lola')&&tag('Lola').textContent==='Instagram storis: Aziz','a Story badge names the kind of Story and the sharer');
 assert(tag('Sardor')&&tag('Sardor').textContent==='<b>x','tag is escaped');
 assert(!tag('Jasur'),'no badge for an unknown source');
 assert(!tag('OldServer'),'no badge from an older server');
 assert(!/#\d/.test(d.querySelector('[data-tbl=users]').textContent),'no #number next to names');
 d.querySelector('[data-tab=growth]').click();
 setTimeout(()=>{const c=[...d.querySelectorAll('[data-tbl=sources] tbody td')].map(x=>x.textContent);
  assert(c.join('|')==='Instagram|4|2 50%|1 25%|50','sources table '+c);
  console.log('errs',errs);process.exit(0)},100);
},500);
