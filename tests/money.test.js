// money, part 1: x2 offer after a won online game, the ad between games, the monthly Premium card
const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
const assert=(c,m)=>{if(!c)errs.push('FAIL: '+m)};
const base={name:'Ali',tag:7,rating:1250,coins:2000,wins:0,losses:0,draws:0,games:0,streak:0,maxStreak:0,xp:0,loginStreak:0,invited:0,id:1,league:'SILVER',
 equipped:{},owned:[],tasks:{progress:[0,0,0,0],claimed:[false,false,false,false]}};
setTimeout(()=>{try{
 const M=w.__shkTest.money,F=w.__shkTest.frames;
 // Premium card: price per month, four perks, subscribe button
 F.profile(Object.assign({},base,{premium:false,adsLeft:7}));
 w.show('pay');
 const pk=d.querySelector('#s-pay [data-pk="prem"]');
 assert(!pk.hidden&&/150/.test(pk.textContent),'subscribe button with the price: '+pk.textContent);
 assert(d.querySelectorAll('#s-pay .p3L li').length===4,'four Premium perks');
 assert(/oyiga|month|месяц/.test(d.querySelector('#s-pay .p3P').textContent),'price is per month');
 // subscribed: no second subscription, next payment date and a cancel button
 F.profile(Object.assign({},base,{premium:true,adsLeft:7,premiumSub:{until:'2027-01-20T10:00:00Z',renews:true}}));
 assert(pk.hidden,'no subscribe button while subscribed');
 assert(/20\.01\.2027/.test(d.querySelector('#s-pay .p3S').textContent),'next payment date shown');
 assert($('p3X')&&$('p3X').dataset.cancel==='1','cancel button');
 // x2 offer after a won online game
 w.Adsgram={init:()=>({show:()=>Promise.resolve({done:true})})};
 // no Reward block configured: no x2 offer at all
 w.dialog('','','<p>x</p>',[[M.t('again'),()=>{},1]]);
 M.end('w','00000000-0000-0000-0000-000000000009',{outcome:'WIN',coins:20});
 assert(!$('x2'),'no x2 offer without a Reward block id');
 M.ads.reward='test-reward';
 let again=0;w.dialog('','','<p>+30 XP</p>',[[M.t('menu'),()=>{}],[M.t('again'),()=>{again++},1]]);
 M.end('w','00000000-0000-0000-0000-000000000001',{outcome:'WIN',coins:20});
 assert($('x2')&&/20/.test($('x2b').textContent),'x2 offer shows the coins to win');
 assert(/7/.test($('x2').textContent),'videos left today shown');
 [...$('dBtns').children].find(b=>b.textContent===M.t('again')).click();
 assert(again===1,'play again still works (Premium player: no ad between games)');
 // no offer for a loss or with no videos left
 $('x2').remove();w.dialog('','','<p>x</p>',[[M.t('again'),()=>{},1]]);
 M.end('l','g2',{outcome:'LOSS',coins:0});assert(!$('x2'),'no x2 after a loss');
 M.setAdsLeft(0);M.end('w','g3',{outcome:'WIN',coins:20});assert(!$('x2'),'no x2 with no videos left today');
 // a setup error from AdsGram: no raw error, ads switch off for this session
 w.Adsgram={init:()=>({show:()=>Promise.reject({error:true,description:'Platform App url for blockId = 1 not equal to https://shashkist.games'})})};
 M.adsShow('test-reward').then(ok=>{
  assert(ok===false,'a failed ad resolves false');
  assert(M.adsState.off===true,'a setup error switches ads off');
  M.setAdsLeft(5);w.dialog('','','<p>x</p>',[[M.t('again'),()=>{},1]]);
  M.end('w','00000000-0000-0000-0000-000000000010',{outcome:'WIN',coins:20});
  assert(!$('x2'),'no x2 offer once ads are off');
  console.log('errs',errs);process.exit(0)});
}catch(e){errs.push(e.stack);console.log('errs',errs);process.exit(0)}},1500);
