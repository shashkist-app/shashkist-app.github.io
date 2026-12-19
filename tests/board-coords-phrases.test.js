const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document;
setTimeout(()=>{try{
 d.querySelector('[data-go="bot"]')?.click(); // offline bot game via dialog
 const b=[...d.querySelectorAll('#dlg button')];b[0]&&b[0].click();
 setTimeout(()=>{try{
  console.log('coords:',[...d.querySelectorAll('#board .co')].map(e=>e.textContent).join(''));
  console.log('phrases:',d.getElementById('phrCat').textContent.slice(0,60),'|',d.getElementById('phr').textContent.slice(0,60));
  d.querySelector('#phr [data-ph]').click();
  console.log('msg:',d.getElementById('msgs').textContent.slice(0,40));
 }catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},800)
}catch(e){errs.push(e.stack);console.log(errs);process.exit(0)}},1500);
