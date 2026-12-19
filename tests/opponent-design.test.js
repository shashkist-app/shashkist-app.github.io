const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{}}});
const w=dom.window,errs=[];w.addEventListener('error',e=>errs.push(e.message));
setTimeout(()=>{const d=w.document;d.querySelector('[data-go="shop"]').click();console.log('toggle',d.getElementById('showOpp').checked,d.querySelector('[data-t="soT"]').textContent);
 d.querySelector('[data-go="search"]').click();
 setTimeout(()=>{d.getElementById('acc').click();const st=d.documentElement.style;console.log('name',d.getElementById('gOnm').textContent,'| bA',st.getPropertyValue('--bA'),'wA',st.getPropertyValue('--wA'),'errs',errs);process.exit(0)},5000)},500);
