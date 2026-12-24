// Phones: the end-of-game dialog opens in an old WebView without canvas roundRect, web fonts do not block the first
// paint, and a failed sign-in is tried again instead of leaving the player in the offline demo.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const noop=new Proxy(function(){},{get:(t,k)=>k==='initData'?'query_id=test':k==='initDataUnsafe'?{}:k==='platform'?'android':k==='version'?'7.0':k==='themeParams'?{}:noop,apply:()=>undefined});
const profile={id:1,name:'Me',tag:1,rating:1200,coins:100,wins:0,losses:0,draws:0,games:3,streak:0,maxStreak:0,xp:0,premium:false,loginStreak:0,invited:0,referral:null,country:'UZ',showOppStyle:true,
 dailyClaimed:true,tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]},owned:['board:0','piece:0','crown:0','stickers:0','effect:0'],equipped:{},lang:'uz'};
// auth(n) answers the n-th sign-in: 'net' = request lost, a number = HTTP error, 'ok' = signed in
function open(auth){const s={auths:0,sockets:[]};
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};
  w.matchMedia=()=>({matches:true,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message));w.console.warn=()=>{};
  // an old WebView: a canvas context without roundRect
  w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:(t,k)=>k==='roundRect'?undefined:k==='measureText'?()=>({width:10}):k in t?t[k]:()=>({addColorStop(){}}),set:(t,k,v)=>{t[k]=v;return true}});
  w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';
  w.Telegram={WebApp:noop};
  w.fetch=async url=>{if(!String(url).endsWith('/auth'))return{ok:true,json:async()=>String(url).endsWith('/me')?profile:[]};
   const a=auth(++s.auths);if(a==='net')throw new TypeError('Failed to fetch');
   return a==='ok'?{ok:true,json:async()=>({token:'t',profile})}:{ok:false,status:a,json:async()=>({error:'E'+a})}};
  w.WebSocket=class{constructor(){this.readyState=1;s.sockets.push(this)}send(){}close(){}recv(m){this.onmessage({data:JSON.stringify(m)})}}}});
 s.w=dom.window;s.$=i=>dom.window.document.getElementById(i);s.online=()=>dom.window.document.body.classList.contains('online');return s}
const board=[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0));
const pl=(id,name)=>({id,name,flag:'',rating:1200,bot:false,botLevel:null,persona:false,pieces:'piece:0',crown:'crown:0'});
(async()=>{try{
 const link=/<link [^>]*fonts\.googleapis[^>]*>/.exec(html);
 if(!link||!/media="print"/.test(link[0])||!/onload="this\.media='all'"/.test(link[0]))errs.push('web fonts block the first paint: '+link);

 const end=open(()=>'ok'),once=open(n=>n===1?'net':'ok'),long=open(n=>n<=3?'net':'ok'),game=open(n=>n<=3?502:'ok'),refused=open(()=>401);
 await sleep(1200);
 end.sockets[0].recv({type:'game.state',gameId:'g1',you:'WHITE',board,turn:'WHITE',moveNo:4,deadline:Date.now()+60000,serverNow:Date.now(),lastMove:null,legal:[],white:pl(1,'Me'),black:pl(2,'Ali'),result:'ONGOING',reason:null,friendly:false,stakes:null,watchers:0,blitz:false});
 end.sockets[0].recv({type:'game.end',gameId:'g1',result:'WHITE_WINS',reason:'RESIGN',summary:{outcome:'WIN',ratingDelta:12,coins:20,xp:30}});
 await sleep(700);
 if(!end.$('dlg').classList.contains('on')||!end.$('dlg').querySelector('.endT'))errs.push('no end-of-game dialog in an old WebView');

 if(!once.online()||once.auths!==2)errs.push('one lost sign-in should be tried again at once: auths='+once.auths);

 await sleep(2300); // three failed tries: offline mode
 if(long.online()||long.auths!==3)errs.push('expected offline after 3 tries, auths='+long.auths);
 long.w.dispatchEvent(new long.w.Event('online'));await sleep(50);
 if(!long.online()||long.sockets.length!==1)errs.push('did not go online when the network came back');

 game.$('dlg').classList.remove('on');game.w.show('search'); // busy: must not be interrupted
 game.w.dispatchEvent(new game.w.Event('online'));await sleep(50);
 if(game.online()||game.auths!==3)errs.push('went online in the middle of a search: auths='+game.auths);

 refused.w.dispatchEvent(new refused.w.Event('online'));await sleep(50);
 if(refused.auths!==1)errs.push('a refused sign-in must not be repeated: '+refused.auths);
 console.log('auths',once.auths,long.auths,game.auths,refused.auths);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(errs.length?1:0)})();
