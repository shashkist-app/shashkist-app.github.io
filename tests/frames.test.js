// profile frames: one SVG per frame, avatars get a data-frame, the Frames screen shows prices and the right button
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
setTimeout(()=>{try{
 const F=w.__shkTest.frames;
 for(const i of [0,1,2,3,4,5,6,7,8,9,11]){const s=F.svg(i);assert(/^<svg [^>]*viewBox="0 0 120 120"/.test(s)&&s.endsWith('</svg>'),'frame '+i+' is one svg');assert(!/NaN|undefined/.test(s),'frame '+i+' has no NaN')}
 assert(($('frameCss').textContent.match(/::after/g)||[]).length===11,'a CSS rule per frame');
 F.profile({name:'Ali',tag:7,rating:1250,coins:2000,wins:0,losses:0,draws:0,games:0,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,
  id:1,league:'SILVER',equipped:{frame:'frame:3'},owned:['frame:0','frame:3'],tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}});
 assert($('av').dataset.frame==='frame:3','home avatar wears the equipped frame');
 $('frGo').click(); // the profile button opens the screen
 assert($('s-frames').classList.contains('on'),'frames screen opens');
 assert(d.querySelectorAll('#frGrid .frIt').length===10,'ten frames listed');
 assert($('frCta').disabled,'equipped frame: button disabled');
 d.querySelector('[data-frc="frame:7"]').click();
 assert(/250/.test($('frCta').textContent),'Stars frame shows its price: '+$('frCta').textContent);
 d.querySelector('[data-frc="frame:8"]').click();
 assert($('frCta').disabled,'league frame cannot be bought');
 d.querySelector('[data-frc="frame:9"]').click();
 assert(/Premium/.test($('frCta').textContent)&&!$('frCta').disabled,'Premium frame leads to Premium: '+$('frCta').textContent);
 d.querySelector('[data-frc="frame:0"]').click();
 assert(!$('frCta').disabled,'owned frame can be chosen');
 d.querySelector('[data-frt="1"]').click();
 assert(d.querySelectorAll('#frGrid .frIt').length===2,'"mine" tab shows owned frames');
 // frame:0 leaves the avatar as it was
 F.profile({name:'Ali',tag:7,rating:1250,coins:2000,id:1,equipped:{},owned:[],tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}});
 assert(!$('av').dataset.frame,'no frame attribute for the classic frame');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
