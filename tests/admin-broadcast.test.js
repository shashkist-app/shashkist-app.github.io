// admin panel: the invitation to all players is asked first, shows its progress and can be paused or stopped
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const now='2026-12-26T14:00:00Z'; // 19:00 in Tashkent
const idle={now,current:null,history:[],byText:[],nextAllowedAt:null,audience:{total:214,recipients:98,nightNow:3,skipped:{SEEN_TODAY:58,BLOCKED:23}}};
const run=(o={})=>({now,nextAllowedAt:null,history:[],byText:[{text:'PLAY',sent:8,returned:2}],current:Object.assign({id:7,status:'RUNNING',batch:10,pauseMinutes:5,createdAt:now,
 nextAt:'2026-12-26T14:03:10Z',total:98,queued:58,sent:38,blocked:1,failed:0,skipped:1,returned:6},o)});
let answer=idle,refuse=null;const posts=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){
 w.Telegram={WebApp:{initData:'x',ready(){},expand(){}}};w.scrollTo=()=>{};
 w.fetch=async(u,o={})=>{const p=new URL(u).pathname.replace('/api','');
  if(p.startsWith('/admin/broadcast')){if(o.method==='POST'){posts.push([p,JSON.parse(o.body)]);if(refuse)return{ok:false,status:409,json:async()=>({error:refuse})};
    if(p==='/admin/broadcast')answer=run();if(p.endsWith('/pause'))answer=run({status:'PAUSED'});if(p.endsWith('/stop'))answer={...idle,nextAllowedAt:'2027-01-02T14:00:00Z',history:[{...run().current,status:'STOPPED'}]};
    if(p.endsWith('/test'))return{ok:true,status:200,json:async()=>({PLAY:'OK',BLITZ:'OK'})}}
   if(answer===404)return{ok:false,status:404,json:async()=>({})};
   return{ok:true,status:200,json:async()=>answer}}
  return{ok:true,status:200,json:async()=>p==='/auth'?{token:'t'}:p==='/admin/reminders'?{today:{},returns:[]}:p==='/admin/stats'?{}:[]}};
 w.addEventListener('error',e=>errs.push(e.message))}});
const d=dom.window.document,wait=()=>new Promise(r=>setTimeout(r,60)),text=()=>d.querySelector('#view').textContent.replace(/\s+/g,' ');
const press=async s=>{const b=d.querySelector(s);assert(b,'button '+s);if(b)b.click();await wait()};
(async()=>{
 await new Promise(r=>setTimeout(r,300));
 await press('[data-tab=reminders]');
 assert(text().includes('98 kishi')&&text().includes("10 bo'lakda, taxminan 19:45 da tugaydi"),'who gets it and when it ends');
 assert(text().includes('116 tasi')&&text().includes("Bugun o'yinga kirgan 58"),'who does not get it');
 assert(text().includes('3 kishida hozir kech'),'night for some players');
 await press('[data-inv-batch="50"]');assert(text().includes("2 bo'lakda, taxminan 19:05"),'a bigger batch ends sooner');
 await press('[data-inv-batch="10"]');await press('[data-inv-pause="10"]');assert(text().includes('taxminan 20:30'),'longer pause');
 await press('[data-inv-pause="5"]');
 await press('[data-inv=test]');assert(posts.length===1&&posts[0][0].endsWith('/test')&&text().includes('2 ta namuna yuborildi'),'test goes to the owner');
 d.querySelector('[data-inv-text=FRIEND]').click();
 await press('[data-inv=start]');assert(posts.length===1&&d.querySelector('.ov').textContent.includes('98 kishiga'),'asks before sending');
 await press('[data-inv=close]');assert(posts.length===1&&!d.querySelector('.ov'),'cancel sends nothing');
 assert(!d.querySelector('[data-inv-text=FRIEND]').checked,'the choice of texts outlives a redraw');
 refuse='TOO_SOON';await press('[data-inv=start]');await press('[data-inv=go]');assert(text().includes("Haftasiga ko'pi bilan bir marta"),'the refusal is explained');refuse=null;
 await press('[data-inv=start]');await press('[data-inv=go]');
 const go=posts[posts.length-1];assert(go[0]==='/admin/broadcast'&&go[1].batch===10&&go[1].pauseMinutes===5&&go[1].texts.join()==='PLAY,BLITZ,COMPUTER,LEAGUE','starts with the choices '+JSON.stringify(go));
 assert(text().includes('98 kishidan 40 tasi')&&text().includes('Keyingi 10 kishi 4 daqiqadan keyin'),'progress');
 assert(text().includes('yetganlarning 16%'),'how many came back');
 await press('[data-inv=pause]');assert(posts[posts.length-1][0]==='/admin/broadcast/7/pause'&&d.querySelector('[data-inv=resume]'),'pause');
 const n=posts.length;await press('[data-inv=stop]');assert(posts.length===n&&d.querySelector('.ov'),'stop is asked first');
 await press('[data-inv=stopNow]');assert(posts[n][0]==='/admin/broadcast/7/stop'&&text().includes("To'xtatilgan"),'stopped, in the history');
 assert(d.querySelector('[data-inv=start]').disabled&&text().includes('dan mumkin'),'not again in the same week');
 answer=404;await press('[data-tab=reminders]');assert(text().includes('Server yangilangandan keyin chiqadi')&&d.querySelector('#remTest'),'an older server');
 console.log('errs',errs);process.exit(0);
})();
