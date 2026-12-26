// the card on the home screen: offers between two free players, and "X is looking for a game"
const {JSDOM}=require('jsdom');const fs=require('fs');const assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').replace(/<script src=[^>]+><\/script>/g,'');
const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){w.__skipTutorial=true;w.AudioContext=undefined;w.scrollTo=()=>{};w.navigator.vibrate=()=>{};w.matchMedia=()=>({matches:false,addListener(){}});w.HTMLElement.prototype.animate=()=>({});w.addEventListener('error',e=>errs.push(e.message))}});
const w=dom.window,d=w.document,wait=ms=>new Promise(r=>setTimeout(r,ms));
setTimeout(async()=>{try{
 const T=w.__shkTest,sent=[],card=()=>d.querySelector('.ofr'),tap=a=>card().querySelector(`[data-of="${a}"]`).click();
 const take=()=>JSON.stringify(sent.splice(0).filter(x=>!['online.count','live.stop','tour.get'].includes(x.type))), // the live number and the tournament are not tested here
  from={id:9,name:'Ali#1234',flag:'',rating:1210,photo:null},menu=()=>d.querySelector('#bnav button').click();
 d.getElementById('dlg').classList.remove('on');T.offers.on(true);T.sendTo(sent);T.offers.of.after=50;
 // an older server does not know the message, so nothing is sent to it
 T.net({type:'hello',activeGame:false});T.offers.check();await wait(80);T.offers.check();assert.equal(take(),'[]');
 // the new one hears "I have the card", and "free" only after a while on the home screen
 T.net({type:'hello',activeGame:false,offers:true});assert.equal(take(),'[{"type":"offer.ready","on":false}]');
 T.offers.check();assert.equal(take(),'[]');await wait(80);T.offers.check();assert.equal(take(),'[{"type":"offer.ready","on":true}]');
 // an offer: a card, not a window
 T.net({type:'offer.new',id:5,from,ttlSeconds:15});
 assert.ok(card()&&!d.getElementById('dlg').classList.contains('on'));assert.ok(card().textContent.includes('Ali')&&!card().textContent.includes('#1234'));
 tap('play');assert.equal(take(),'[]','a tap in the first moment was meant for something else');
 await wait(420);tap('play');assert.equal(take(),'[{"type":"offer.answer","id":5,"accept":true}]');
 assert.ok(card().querySelector('.one'),'waiting for the other');
 T.net({type:'offer.closed',id:4});assert.ok(card().querySelector('.one'),'another offer ended, not this one');
 T.net({type:'offer.closed',id:5});assert.ok(card().querySelector('[data-of="find"]'));
 assert.equal(take(),'[{"type":"offer.ready","on":false}]','no new card on top of this one');
 tap('close');assert.ok(!card());
 // closed before an answer: the card just goes
 T.net({type:'offer.new',id:6,from,ttlSeconds:15});T.net({type:'offer.closed',id:6});assert.ok(!card());
 T.net({type:'offer.new',id:7,from,ttlSeconds:15});tap('later');assert.equal(take(),'[{"type":"offer.answer","id":7,"accept":false}]');assert.ok(!card());
 // a call from someone who is searching
 T.net({type:'mm.call',from,ttlSeconds:15});assert.ok(card());T.net({type:'mm.call.end',from:9});assert.ok(!card());
 T.net({type:'mm.call',from,ttlSeconds:15});await wait(420);tap('play');assert.equal(take(),'[{"type":"mm.call.accept","from":9}]');T.net({type:'mm.call.gone'});
 T.net({type:'mm.call',from,ttlSeconds:15});tap('later');assert.equal(take(),'[{"type":"mm.call.decline","from":9}]');
 // names are text, never markup
 T.net({type:'offer.new',id:8,from:{...from,name:'<img src=x>'},ttlSeconds:15});assert.ok(!card().querySelector('img'));
 // leaving the home screen takes the card along and tells the server
 T.offers.check();await wait(80);T.offers.check();take();
 d.querySelector('[data-go="rules"]').click();assert.ok(!card());assert.ok(take().includes('"on":false'));
 T.net({type:'offer.new',id:9,from,ttlSeconds:15});assert.ok(!card(),'not on other screens');
 // switched off in the profile
 T.founder.profile({name:'Me',tag:1,rating:1200,coins:0,wins:0,losses:0,draws:0,games:1,streak:0,xp:0,tasks:{progress:[0,0,0,0],claimed:[0,0,0,0]},owned:[],equipped:{},gameOffers:false});
 assert.equal(d.getElementById('offOn').checked,false);menu();T.offers.check();await wait(80);T.offers.check();assert.ok(!take().includes('"on":true'));
 console.log('ok');
}catch(e){errs.push(e.stack)}console.log('errs',errs);process.exit(0)},1500);
