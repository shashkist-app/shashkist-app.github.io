// photos in lists: over the letter when the server sends one, the letter when there is none, it fails or the address is foreign
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,q=s=>d.querySelector(s);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const U=n=>'https://t.me/i/userpic/320/'+n+'.jpg';
setTimeout(()=>{try{
 const T=w.__shkTest;
 const top=[['Ali',U('ali')],['Vali',null],['𝓐𝓼𝓪𝓵𝓸𝔂',null],['🔥Bek',U('bek')],['Evil','https://evil.example/x.jpg'],['👑',null]].map(([name,photo],i)=>({id:10+i,name,tag:1000+i,country:'UZ',rating:1500-i,photo}));
 T.founder.top(top);
 const row=i=>q(`#lead [data-pid="${10+i}"] .av3`);
 assert(q('#ldPod [data-pid="10"] .av3 img')?.src===U('ali'),'photo on the podium');
 assert(row(3).querySelector('img')?.src===U('bek')&&row(3).querySelector('img').loading==='lazy','photo in the list, loaded lazily');
 assert(row(1).textContent==='V'&&!row(1).querySelector('img'),'no photo: the letter');
 assert(!row(4).querySelector('img'),'only Telegram addresses');
 assert(row(2).textContent==='A'&&row(3).textContent==='B'&&row(5).textContent==='👑','letters: fancy, after an emoji, emoji only: '+[2,3,5].map(i=>row(i).textContent));

 const im=row(3).querySelector('img');im.onload();assert(row(3).classList.contains('hasPh'),'the letter hides under a loaded photo');
 im.onerror();assert(row(3).textContent==='B'&&!row(3).querySelector('img')&&!row(3).classList.contains('hasPh'),'a failed photo gives the letter back');
 T.founder.top(top);assert(!row(3).querySelector('img'),'a failed photo is not asked for again');

 T.net({type:'players.online',total:2,players:[{id:5,name:'Ali#12',flag:'',rating:1210,photo:U('ali')},{id:6,name:'Vali#3',flag:'',rating:1300,photo:null}]});
 assert(q('#plList .av[data-pid="5"] img')&&!q('#plList .av[data-pid="6"] img'),'players online');

 T.founder.watch([{id:'g',white:'Vali#2',whiteRating:1200,black:'Ali#1',blackRating:1200,moveNo:3,whitePhoto:null,blackPhoto:U('ali')}]);
 const a=d.querySelectorAll('#wList .av3');assert(a.length===2&&!a[0].querySelector('img')&&a[1].querySelector('img'),'live games: on the right side');
 T.founder.watch([{id:'g',white:'Vali#2',whiteRating:1200,black:'Ali#1',blackRating:1200,moveNo:3}]);
 assert(d.querySelectorAll('#wList .av3').length===2&&!q('#wList img'),'a server without photos still works');

 // the number after a name stays out of the lists and the game; the player card keeps it
 T.founder.top(top);assert(!/#\d/.test(q('#lead').textContent+q('#ldPod').textContent),'no numbers in the rating');
 assert(!/#\d/.test(q('#plList').textContent+q('#wList').textContent),'nor in players online and live games');
 T.net({type:'challenge.incoming',id:7,from:{name:'Bek#1234',flag:'',rating:1250},ttlSeconds:30});assert(q('#dT').textContent.trim()==='Bek','nor on a challenge');
 const board=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?-1:r>4?1:0):0)),P=(id,name)=>({id,name,flag:'',rating:1200,bot:false,pieces:'piece:0',crown:'crown:0',frame:'frame:0'});
 T.net({type:'game.state',gameId:'g1',you:'WHITE',turn:'WHITE',moveNo:0,board,lastMove:null,legal:[],white:P(1,'Men#1001'),black:P(5,'Doston#1002'),result:'ONGOING'});
 assert(q('#gOnm').textContent.includes('Doston')&&!/#\d/.test(q('#gOnm').textContent+q('#gMnm').textContent),'nor during a game');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
