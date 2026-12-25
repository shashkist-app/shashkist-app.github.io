// admin panel: the time of the next server update is set, shown, cancelled; its result and a missing host job are told
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','admin.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const soon=new Date(Date.now()+3*36e5+30*6e4).toISOString(),calls=[];let refuse=null,tick;
let U={jobAlive:true,current:null,last:null};
const DATA={'/admin/stats':{},'/admin/live':[],'/admin/users':[],'/admin/games-by-hour':[{hour:20,games:5},{hour:3,games:2}].concat([...Array(24).keys()].filter(h=>h!==20&&h!==3&&h!==4&&h!==5).map(hour=>({hour,games:1})))};
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://shashkist.games/admin.html',beforeParse(w){
 w.setInterval=f=>{tick=f;return 1};
 w.fetch=async(u,o)=>{const p=new URL(u).pathname.replace('/api','');
  const res=(status,d)=>({ok:status<300,status,json:async()=>d});
  if(o.method==='POST'&&p!=='/auth/widget')calls.push({p,body:JSON.parse(o.body)});
  if(p==='/auth/widget')return res(200,{token:'t'});
  if(p==='/admin/server-update'&&o.method==='POST'){if(refuse)return res(409,{error:refuse});U.current={status:'PLANNED',runAt:soon}}
  if(p==='/admin/server-update/cancel'){U.current=null;return res(200,{...U,ok:true})}
  if(p.startsWith('/admin/server-update'))return U?res(200,U):res(404,{});
  return DATA[p]?res(200,DATA[p]):res(404,{})};
 w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,wait=(ms=80)=>new Promise(r=>setTimeout(r,ms)),box=()=>d.querySelector('.alarm'),text=()=>box().textContent;
const press=()=>d.querySelector('[data-plan-form]').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
(async()=>{
 w.onTelegramAuth({id:2,auth_date:Math.floor(Date.now()/1000),hash:'ab'});await wait(150);
 assert(d.querySelector('#planAt').value==='04:30','the quiet time is offered: '+d.querySelector('#planAt').value);
 d.querySelector('#planAt').value='05:10';d.querySelector('#planAt').focus();
 const field=d.querySelector('#planAt');tick();await wait();
 assert(d.querySelector('#planAt')===field,'no redraw while the time is being picked');
 field.blur();tick();await wait();
 assert(d.querySelector('#planAt')!==field&&d.querySelector('#planAt').value==='05:10','a redraw keeps the picked time');
 refuse='NO_JOB';press();await wait();assert(/yordamchi ishlamayapti/.test(text()),'refusal is told');refuse=null;
 calls.length=0;press();press();await wait();
 assert(calls.length===1&&calls[0].body.time==='05:10','a double press sends once');
 assert(/3 soat (30|29) daq qoldi/.test(text())&&!d.querySelector('#planAt')&&!/ishlamayapti/.test(text()),'planned time is shown: '+text());
 d.querySelector('[data-plan=cancel]').click();await wait();
 assert(calls.length===2&&d.querySelector('#planAt'),'cancelled, a new time can be set');
 U={jobAlive:true,current:{status:'RUNNING',startedAt:soon},last:null};await w.eval('show()');
 assert(/Yangilanmoqda/.test(text())&&!box().querySelector('button'),'a running update cannot be stopped');
 U={jobAlive:true,current:null,last:{status:'FAILED',finishedAt:soon,log:'<b>xato</b>'}};await w.eval('show()');
 assert(/Yangilanmadi/.test(text())&&box().querySelector('pre').textContent==='<b>xato</b>','failure with its log, escaped');
 U={jobAlive:false,current:null,last:null};await w.eval('show()');
 assert(/install-cron/.test(text())&&!d.querySelector('#planAt'),'without the host job: the setup command, no time field');
 U=null;await w.eval('show()');assert(!box()&&d.querySelector('.big'),'an older server: the card as before');
 console.log('errs',errs);process.exit();
})();
