// admin panel: every list is a table, codes are shown in plain words, player text is escaped
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const at='2026-12-23T14:00:00Z',X='<i>x</i>#1';
const DATA={'/auth':{token:'t'},'/admin/stats':{},
 '/admin/live':[{white:X,whiteRating:1200,black:'Computer',blackRating:1500,botLevel:'LEGEND',moveNo:7,startedAt:at}],
 '/admin/games':[{white:X,black:'Computer',botLevel:'MASTER',result:'BLACK_WINS',reason:'AWAY',endedAt:at},
  {white:'Ali#2',black:'Vali#3',botLevel:null,result:'DRAW',reason:'NEW_CODE',endedAt:at}],
 '/admin/users':[{id:9,name:'Ali',tag:2,lang:'uz',rating:1200,games:0,played:2,coins:5,createdAt:at,lastSeenAt:at,bannedAt:null}],
 '/admin/sources':[{source:'instagram',users:2,today:1,played:2,returned:1}],
 '/admin/daily':{days:[{day:'2026-12-23',newUsers:3,active:4,games:5,pvp:1,d1:33.3,d7:null,ads:0,stars:0,payers:0}],summary:{}},
 '/admin/feedback':[{id:4,player:X,kind:'BUG',text:'<b>matn</b>',status:'NEW',createdAt:at}],
 '/admin/payments':[{id:1,player:X,product:'frame.3',stars:50,status:'PAID',createdAt:at}],
 '/admin/reminders':{enabled:true,today:{'DAILY:QUEUED':2},returns:[{kind:'AWAY1',sent:40,failed:3,returned:10}]}};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){
 w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};
 w.fetch=async u=>({ok:true,status:200,json:async()=>DATA[new URL(u).pathname.replace('/api','')]});
 w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document,wait=ms=>new Promise(r=>setTimeout(r,ms));
const cells=(id,n=0)=>{const r=d.querySelectorAll(`[data-tbl=${id}] tbody tr`)[n];assert(r,id+' row '+n);return r?[...r.cells]:[]};
const text=(id,n)=>cells(id,n).map(c=>c.textContent.trim());
const square=()=>d.querySelectorAll('[data-tbl]').forEach(t=>{const h=t.querySelectorAll('th').length;
 t.querySelectorAll('tbody tr').forEach(r=>assert(r.cells.length===h,t.dataset.tbl+' cells match headers'))});
const open=async tab=>{d.querySelector(`[data-tab=${tab}]`).click();await wait(60);square()};
(async()=>{
 await wait(300);square();
 const g=text('games');
 assert(g[0]===X&&g[1]==='Kompyuter'&&g[2]==='Usta'&&g[3]==='Qora yutdi'&&g[5]==="O'yindan chiqib ketdi",'game row '+g);
 assert(cells('games')[1].classList.contains('win')&&!cells('games')[0].classList.contains('win'),'winner marked');
 assert(text('games',1)[2]==='—'&&text('games',1)[5]==='NEW_CODE','unknown reason stays readable');
 assert(text('live')[2]==='Afsona'&&text('live')[3]==='7','live row');
 assert(text('sources').join('|')==='Instagram|2|+1|2 100%|1 50%','source row '+text('sources'));
 assert(!d.querySelector('[data-ban]'),'no ban button on the today tab');
 d.querySelector('[data-tbl=games]').scrollLeft=40;await dom.window.eval('show()');
 assert(d.querySelector('[data-tbl=games]').scrollLeft===40,'refresh keeps sideways scroll');
 assert(text('users')[3]==='2','friendly games are counted in Partiya: '+text('users'));
 await open('users');assert(d.querySelector('[data-tbl=users] [data-ban="9"]'),'ban button in the players table');
 await open('daily');assert(text('daily')[5]==='33,3%'&&text('daily')[6]==='—','daily row');
 await open('feedback');assert(text('feedback')[2]==='<b>matn</b>'&&d.querySelectorAll('[data-fb="4"]').length===3,'feedback row');
 await open('payments');assert(text('payments').slice(0,4).join('|')===X+"|frame.3|50|To'langan",'payment row');
 await open('reminders');assert(text('reminders')[0]==="Kunlik sovg'a"&&text('reminders')[2]==='2','reminder row');
 assert(text('returns').join('|')==='1 kun kelmadi|40|3|10 25%','returned row '+text('returns'));
 console.log('errs',errs);process.exit(0);
})();
