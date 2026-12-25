// ---------- a small card on the home screen: "Ali is free too, play?" and "Ali is looking for a game"
// The server decides who gets a card and how often; the game starts there, only when both accepted.
// The app only says whether the player is free: home screen in the foreground for a while, nothing open on it.
const OFT={
 uz:{free:"{n} ham bo'sh. O'ynaysizmi?",call:"{n} raqib qidiryapti. O'ynaysizmi?",wait:'{n} javobi kutilmoqda',no:"{n} hozir o'ynay olmadi",noS:'Boshqa raqib topib beraymi?',rated:"Reytingli o'yin",later:'Keyinroq',play:"O'ynash",cancel:'Bekor qilish',close:'Yopish',find:'Raqib qidirish',late:"Kimdir sizdan oldin qo'shildi",swT:"Bo'sh payt o'yin taklifi",swS:"Bosh ekranda turganingizda bo'sh o'yinchi bilan o'yin taklif qilinadi"},
 ru:{free:'{n} тоже свободен(а). Сыграете?',call:'{n} ищет соперника. Сыграете?',wait:'Ждём ответа: {n}',no:'{n} сейчас не может играть',noS:'Найти другого соперника?',rated:'Рейтинговая игра',later:'Позже',play:'Играть',cancel:'Отменить',close:'Закрыть',find:'Найти соперника',late:'Кто-то успел раньше',swT:'Предлагать игру, когда я свободен',swS:'На главном экране предлагаем партию с другим свободным игроком'},
 en:{free:'{n} is free too. Play?',call:'{n} is looking for a game. Play?',wait:'Waiting for {n}',no:"{n} can't play right now",noS:'Find you another opponent?',rated:'Rated game',later:'Later',play:'Play',cancel:'Cancel',close:'Close',find:'Find opponent',late:'Someone joined first',swT:'Offer me games when I am free',swS:'On the home screen we suggest a game with another free player'}};
const oft=(k,n)=>(OFT[S.lang]||(S.lang==='uzc'?deep(OFT.uz,cyrS):S.lang==='kaa'?OFT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?OFT.ru:OFT.en))[k].replace('{n}',()=>n||'');
const OF={after:8000,since:0,told:false,server:false,card:null};
const ofSend=o=>{if(!NET.ws||NET.ws.readyState!==1)return false;NET.ws.send(JSON.stringify(o));return true}; // never queued: an old answer is worth nothing
const ofHome=()=>NET.on&&!document.hidden&&$('s-menu').classList.contains('on')&&!$('dlg').classList.contains('on')&&!$('sheet').classList.contains('on')&&!liveGame();
function ofTell(on){if(OF.told!==on&&OF.server&&ofSend({type:'offer.ready',on}))OF.told=on}
function ofCheck(){
 if(!ofHome())ofClose();
 if(!ofHome()||S.gameOffers===false||OF.card?.step==='no'){OF.since=0;ofTell(false);return}
 OF.since||=Date.now();if(Date.now()-OF.since>=OF.after)ofTell(true)}
setInterval(ofCheck,1000);document.addEventListener('visibilitychange',ofCheck);
const _shOf=show;show=function(id){const r=_shOf(id);ofCheck();return r};
const _dgOf=dialog;dialog=function(...a){const r=_dgOf(...a);ofCheck();return r};

