const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.matchMedia=()=>({matches:true})}});
const w=dom.window,errs=[];w.addEventListener('error',e=>errs.push(e.message));
setTimeout(()=>{const d=w.document;console.log('nav',d.getElementById('bnav').textContent,'| what',d.getElementById('what').textContent);
 d.querySelector('#bnav [data-go="shop"]').click();console.log('on shop',d.querySelector('#bnav .on')?.textContent);
 d.querySelector('[data-go="bot"]').click();d.querySelector('#dBtns button').click();console.log('nav hidden in game',d.getElementById('bnav').hidden,'errs',errs);process.exit(0)},500);
