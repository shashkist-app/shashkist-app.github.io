const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document;
setTimeout(()=>{try{d.querySelector('[data-go="bot"]').click();d.querySelector('#dlg button').click();
 setTimeout(()=>{try{d.getElementById('emoB').click();console.log('bar open:',!d.getElementById('emoBar').hidden);
  d.querySelector('[data-emo]').click();console.log('pop:',d.querySelectorAll('.emoPop').length,d.querySelector('.emoPop')?.textContent);
 }catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},800)}catch(e){console.log(e.stack);process.exit(0)}},1500);