const ofName=n=>{const s=String(n||'').replace(/#\d{1,4}$/,''),c=[...s];return c.length>18?c.slice(0,17).join('').trim()+'…':s};
function ofClose(){const c=OF.card;if(!c)return;OF.card=null;clearInterval(c.iv);c.el.remove()}
/** kind: 'offer' (id = the offer) or 'call' (id = the player who is searching) */
function ofOpen(kind,id,from,ttl){ofClose();
 const el=document.createElement('div');el.className='ofr';el.setAttribute('role','status');el.style.bottom=(($('bnav')?.offsetHeight||66)+10)+'px';
 const c=OF.card={kind,id,from,el,step:'ask',name:ofName(from.name),ttl,until:Date.now()+ttl*1000,shown:Date.now()};
 ofPaint();document.body.appendChild(el);c.iv=setInterval(ofCount,250);try{vib('n','success')}catch(_){}}
function ofPaint(){const c=OF.card,no=c.step==='no',C=2*Math.PI*26;
 const btn=(act,txt,icon)=>`<button type="button" data-of="${act}"${icon?' class="pri"':''}>${icon?gi(icon):''}<span>${esc(txt)}</span></button>`;
 c.el.innerHTML=`<div class="t"><div class="rg"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/>${no?'':`<circle class="v" cx="28" cy="28" r="26" stroke-dasharray="${C}"/>`}</svg><div class="av"></div></div>`
  +`<div class="x"><b>${esc(oft(no?'no':c.step==='wait'?'wait':c.kind==='call'?'call':'free',c.name))}</b><span>${no?esc(oft('noS')):gi('trophy')+(+c.from.rating||0)+' · '+esc(oft('rated'))}</span></div>${no?'':'<i class="s" aria-hidden="true"></i>'}</div>`
  +`<div class="r${c.step==='wait'?' one':''}">${c.step==='ask'?btn('later',oft('later'))+btn('play',oft('play'),'play'):c.step==='wait'?btn('later',oft('cancel')):btn('close',oft('close'))+btn('find',oft('find'),'swords')}</div>`;
 avatarInto(c.el.querySelector('.av'),c.from.photo,c.name);fdName(c.el.querySelector('.x b'),c.from.founder);
 if(!no)ofCount()}
function ofCount(){const c=OF.card;if(!c)return;const ms=c.until-Date.now();
 if(c.step==='no'){if(ms<=0)ofClose();return}
 const v=c.el.querySelector('.v'),s=c.el.querySelector('.s');s.textContent=Math.max(0,Math.ceil(ms/1000));v.style.strokeDashoffset=2*Math.PI*26*(1-Math.max(0,ms/1000/c.ttl));
 // the server closes the card too; this is for a lost connection
 if(c.step==='ask'&&ms<=0)ofClose();else if(c.step==='wait'&&ms<=-3000)ofNo()}
/** They did not play: never says that they refused. */
function ofNo(){const c=OF.card;c.step='no';c.until=Date.now()+10000;ofPaint();ofCheck()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-of]'),c=OF.card;if(!b||!c)return;
 const act=b.dataset.of;if(act==='play'&&Date.now()-c.shown<400)return; // the card slid in under a finger that was after something else
 if(act==='close')return ofClose();
 if(act==='find'){ofClose();document.querySelector('#s-menu .menu [data-go="search"]').click();return}
 const yes=act==='play';
 if(c.kind==='call'){ofClose();ofSend(yes?{type:'mm.call.accept',from:c.id}:{type:'mm.call.decline',from:c.id});return}
 if(!ofSend({type:'offer.answer',id:c.id,accept:yes})||!yes)return ofClose();
 c.step='wait';ofPaint()});

handle('hello',m=>{ofClose();OF.server=!!m.offers;OF.since=0;OF.told=false;
 if(OF.server)ofSend({type:'offer.ready',on:false})}); // tells the server that this app has the card
handle('offer.new',m=>{if(ofHome())ofOpen('offer',m.id,m.from,+m.ttlSeconds||15);return true});
handle('offer.closed',m=>{const c=OF.card;if(c&&c.kind==='offer'&&c.id===m.id){if(c.step==='wait')ofNo();else if(c.step==='ask')ofClose()}return true});
handle('mm.call',m=>{if(ofHome()&&S.gameOffers!==false&&!OF.card)ofOpen('call',m.from.id,m.from,+m.ttlSeconds||15);return true});
handle('mm.call.end',m=>{if(OF.card?.kind==='call'&&OF.card.id===m.from)ofClose();return true});
handle('mm.call.gone',()=>{toastG(oft('late'));return true});
handle('game.state',m=>{if(m.you)ofClose()});

// ---- the switch in the profile
const paintOf=()=>{const c=$('offOn');if(!c)return;c.checked=S.gameOffers!==false;$('offT').textContent=oft('swT');$('offS').textContent=oft('swS')};
const _apOf=applyProfile;applyProfile=function(p){_apOf(p);S.gameOffers=p.gameOffers!==false;paintOf()};
$('offOn').onchange=e=>{S.gameOffers=e.target.checked;ofCheck();api('/me/settings',{gameOffers:S.gameOffers}).catch(netErr)};
const _reOf=render;render=function(id){const r=_reOf(id);if(id==='profile')paintOf();return r};
Object.assign(window.__shkTest||{},{offers:{of:OF,check:ofCheck,on:v=>{NET.on=v}}}); // test hook
