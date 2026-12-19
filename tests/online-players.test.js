const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document;
setTimeout(()=>{try{
 d.getElementById('playersBtn').click();
 console.log('screen:',d.getElementById('s-players').classList.contains('on'),d.getElementById('plTitle').textContent);
 w.__shkTest.net({type:'players.online',total:3,players:[{id:5,name:'Ali#12',flag:'🇺🇿',rating:1210,playing:false},{id:6,name:'Vali#3',flag:'',rating:1300,playing:true}]});
 console.log('list:',d.getElementById('plList').textContent.replace(/\s+/g,' ').slice(0,120));
 w.__shkTest.net({type:'challenge.incoming',id:7,from:{name:'Bek#1',flag:'🇺🇿',rating:1250},ttlSeconds:30});
 console.log('dialog:',d.getElementById('dlg').classList.contains('on'),d.getElementById('dB').textContent.slice(0,80));
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
