// A running online game that disappears on the server (restart) closes with an explanation instead of freezing.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i);
const board=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const pl=(name,bot)=>({id:bot?null:7,name,flag:'',rating:1200,bot,botLevel:bot?'EASY':null,persona:false,pieces:'piece:0',crown:'crown:0'});
setTimeout(()=>{try{
 w.__shkTest.net({type:'game.state',gameId:'g1',you:'WHITE',board,turn:'WHITE',moveNo:0,deadline:Date.now()+60000,serverNow:Date.now(),
  lastMove:null,legal:[[[5,0],[4,1]]],white:pl('Me',false),black:pl('Computer',true),result:'ONGOING',reason:null,friendly:false,stakes:null,watchers:0,blitz:false});
 const inGame=$('s-game').classList.contains('on');
 w.__shkTest.net({type:'server.restart'});
 const title=$('dT').textContent;
 if(!inGame)errs.push('game screen should open on the first state');
 if(!$('dlg').classList.contains('on')||!/uzildi|прервана|interrupted/i.test(title))errs.push('expected the interrupted dialog, got: '+title);
 console.log('in game:',inGame,'| dialog:',title);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
