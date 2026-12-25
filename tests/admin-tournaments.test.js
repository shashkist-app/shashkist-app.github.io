// admin panel: the Tournament page shows tables, prizes and suspicious games, and survives an older server
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const DATA={'/auth':{token:'t'},'/admin/stats':{},'/admin/live':[],'/admin/users':[],'/admin/daily':{days:[]},
 '/admin/tournaments':[{id:2,startsAt:'2027-01-03T16:00:00Z',status:'PLANNED',joined:3,played:0,table:[],suspicious:[]},
  {id:1,startsAt:'2026-12-27T16:00:00Z',status:'FINISHED',joined:9,played:2,table:[{id:5,name:'<b>Ali',place:1,points:8,games:5,prize:500},{id:6,name:'Vali',place:2,points:0,games:1,prize:0}],
   suspicious:[{game:'g',white:'<b>Ali',black:'Vali',result:'WHITE_WINS',reason:'RESIGN',moves:4}]}]};
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};
 w.fetch=async u=>{const d=DATA[new URL(u).pathname.replace('/api','')];return{ok:!!d,status:d?200:404,json:async()=>d||{}}};w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document,open=()=>d.querySelector('[data-tab=tour]').click(),cells=id=>[...d.querySelectorAll(`[data-tbl=${id}] tbody td`)].map(x=>x.textContent).join('|');
setTimeout(()=>{open();setTimeout(()=>{
 assert(cells('tour1')==='1|<b>Ali|8|5|500|2|Vali|0|1|—','table '+cells('tour1'));
 assert(/^<b>Ali\|Vali\|4\|/.test(cells('tourS1')),'suspicious games '+cells('tourS1'));
 assert(/Kutilmoqda/.test(d.getElementById('view').textContent),'the planned one');
 delete DATA['/admin/tournaments'];open();setTimeout(()=>{assert(/Server yangilangandan/.test(d.getElementById('view').textContent),'older server');console.log('errs',errs);process.exit(0)},100)},100)},500);
