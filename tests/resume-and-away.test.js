const {JSDOM}=require('jsdom');const fs=require('fs');const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
function run(store,cb){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.scrollTo=()=>{};w.matchMedia=()=>({matches:true});w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:10}):()=>({addColorStop(){}})});w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';for(const k in store)w.localStorage.setItem(k,store[k])}});
 const w=dom.window,errs=[];w.addEventListener('error',e=>errs.push(e.message));setTimeout(()=>cb(w,errs),900)}
run({},(w,errs)=>{const d=w.document;d.querySelector('[data-go="bot"]').click();d.querySelector('#dBtns button').click();
 const st=JSON.parse(w.localStorage.getItem('shashka2'));console.log('active saved',!!st.active);
 st.active.ts=Date.now()-10000;run({shashka2:JSON.stringify(st)},(w2,e2)=>{const d2=w2.document;console.log('resume dlg',d2.getElementById('dT').textContent,d2.getElementById('resC')?.textContent);
  [...d2.querySelectorAll('#dBtns button')][0].click();console.log('in game',d2.getElementById('s-game').classList.contains('on'),'errs',e2);
  st.active.ts=Date.now()-60000;run({shashka2:JSON.stringify(st)},(w3,e3)=>{console.log('away result',w3.document.getElementById('dB').textContent.slice(0,60),'errs',e3);process.exit(0)})})});
