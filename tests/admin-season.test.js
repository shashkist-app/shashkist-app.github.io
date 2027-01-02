// admin panel: everyone back to 1200 and the explanation are both asked first, in this order, and can be taken back
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const now='2027-01-02T12:40:00Z',before={players:214,changed:150,highest:1871,recipients:180,last:null};
const last=o=>Object.assign({id:1,resetAt:now,notifiedAt:null,players:214},o);
const idle={now,current:null,history:[],byText:[],nextAllowedAt:null,audience:{total:214,recipients:98,nightNow:0,skipped:{}}};
const sending={...idle,byText:[{text:'RESET',sent:50,returned:2}],current:{id:9,status:'RUNNING',batch:50,pauseMinutes:1,createdAt:now,nextAt:now,total:180,queued:130,sent:50,blocked:0,failed:0,skipped:0,returned:2}};
let answer=before,mail=idle,refuse=null;const posts=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){
 w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};w.scrollTo=()=>{};
 w.fetch=async(u,o={})=>{const p=new URL(u).pathname.replace('/api','');
  if(p.startsWith('/admin/rating-reset')){if(answer===404)return{ok:false,status:404,json:async()=>({})};
   if(o.method==='POST'){posts.push(p.replace('/admin/rating-reset','')||'/');if(refuse)return{ok:false,status:409,json:async()=>({error:refuse})};
    if(p.endsWith('/test'))return{ok:true,status:200,json:async()=>({result:'OK'})};
    if(p.endsWith('rating-reset'))answer={...before,changed:0,highest:1200,last:last()};
    if(p.endsWith('/notify')){answer={...answer,last:last({notifiedAt:now})};mail=sending}
    if(p.endsWith('/undo'))answer=before}
   return{ok:true,status:200,json:async()=>answer}}
  return{ok:true,status:200,json:async()=>p==='/auth'?{token:'t'}:p==='/admin/broadcast'?mail:p==='/admin/reminders'?{today:{},returns:[]}:p==='/admin/stats'?{}:[]}};
 w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document,wait=()=>new Promise(r=>setTimeout(r,60)),text=()=>d.querySelector('#view').textContent.replace(/\s+/g,' ');
const $=a=>d.querySelector(`[data-season=${a}]`),press=async a=>{assert($(a),'button '+a);if($(a))$(a).click();await wait()};
(async()=>{
 await new Promise(r=>setTimeout(r,300));
 d.querySelector('[data-tab=reminders]').click();await wait();
 assert($('notify').disabled,'no message before the reset');assert(text().includes('1 871'.replace(' ',text().match(/1(.)871/)?.[1]||' ')),'the highest rating');
 await press('test');assert(posts.join()==='/test'&&text().includes('Namuna yuborildi'),'sample to the owner only');
 await press('reset');assert(posts.length===1&&d.querySelector('.ov').textContent.includes('1200 bo\'lsinmi'),'asks before the reset');
 await press('close');assert(posts.length===1&&!d.querySelector('.ov'),'cancel changes nothing');
 refuse='BUSY';await press('reset');await press('resetNow');assert(text().includes('Yana bir marta bosing')&&!d.querySelector('.ov'),'the refusal is explained');refuse=null;
 await press('reset');await press('resetNow');assert(posts.at(-1)==='/'&&d.querySelector('.step .ok path')&&text().includes('Reytinglar 1200 qilingan')&&!$('reset')&&!$('notify').disabled,'reset done, the message opens');
 const n=posts.length;await press('notify');assert(posts.length===n&&d.querySelector('.ov').textContent.includes('180 kishiga'),'asks before sending');
 await press('notifyNow');assert(posts.at(-1)==='/notify'&&!$('notify')&&text().includes('Yangi mavsum xabari yuborilmoqda: 180 kishidan 50 tasi'),'sending, with progress, not twice');
 await press('undo');assert(posts.at(-1)==='/notify'&&d.querySelector('.ov').textContent.includes('yodda tuting'),'undo is asked too');
 await press('undoNow');assert(posts.at(-1)==='/undo'&&$('reset')&&$('notify').disabled,'taken back');
 answer={...before,changed:12,last:last({notifiedAt:now})};d.querySelector('[data-tab=reminders]').click();await wait();assert($('reset')&&$('undo'),'can be done again later');
 answer=404;mail=idle;d.querySelector('[data-tab=reminders]').click();await wait();assert(text().includes('Server yangilangandan keyin chiqadi')&&d.querySelector('[data-inv=start]'),'an older server');
 console.log('errs',errs);process.exit(0);
})();
