// "To Story": Telegram link only for Premium, Instagram gets the file and a copied link, a computer saves the picture
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const tick=()=>new Promise(r=>setTimeout(r,30));
setTimeout(async()=>{try{
 const R=w.__shkTest.retention;
 let story=null,shared=null,copied=null,saved=null,pics=0,picOk=true;
 const app=w.Telegram={WebApp:{platform:'ios',initDataUnsafe:{user:{is_premium:false}},isVersionAtLeast:v=>parseFloat(v)<=8,shareToStory:(u,o)=>{story=[u,o]},downloadFile:o=>{saved=o}}};
 const L='https://t.me/ShashkistGameBot?start=ref_1';
 let answer={id:'p',story:'https://api.test/s.jpg?s=x',text:'I won',link:L,linkTg:L+'_tg',linkIg:L+'_ig'};
 w.fetch=u=>{if(/share\/prepare/.test(u))return Promise.resolve({ok:true,json:()=>Promise.resolve(answer)});
  if(/s\.jpg/.test(u)){pics++;return picOk?Promise.resolve({ok:true,blob:()=>Promise.resolve(new w.Blob(['x'],{type:'image/jpeg'}))}):Promise.reject(new TypeError('CORS'))}
  return Promise.resolve({ok:true,json:()=>Promise.resolve({})})};
 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async s=>{copied=s}}});
 w.navigator.share=async o=>{shared=o};w.navigator.canShare=()=>true;
 const open=async gid=>{Object.assign(R.shr,{card:'c',gid,prep:null,busy:false});story=shared=copied=saved=null;R.story();await tick()};

 // Telegram without Premium: no link is sent, the caption names the bot
 await open('g1');
 assert($('styTg')&&$('styIg')&&!$('stySv'),'a phone offers Telegram and Instagram');
 assert($('styImg').src===answer.story,'the picture is shown');
 $('styTg').click();await tick();
 assert(story&&story[0]===answer.story&&!story[1].widget_link&&/@ShashkistGameBot/.test(story[1].text),'no link without Premium');
 assert(!$('stySh').classList.contains('on'),'the sheet closes');
 // with Premium: the tagged link
 app.WebApp.initDataUnsafe.user.is_premium=true;await open('g1');$('styTg').click();await tick();
 assert(story&&story[1].widget_link.url===L+'_tg'&&story[1].widget_link.name,'Premium gets the link');

 // Instagram: link copied, steps shown, the picture file goes to the phone's share list
 await open('g2');$('styIg').click();await tick();
 assert(copied===L+'_ig','the Instagram link is copied');
 assert(d.querySelectorAll('.styS').length===3&&$('styCp').classList.contains('ok'),'three steps, link marked as copied');
 $('styGo').click();await tick();
 assert(shared&&shared.files.length===1&&shared.files[0].type==='image/jpeg'&&!shared.url&&!shared.text,'only the file is shared');
 // copying refused: the sheet does not claim it worked
 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw 0}}});
 await open('g3');$('styIg').click();await tick();
 assert(!$('styCp').classList.contains('ok'),'says "tap to copy" when copying failed');
 // an older server: no tagged links, the picture cannot be read: the plain link, and the picture is saved
 picOk=false;answer={id:'p',story:answer.story,text:'I won',link:L};
 await open('g4');$('styIg').click();await tick();
 assert($('styCp').textContent.includes('start=ref_1'),'the plain invite link');
 $('styGo').click();await tick();
 assert(!shared&&saved&&saved.url.endsWith('&dl=1'),'falls back to saving the picture');

 // a computer: Telegram and saving, no Instagram
 app.WebApp.platform='tdesktop';pics=0;await open('g5');
 assert(!$('styIg')&&$('stySv'),'a computer saves the picture');
 $('stySv').click();await tick();
 assert(saved&&saved.file_name==='shashkist.jpg'&&pics===0,'saved by Telegram');
 d.querySelector('[data-go="profile"]').click();assert(!$('stySh').classList.contains('on'),'leaving closes the sheet');
 console.log('errs',errs);process.exit(0);
}catch(e){errs.push(e.stack);console.log('errs',errs);process.exit(0)}},1500);
