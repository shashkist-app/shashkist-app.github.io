const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window;
setTimeout(()=>{
 try{
  w.document.body.classList.add('online');
  console.log('onNet global:',typeof w.onNet,'show:',typeof w.show);
  w.document.getElementById('watchBtn').click();
  console.log('screen on:',w.document.getElementById('s-watch').classList.contains('on'),'title:',w.document.getElementById('wTitle').textContent);
  w.__shkTest.net({type:'watch.list',games:[{id:'g1',white:'Ali#1',whiteRating:1210,black:'Vali#2',blackRating:1190,botLevel:null,moveNo:5,watchers:2}]});
  console.log('list:',w.document.getElementById('wList').textContent.trim().slice(0,80));
  const seats=[...w.document.querySelectorAll('#wList .wl .gp')].map(e=>e.querySelector('.nm').textContent+' '+e.querySelector('.mut').textContent+(e.querySelector('.dot.b')?' black':' white'));
  if(seats.join('|')!=='Ali#1 1210 white|Vali#2 1190 black')errs.push('each player must have an own line: '+seats.join('|'));
  w.document.querySelector('[data-w]').click();
  const B=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
  w.__shkTest.net({type:'game.state',gameId:'g1',you:null,board:B,turn:'BLACK',moveNo:5,lastMove:[[5,0],[4,1]],white:{name:'Ali#1',rating:1210},black:{name:'Vali#2',rating:1190}});
  console.log('game shown:',!w.document.getElementById('wGame').hidden,'pieces:',w.document.querySelectorAll('#wBoard .p').length,'turn:',w.document.getElementById('wTurn').textContent);
  w.__shkTest.net({type:'watch.end',gameId:'g1',result:'WHITE_WINS',reason:'RESIGN'});
 }catch(e){errs.push(e.stack)}
 console.log('btn:',w.document.getElementById('watchBtnT').textContent,'errs',errs);process.exit(0)},1500);
