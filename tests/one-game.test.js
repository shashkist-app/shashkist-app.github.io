// While a game is running, "Play" and "Computer" go back to that game instead of starting a second one.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.AudioContext=undefined;w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:true})}});
const w=dom.window,d=w.document,$=i=>d.getElementById(i),errs=[];w.addEventListener('error',e=>errs.push(e.message));
setTimeout(()=>{try{
 d.querySelector('[data-go="bot"]').click();d.querySelector('#dBtns button').click(); // start a computer game
 if(!$('s-game').classList.contains('on'))errs.push('game should start');
 d.querySelector('#bnav [data-go="menu"], [data-go="menu"]').click();
 if(!$('s-menu').classList.contains('on'))errs.push('menu should open during a game');
 if(!w.__shkTest.oneGame.live())errs.push('game should still be live');
 d.querySelector('#s-menu [data-go="search"]').click();
 if(!$('s-game').classList.contains('on'))errs.push('Play must return to the running game');
 if($('s-search').classList.contains('on'))errs.push('search must not open');
 console.log('back in game:',$('s-game').classList.contains('on'),'| toast:',$('gt')?.textContent);
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},600);
