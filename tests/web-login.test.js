// On the website (no Telegram initData) the Telegram Login Widget box appears; signing in saves the payload.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://shashkist.games/?start=ad_web',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document;
setTimeout(()=>{try{
 const box=d.getElementById('webLogin');
 if(!box)errs.push('login box missing');
 const sc=box&&box.querySelector('script');
 if(!sc||sc.getAttribute('data-telegram-login')!=='ShashkistGameBot')errs.push('widget script missing');
 w.location.reload=()=>{};
 w.onTelegramAuth({id:42,first_name:'Ali',auth_date:Math.floor(Date.now()/1000),hash:'ab'});
 const saved=JSON.parse(w.localStorage.getItem('shk_web'));
 if(saved.id!==42||saved.start!=='ad_web')errs.push('payload not saved: '+JSON.stringify(saved));
 console.log('box:',!!box,'| saved:',saved&&saved.start);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
