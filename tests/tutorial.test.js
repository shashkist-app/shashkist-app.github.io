// First Play shows the 4-step rules tutorial once, then continues to the search screen.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
setTimeout(async()=>{try{
 d.querySelector('.menu .pri').click();
 const titles=[];
 for(let i=0;i<4;i++){await sleep(60);titles.push($('dT').textContent);const b=[...$('dBtns').querySelectorAll('button')];b[b.length-1].click()}
 await sleep(60);
 if(titles.length!==4||!titles[0].startsWith('1/4')||!titles[3].startsWith('4/4'))errs.push('tutorial steps: '+titles.join(' | '));
 if(!$('s-search').classList.contains('on'))errs.push('search should open after the tutorial');
 $('s-search').classList.remove('on');
 d.querySelector('.menu .pri').click();await sleep(60);
 if($('dlg').classList.contains('on')&&$('dT').textContent.startsWith('1/4'))errs.push('tutorial must not repeat');
 console.log('steps:',titles.join(' | '));
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
