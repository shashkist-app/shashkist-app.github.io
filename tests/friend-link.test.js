const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window;
setTimeout(()=>{try{
 console.log('btn:',w.document.getElementById('friendBtnT').textContent);
 w.__shkTest.net({type:'friend.created',code:'abc234'});
 console.log('dialog:',w.document.getElementById('dlg').classList.contains('on'),w.document.getElementById('dB').textContent.slice(0,140));
 w.__shkTest.net({type:'friend.failed',code:'HOST_BUSY'});
 console.log('toast:',(w.document.getElementById('gt')||{}).textContent);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
