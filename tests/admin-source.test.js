// admin panel: a player's own name stays, the traffic source is a separate badge next to it
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const user=(id,name,source)=>({id,name,tag:1000+id,source,lang:'uz',country:null,rating:1200,games:1,coins:5,createdAt:'2026-12-23T14:00:00Z',lastSeenAt:'2026-12-23T14:00:00Z',bannedAt:null});
const inv=Object.assign(user(6,'Bobur','referral'),{invitedBy:'<i>Aziz#1001'});
const old=user(5,'OldServer');delete old.source; // a server without this field yet
const DATA={'/auth':{token:'t'},'/admin/stats':{},'/admin/live':[],'/admin/games':[],
 '/admin/users':[user(1,'Aziz','instagram'),user(2,'Malika','referral'),user(3,'Sardor','<b>x'),user(4,'Jasur',null),old,inv,Object.assign(user(7,'Lola','story_ig'),{invitedBy:'Aziz#1001'})],
 '/admin/sources':[{source:'instagram',users:1,today:1,played:1,returned:0}]};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){
 w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};
 w.fetch=async u=>({ok:true,status:200,json:async()=>DATA[new URL(u).pathname.replace('/api','')]});
 w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document;
setTimeout(()=>{
 const row=name=>[...d.querySelectorAll('[data-tbl=users] tbody tr')].find(r=>r.textContent.includes(name+'#'));
 const tag=name=>{const r=row(name);assert(r,name+' is listed');return r&&r.querySelector('.tag')};
 assert(tag('Aziz')&&tag('Aziz').textContent==='Instagram'&&tag('Aziz').classList.contains('new'),'ad badge');
 assert(tag('Malika')&&tag('Malika').textContent==="Do'st taklifi",'invite badge');
 assert(tag('Bobur')&&tag('Bobur').textContent==="Do'st taklifi: <i>Aziz#1001",'invite badge names the inviter, escaped');
 assert(tag('Lola')&&tag('Lola').textContent==='Instagram storis: Aziz#1001','a Story badge names the kind of Story and the sharer');
 assert(tag('Sardor')&&tag('Sardor').textContent==='<b>x','tag is escaped');
 assert(!tag('Jasur'),'no badge for an unknown source');
 assert(!tag('OldServer'),'no badge from an older server');
 assert(d.querySelector('[data-tbl=sources] td b').textContent==='Instagram','readable name in the sources table');
 console.log('errs',errs);process.exit(0);
},500);
