// search screen v2: cancel button sits at the bottom, stat tiles and mode chip are filled, timer reads m:ss
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.matchMedia=()=>({matches:true})}});
const w=dom.window,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
setTimeout(()=>{const d=w.document,$=id=>d.getElementById(id);
 d.querySelector('#s-menu [data-go="search"]').click();
 assert($('s-search').classList.contains('on'),'search screen opens');
 const sec=$('s-search'),last=sec.lastElementChild;
 assert(last.classList.contains('sBot')&&last.contains($('cancelS')),'cancel button is the last block of the screen');
 assert(!d.querySelector('#s-search .top'),'no top bar with a back button');
 assert(/^\d+:\d\d$/.test($('secs').textContent),'timer is m:ss, got '+$('secs').textContent);
 assert($('sRt').textContent===String(w.__shkTest.rating()),'own rating tile');
 assert(/·/.test($('sModeT').textContent),'mode chip filled: '+$('sModeT').textContent);
 assert($('sTip').textContent.length>5,'tip filled');
 assert(!$('sOnl').hidden,'offline demo shows the online count');
 // online mode sends "—": that tile hides
 $('onl').textContent='—';w.__shkTest.searchV2();assert($('sOnl').hidden,'dash hides the online tile');
 console.log('mode',$('sModeT').textContent,'| tip',$('sTip').textContent,'| secs',$('secs').textContent);
 $('cancelS').click();
 assert($('s-menu').classList.contains('on'),'cancel returns to the menu');
 console.log('errs',errs);process.exit(0)},500);
