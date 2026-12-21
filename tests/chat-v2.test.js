// Game chat v2: 48 phrases in 6 groups (3 languages), sticker sheet with packs, free text painted safely.
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const check=(ok,what)=>{if(!ok)errs.push('FAILED: '+what)};
setTimeout(()=>{try{
 const C=w.__shkChat,PHR=C.phr(),cats=C.cats();
 const codes=cats.flat();
 check(cats.length===6&&codes.length===48&&new Set(codes).size===48,'48 different phrases in 6 groups');
 for(const lang of ['uz','ru','en']){check(PHR[lang].c.length===6,lang+' group names');for(const k of codes)check(typeof PHR[lang][k]==='string'&&PHR[lang][k].length>1,lang+' phrase '+k)}
 check(C.stkp().length===9,'9 sticker packs');
 d.querySelector('[data-go="bot"]')?.click(); // offline game against the computer
 const b=[...d.querySelectorAll('#dlg button')];b[0]&&b[0].click();
 setTimeout(()=>{try{
  check(C.mode()==='bot','no text field against the computer');
  check($('chatBar').classList.contains('bot'),'chat bar hides the text field for the computer');
  // phrases sheet: 6 tabs, 8 phrases each
  $('phrB').click();check(!$('phrBox').hidden,'phrases sheet opens');
  const tabs=[...d.querySelectorAll('#phrCat [data-pc]')];check(tabs.length===6,'6 phrase tabs');
  let n=0;tabs.forEach((t,i)=>{d.querySelectorAll('#phrCat [data-pc]')[i].click();n+=d.querySelectorAll('#phr [data-ph]').length});
  check(n===48,'48 phrases in the sheet, got '+n);
  // switch to stickers with the segmented control
  d.querySelector('#phrBox [data-seg="stk"]').click();
  check($('phrBox').hidden&&!$('emoBar').hidden,'segmented switch opens the stickers sheet');
  check(d.querySelectorAll('#stkTabs [data-sp2]').length===9,'a tab per pack');
  check(d.querySelectorAll('#emoRow [data-emo]').length===6,'6 free emotes');
  d.querySelectorAll('#stkTabs [data-sp2]')[7].click();
  check(!$('stkPromo').hidden&&d.querySelectorAll('#stk [data-s]').length===0,'a pack you do not own shows the buy card');
  d.querySelectorAll('#stkTabs [data-sp2]')[0].click();
  check($('stkPromo').hidden&&d.querySelectorAll('#stk [data-s]').length===9,'the free pack shows its stickers');
  d.querySelector('#stk [data-s]').click();
  check(d.querySelector('.bw .stkPop'),'a sticker jumps onto the board');
  // a phrase goes into the chat
  $('phrB').click();d.querySelector('#phr [data-ph]').click();
  check($('msgs').textContent.length>0,'phrase shown in chat');
  // text from the server is painted as text, never as HTML
  C.net({type:'chat.text',text:'<img src=x onerror="window.__x=1"> salom ***'});
  check(!d.querySelector('#msgs img')&&$('msgs').textContent.includes('<img src=x'),'chat text is not HTML');
  const before=$('msgs').children.length;
  C.set('textChat',false);C.net({type:'chat.text',text:'hidden'});
  check($('msgs').children.length===before,'text chat off hides incoming lines');
  C.net({type:'chat.text',me:true,text:'my own line'});
  check($('msgs').textContent.includes('my own line'),'own echoed line shown');
  C.set('textChat',true);
  C.net({type:'error',code:'CHAT_LINK'});
  check($('toast').textContent.length>5,'chat error explained');
  console.log('chat ok:',$('msgs').children.length,'lines');
 }catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},900)
}catch(e){errs.push(e.stack);console.log('errs',errs);process.exit(0)}},1500);
