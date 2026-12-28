// Full screen: phones with a new Telegram ask for it, others are left alone; the page knows when it is on.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];
function open(platform,version,isFullscreen,fail){const s={asked:0,on:{}};
 const app={initData:'',initDataUnsafe:{},themeParams:{},platform,version,isFullscreen,ready(){},expand(){},
  isVersionAtLeast:v=>parseFloat(version)>=parseFloat(v),onEvent:(n,f)=>{(s.on[n]||=[]).push(f)},
  requestFullscreen(){s.asked++;if(fail)throw new Error('WebAppMethodUnsupported')}};
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.AudioContext=undefined;
  w.matchMedia=()=>({matches:true,addListener(){}});w.HTMLCanvasElement.prototype.getContext=()=>null;w.HTMLElement.prototype.animate=()=>({});
  w.fetch=async()=>{throw new TypeError('offline')};w.addEventListener('error',e=>errs.push(e.message));w.console.warn=()=>{};w.Telegram={WebApp:app}}});
 s.fs=()=>dom.window.document.documentElement.classList.contains('fs');
 s.change=v=>{app.isFullscreen=v;(s.on.fullscreenChanged||[]).forEach(f=>f.call(app))};
 s.alive=()=>!!dom.window.document.querySelector('#bnav button');
 return s}
const is=(what,a,b)=>{if(a!==b)errs.push(`${what}: ${a}, expected ${b}`)};
for(const p of['android','ios']){const a=open(p,'8.0',false);is(p+' asks',a.asked,1);is(p+' before the answer',a.fs(),false);
 a.change(true);is(p+' on',a.fs(),true);a.change(false);is(p+' off',a.fs(),false)}
const ready=open('android','9.0',true);is('already full screen: asks',ready.asked,0);is('already full screen: marked',ready.fs(),true);
is('old Telegram',open('android','7.10',undefined).asked,0);
for(const p of['tdesktop','macos','weba','unknown'])is(p,open(p,'9.0',false).asked,0);
const bad=open('android','8.0',false,true);is('a refusal does not stop the page',bad.alive(),true);is('refused',bad.fs(),false);
console.log('errs',errs);process.exit(errs.length?1:0);
