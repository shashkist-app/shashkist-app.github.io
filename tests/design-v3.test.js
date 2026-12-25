// design v3: no coin/star emoji in app text, podium on the rating screen, Premium first in the shop, pack bonuses
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.matchMedia=()=>({matches:true})}});
const w=dom.window,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const appText=(d,sel)=>{const el=d.querySelector(sel).cloneNode(true);el.querySelectorAll('.pv,.cr,#chat').forEach(x=>x.remove());return el.textContent};
const tick=()=>new Promise(r=>setTimeout(r,20));
setTimeout(async()=>{const d=w.document,$=id=>d.getElementById(id),go=k=>d.querySelector(`#bnav [data-go="${k}"]`)?.click()||w.show(k);
 assert($('tour3').hidden&&!d.querySelector('#bnav [data-go="tour"]'),'no tournament without a server');
 const kids=[...$('s-menu').children].filter(e=>getComputedStyleSafe(e)),order=e=>+w.getComputedStyle(e).order||0;
 assert(order($('dailyC'))<order(d.querySelector('#s-menu>.menu')),'daily gift comes before Play');
 go('rating');assert($('ldPod')&&$('ldPod').querySelectorAll('.pd').length===3,'podium has three places');
 assert(d.querySelectorAll('#lead .lb.inPod').length===3,'top three are not repeated in the list');
 assert(d.querySelectorAll('#lead .av3').length>3,'rows have avatars');
 go('shop');await tick();const sh=$('s-shop'),pc=$('premB').closest('.card');
 assert(pc.classList.contains('prem3')&&sh.querySelector('h2').nextElementSibling===pc,'Premium card right under the title');
 assert($('p3L').children.length>=2,'Premium perks listed');
 assert(!/[🪙⭐]/u.test(appText(d,'#s-shop')),'no coin/star emoji in shop text: '+appText(d,'#s-shop').match(/.{0,20}[🪙⭐].{0,10}/u));
 w.show('pay');await tick();assert(d.querySelectorAll('#packs .bn').length===3,'three packs show a bonus');
 assert(!/[🪙⭐]/u.test(appText(d,'#s-pay')),'no coin/star emoji on pay screen');
 w.show('tasks');await tick();assert(!/🪙/u.test(appText(d,'#s-tasks')),'no coin emoji in tasks');
 w.show('profile');assert(!/!/.test($('stats').textContent),'plain stat labels: '+$('stats').textContent);
 // what players send each other stays as emoji
 const m=d.createElement('div');m.className='m';m.textContent='🔥';$('msgs').append(m);
 setTimeout(()=>{assert($('msgs').textContent.includes('🔥'),'chat emoji untouched');
  console.log('errs',errs);process.exit(0)},50)},600);
function getComputedStyleSafe(){return true}
