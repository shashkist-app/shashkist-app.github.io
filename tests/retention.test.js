// bringing players back: Share / To Story under the server's win picture, and the bot reminders switch
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const base={name:'Ali',tag:7,rating:1250,coins:2000,wins:0,losses:0,draws:0,games:0,streak:0,maxStreak:0,xp:0,loginStreak:0,invited:0,id:1,league:'SILVER',
 equipped:{},owned:[],tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}};
const tick=()=>new Promise(r=>setTimeout(r,20));
setTimeout(async()=>{try{
 const R=w.__shkTest.retention,M=w.__shkTest.money;
 // Telegram 8.0 with shareMessage and shareToStory; the server answers /share/prepare
 const calls=[];let shared=null,story=null;
 w.Telegram={WebApp:{isVersionAtLeast:v=>parseFloat(v)<=8,shareMessage:(id,cb)=>{shared=id;cb&&cb(true)},shareToStory:(u,o)=>{story=[u,o]},openTelegramLink:u=>calls.push(u)}};
 w.fetch=(url,o)=>{calls.push(url);return Promise.resolve({ok:true,json:()=>Promise.resolve({id:'prep1',story:'https://api.test/s.jpg',text:'I won',link:'https://t.me/ShashkistGameBot?start=ref_1'})})};

 // a won game: picture from the server, Share + To Story, the old link button gone, one gold button
 w.dialog('','','<img id="card" src="data:,"><p>+30 XP</p>',[[M.t('menu'),()=>{}],[M.t('share'),()=>{}],[M.t('again'),()=>{},1]]);
 Object.assign(R.shr,{card:'https://api.test/c.jpg',gid:'g1',prep:null,busy:false});
 R.row('https://api.test/c.jpg');
 assert($('card').src==='https://api.test/c.jpg','the server picture replaces the canvas card');
 assert($('shrM')&&$('shrS'),'Share and To Story buttons');
 assert(![...$('dBtns').children].some(b=>b.textContent===M.t('share')),'the old link-only Share button is gone');
 assert(![...$('dBtns').children].some(b=>b.classList.contains('pri')),'only Share is gold');
 $('shrM').click();await tick();await tick();
 assert(calls.some(u=>/\/api\/share\/prepare$/.test(u)),'asks the server to prepare the message');
 assert(shared==='prep1','opens Telegram share with the prepared message');
 $('shrS').click();await tick();await tick();
 assert($('stySh')?.classList.contains('on'),'To Story opens the sheet (story-share.test.js)');
 assert(calls.filter(u=>/share\/prepare/.test(u)).length===1,'prepared once per game');

 // Telegram refused (no id): fall back to sharing the link as text
 R.shr.prep=Promise.resolve({id:null,text:'I won',link:'https://t.me/x?start=ref_1'});shared=null;
 R.msg();await tick();
 assert(shared===null&&calls.some(u=>String(u).startsWith('https://t.me/share/url?url=')),'falls back to the link');

 // an old Telegram without Stories: the sheet still offers Instagram or the picture
 w.Telegram.WebApp.isVersionAtLeast=v=>parseFloat(v)<=7;
 w.dialog('','','<img id="card" src="data:,">',[[M.t('again'),()=>{},1]]);R.row('https://api.test/c.jpg');
 $('shrS').click();
 assert($('stySh').classList.contains('on')&&!$('styTg')&&$('stySv'),'no Telegram Story before 7.8, the picture can be saved');

 // reminders switch follows the profile and is labelled
 w.__shkTest.frames.profile(Object.assign({},base,{reminders:false}));
 w.show('profile');await tick();
 assert($('remOn')&&$('remOn').checked===false,'switch shows reminders are off');
 assert($('remT').textContent.length>3,'switch has a title');
 console.log('errs',errs);process.exit(0);
}catch(e){errs.push(e.stack);console.log('errs',errs);process.exit(0)}},1500);
