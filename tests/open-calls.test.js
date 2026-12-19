const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document;
setTimeout(()=>{try{
 w.__shkTest.net({type:'mm.call',from:{id:9,name:'Ali',flag:'🇺🇿',rating:1210},ttlSeconds:25});
 console.log('dialog',d.getElementById('dlg').classList.contains('on'),d.getElementById('dT').textContent,'|',d.getElementById('dB').textContent,'|',d.getElementById('dBtns').textContent);
 w.__shkTest.net({type:'mm.call.gone'});
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
