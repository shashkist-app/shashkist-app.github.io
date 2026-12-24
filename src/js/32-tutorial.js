// ---------- rules tutorial: four short steps with small board pictures
// Shown once before the very first game (Play or Computer), and any time from the Rules screen.
const TUT={uz:{title:'Qoidalar 30 soniyada',next:'Keyingisi',go:'Tushunarli, o\'ynaymiz!',skip:'O\'tkazib yuborish',again:'▶ Qoidalarni ko\'rsatish',
  s:[['Yurish','Oddiy dona diagonal bo\'yicha bitta katak oldinga yuradi.'],
     ['Urish majburiy','Raqib donasidan sakrab o\'tib uni urasiz. Urish imkoni bo\'lsa — urish shart. Oddiy dona orqaga ham uradi.'],
     ['Ketma-ket urish','Urgandan keyin yana urish mumkin bo\'lsa, o\'sha donani yana yurgizasiz — bir yurishda bir nechta dona.'],
     ['Damka','Oxirgi qatorga yetgan dona damka bo\'ladi va diagonal bo\'ylab istalgancha uzoq yuradi.']]},
 ru:{title:'Правила за 30 секунд',next:'Дальше',go:'Понятно, играем!',skip:'Пропустить',again:'▶ Показать правила',
  s:[['Ход','Простая шашка ходит по диагонали на одну клетку вперёд.'],
     ['Бить обязательно','Перепрыгните через шашку соперника — она побита. Если можно бить, бить нужно. Простая шашка бьёт и назад.'],
     ['Несколько за ход','Если после взятия можно бить ещё — продолжайте той же шашкой.'],
     ['Дамка','Шашка на последнем ряду становится дамкой и ходит по диагонали на любое расстояние.']]},
 en:{title:'Rules in 30 seconds',next:'Next',go:'Got it, let\'s play!',skip:'Skip',again:'▶ Show the rules',
  s:[['Moving','A piece moves one square diagonally forward.'],
     ['Capturing is a must','Jump over an enemy piece to take it. If you can capture, you must. Pieces capture backwards too.'],
     ['Chain captures','If another capture is possible after one, keep going with the same piece.'],
     ['King','A piece reaching the last row becomes a king and moves any distance along a diagonal.']]}};
const tut=()=>TUT[S.lang]||(S.lang==='uzc'?deep(TUT.uz,cyrS):S.lang==='kaa'?TUT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?TUT.ru:TUT.en);

// a 5x5 corner of the board; pieces: w = white, b = black, K = white king; path = squares the move visits
const TUT_PICS=[
 {w:[[3,1]],b:[],path:[[3,1],[2,2]]},
 {w:[[3,1]],b:[[2,2]],path:[[3,1],[1,3]],x:[[2,2]]},
 {w:[[4,0]],b:[[3,1],[1,1]],path:[[4,0],[2,2],[0,0]],x:[[3,1],[1,1]]},
 {K:[[4,0]],b:[],path:[[4,0],[0,4]]}];
function tutBoard(p){const c=38,n=5,sq=(r,q)=>`<rect x="${q*c}" y="${r*c}" width="${c}" height="${c}" fill="${(r+q)%2?'#ecdcbd':'#8a5b3b'}"/>`;
 let g='';for(let r=0;r<n;r++)for(let q=0;q<n;q++)g+=sq(r,q);
 const ctr=([r,q])=>[q*c+c/2,r*c+c/2];
 const dot=(rq,fill,ring,king)=>{const[x,y]=ctr(rq);return`<circle cx="${x}" cy="${y}" r="14" fill="${fill}" stroke="${ring}" stroke-width="2"/>${king?`<text x="${x}" y="${y+5}" font-size="14" text-anchor="middle" fill="#c9862a">♛</text>`:''}`};
 (p.x||[]).forEach(rq=>{const[x,y]=ctr(rq);g+=`<circle cx="${x}" cy="${y}" r="15" fill="#e07a5f55"/>`});
 (p.b||[]).forEach(rq=>g+=dot(rq,'#2b2b2e','#555'));
 const pts=p.path.map(ctr).map(([x,y])=>x+','+y).join(' ');
 g+=`<polyline points="${pts}" fill="none" stroke="#f3b24a" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>`;
 const end=ctr(p.path.at(-1));g+=`<circle cx="${end[0]}" cy="${end[1]}" r="6" fill="#f3b24a"/>`;
 (p.w||[]).forEach(rq=>g+=dot(rq,'#f6efe0','#c9bfa8'));(p.K||[]).forEach(rq=>g+=dot(rq,'#f6efe0','#c9bfa8',true));
 return`<svg viewBox="0 0 ${n*c} ${n*c}" width="190" height="190" style="border-radius:10px;border:4px solid #4b2f1f">${g}</svg>`}

function showTutorial(then){const T=tut();let i=0;
 const step=()=>{const[h,txt]=T.s[i],last=i===T.s.length-1;
  dialog('',`${i+1}/${T.s.length} · ${h}`,`<div style="display:grid;place-items:center;gap:10px">${tutBoard(TUT_PICS[i])}<p>${txt}</p></div>`,
   last?[[T.go,()=>{S.tutDone=true;save();then&&then()},1]]:[[T.skip,()=>{S.tutDone=true;save();then&&then()}],[T.next,()=>{i++;setTimeout(step,0)},1]])};
 step()}

// first real game: show it once, then continue to where the player was going
const _shTut=show;show=function(id){
 const fresh=!window.__skipTutorial&&!S.tutDone&&!(S.games>0)&&!(NET.on&&S.srvGames>0);
 if((id==='search'||id==='bot')&&fresh)return showTutorial(()=>_shTut(id));
 const r=_shTut(id);
 if(id==='rules'&&$('rulesT')&&!$('tutAgain')){const b=document.createElement('button');b.id='tutAgain';b.className='pri';b.style.margin='8px 0';
  b.textContent=tut().again;b.onclick=()=>showTutorial();$('rulesT').before(b)}
 return r};
