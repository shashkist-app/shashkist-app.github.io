// ---------- the maker of the game: gold name, a label and a laurel frame of their own.
// Only the server's `founder` flag (one account, by Telegram id) turns it on: a name cannot copy it and it is never sold or won.
// The label is a CSS ::after with the text from data-fd, so it survives names being redrawn.
const FD_LABEL='CREATOR'; // the owner's choice: the same English word in every language
function founderMark(el,on){if(!el)return;if(on)el.dataset.fd=FD_LABEL;else delete el.dataset.fd}
// the card opened by a tap on the name says in words what the label means
const FDS={uz:"O'yin yaratuvchisi",ru:'Создатель игры',en:'Creator of the game'};
const fdS=()=>FDS[S.lang]||(S.lang==='uzc'?cyrS(FDS.uz):S.lang==='kaa'?FDS.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FDS.ru:FDS.en);
function founderCard(p){if(!p.founder)return;const h=$('pcNm');if(!h)return;founderMark(h,true);const e=document.createElement('div');e.className='fdS';e.textContent=fdS();h.after(e);
 // the @username the owner chose to show: opens a Telegram chat with them
 if(!/^[A-Za-z0-9_]{4,32}$/.test(p.username||''))return;const u=document.createElement('button');u.className='fdU';u.innerHTML=gi('send')+'<span></span>';u.lastChild.textContent='@'+p.username;
 u.onclick=()=>{const url='https://t.me/'+p.username;try{tg?.initData&&tg.openTelegramLink?tg.openTelegramLink(url):window.open(url,'_blank')}catch(_){}};e.after(u)}
// a tap on the marked element opens the player card (the [data-pid] listener in 20-player-cards.js)
const fdTap=(el,p)=>{if(!el)return;if(p&&p.founder&&p.id)el.dataset.pid=p.id;else delete el.dataset.pid};
const fdName=(el,on)=>el&&el.classList.toggle('fdN',!!on);
(function(){const st=document.createElement('style');st.id='founderCss';
 st.textContent=`.av[data-frame="founder"]::after,.av3[data-frame="founder"]::after{background-image:url("data:image/svg+xml,${encodeURIComponent(frSvg(10))}")}`;document.head.appendChild(st)})();

// own name on the home bar and the profile
function paintMeFounder(){fdName($('nm'),S.founder);fdName($('nm2'),S.founder);founderMark($('nm2'),S.founder)}
const _apFd=applyProfile;applyProfile=function(p){_apFd(p);paintMeFounder()};
// a game: the label sits on the line under the name, away from the captured pieces
const _nsFd=netState;netState=function(m){_nsFd(m);const o=m.you==='WHITE'?m.black:m.white,me=m.you==='WHITE'?m.white:m.black;
 [['pOpp','gOnm','gOst',o],['pMe','gMnm','gMst',me]].forEach(([c,n,l,p])=>{const on=!!(p&&p.founder);$(c).classList.toggle('fdC',on);fdName($(n),on);founderMark($(l),on);fdTap($(l),p)})};
const _ngFd=newGame;newGame=function(){['pOpp','pMe'].forEach(k=>$(k).classList.remove('fdC'));['gOnm','gMnm'].forEach(k=>fdName($(k),false));['gOst','gMst'].forEach(k=>{founderMark($(k),false);fdTap($(k),null)});return _ngFd()};
// players online
const _plFd=playersList;playersList=function(m){const r=_plFd(m);m.players.filter(p=>p.founder).forEach(p=>{const x=document.querySelector(`#plList .x[data-pid="${+p.id}"]`),row=x?.closest('.pr');if(!row)return;
 row.classList.add('fdC');row.querySelector('.av').dataset.frame='founder';fdName(x.firstElementChild,true);founderMark(x,true)});return r};
// live games: the list and the watched board
const _wlFd=watchList;watchList=function(g){_wlFd(g);if(W.id)return;g.forEach(q=>{if(!q.whiteFounder&&!q.blackFounder)return;const s=document.querySelectorAll(`#wList [data-w="${q.id}"] .gp`);
 [q.whiteFounder,q.blackFounder].forEach((on,i)=>{if(on&&s[i]){fdName(s[i].querySelector('.nm'),true);founderMark(s[i],true)}})})};
const _wsFd=watchState;watchState=function(m){const r=_wsFd(m);if(r)[['wWhite',m.white],['wBlack',m.black]].forEach(([k,p])=>{fdName($(k),p.founder);founderMark($(k),p.founder);fdTap($(k),p)});return r};
// rating: the place comes from the rating alone, only the look differs
const _rFd=render;render=function(id){const r=_rFd(id);if(id==='profile'||id==='menu')paintMeFounder();
 if(id==='rating'&&NET.on){(NET.top||[]).filter(p=>p.founder).forEach(p=>document.querySelectorAll(`#lead [data-pid="${+p.id}"],#ldPod [data-pid="${+p.id}"]`).forEach(row=>{
  const n=row.querySelector('.x,.nm'),a=row.querySelector('.av3');fdName(n,true);founderMark(n,true);if(a)a.dataset.frame='founder'}))
  const me=$('ldMe');if(me&&!me.hidden&&S.founder){fdName(me.querySelector('.x b'),true);founderMark(me.querySelector('.x'),true);me.querySelector('.av3').dataset.frame='founder'}}
 return r};
// dialogs: a challenge or an open call from the founder
const _dgFd=dialog;dialog=function(...a){founderMark($('dT'),false);return _dgFd(...a)};
const _ciFd=challengeIncoming;challengeIncoming=function(m){_ciFd(m);founderMark($('dT'),m.from.founder)};
handle('mm.call',m=>{if(m.from.founder&&!(NET.game&&!over))setTimeout(()=>{if($('dT').textContent.includes(m.from.name))founderMark($('dT'),true)},0)});
Object.assign(window.__shkTest||{},{founder:{profile:p=>applyProfile(p),top:t=>{NET.on=true;NET.tops={all:{at:Date.now(),list:t}};render('rating')},watch:g=>watchList(g),card:founderCard}}); // test hook
