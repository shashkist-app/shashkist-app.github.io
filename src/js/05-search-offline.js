// ---------- matchmaking
let sT=[],opp,sIv,accIv;
function mkOpp(bot){const n=NAMES[Math.random()*NAMES.length|0];return{name:n[0]+'#'+(1000+Math.random()*9000|0),flag:n[1],rating:bot?S.rating:S.rating+Math.round((Math.random()-.5)*160),bot,ps:bot?0:[0,0,1,2,3,4,5][Math.random()*7|0],cr:bot?0:[0,0,1,2,3,4,5][Math.random()*7|0]}}
const fmtS=s=>(s/60|0)+':'+String(s%60).padStart(2,'0');
function startSearch(){stopSearch();$('searching').hidden=false;$('found').hidden=true;$('rng').textContent='±100';
 $('onl').textContent=(12000+Math.random()*3000|0).toLocaleString();let s=0;$('secs').textContent=fmtS(0);sIv=setInterval(()=>{$('secs').textContent=fmtS(++s);if(s%2===0)sfx.ping()},1000);sfx.ping();
 sT=[setTimeout(()=>$('rng').textContent='±200',1800),setTimeout(found,2200+Math.random()*2200)]}
function stopSearch(){sT.forEach(clearTimeout);clearInterval(sIv);clearInterval(accIv)}
function found(){clearInterval(sIv);opp=mkOpp();$('searching').hidden=true;$('found').hidden=false;
 $('oav').textContent=initialOf(opp.name);$('onm').textContent=opp.name;$('ort').textContent=opp.rating;$('oflag').textContent=opp.flag+' '+league(opp.rating);
 $('ochance').textContent=t('chance')+': '+Math.round(100/(1+10**((opp.rating-S.rating)/400)))+'%';vib('n','success');sfx.found();
 let a=10;$('accT').textContent=a;accIv=setInterval(()=>{$('accT').textContent=--a;if(a<=0){clearInterval(accIv);startSearch()}},1000)}
$('cancelS').onclick=()=>{stopSearch();show('menu')};
$('decl').onclick=()=>startSearch();
$('acc').onclick=()=>{stopSearch();show('game');newGame()};
