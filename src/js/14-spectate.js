// ------------------------------------------------------------ spectator mode (online only)
const WT={uz:['Jonli o\'yinlar','Hozir hech kim o\'ynamayapti','O\'yinni tanlang — kuzatish rejimi','O\'yin tugadi','yurish','tomoshabin','Oq yuradi','Qora yuradi'],
 ru:['Живые партии','Сейчас никто не играет','Выберите партию — режим просмотра','Партия окончена','ход','зрит.','Ход белых','Ход чёрных'],
 en:['Live games','Nobody is playing right now','Pick a game to watch','Game over','move','watching','White to move','Black to move']};
const wt=i=>(WT[S.lang]||(S.lang==='uzc'?deep(WT.uz,cyrS):S.lang==='kaa'?WT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?WT.ru:WT.en))[i];
const W={on:false,id:null,games:[]};
function watchOpen(){W.id=null;$('wTitle').textContent='👀 '+wt(0);$('wListBox').hidden=false;$('wGame').hidden=true;$('wList').innerHTML='…';connectWs();liveAsk()}
// one line per player: on a shared line the second name was cut to "…" and that player seemed to be missing
const watchSeat=(name,rating,black)=>`<div class="gp"><i class="dot${black?' b':''}"></i><span class="av3">${esc(initialOf(name))}</span><span class="nm">${esc(noTag(name))}</span><span class="mut">${rating}</span></div>`;
function watchList(games){if(W.id)return;
 $('wList').innerHTML=games.length?games.map(g=>`<div class="wl" data-w="${g.id}"><span>${g.botLevel?'🤖':'⚔️'}</span><div class="x">${watchSeat(g.white,g.whiteRating)}${watchSeat(g.black,g.blackRating,1)}<div class="mut">${g.moveNo} ${wt(4)}${g.watchers?' · 👀 '+g.watchers:''}</div></div><b>›</b></div>`).join(''):`<p class="mut" style="padding:12px">${wt(1)}</p>`;
 $('wHint').textContent=games.length?wt(2):''}
function watchState(m){if(!W.id||m.gameId!==W.id)return false;
 $('wListBox').hidden=true;$('wGame').hidden=false;
 $('wWhite').textContent='⚪ '+noTag(m.white.name)+' · '+m.white.rating;$('wBlack').textContent='⚫ '+noTag(m.black.name)+' · '+m.black.rating;
 $('wInfo').textContent=m.moveNo+' '+wt(4);$('wTurn').textContent=m.turn==='WHITE'?wt(6):wt(7);
 const lm=m.lastMove?m.lastMove.map(q=>q.join()):[];let h='';
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=m.board[r][c],k=r+','+c;
  h+=`<div class="c ${(r+c)%2?'d':'l'} ${lm.includes(k)?'last':''}">${v?`<div class="p ${v>0?'w':'b'}">${Math.abs(v)===2?'<span class="cr">♛</span>':''}</div>`:''}</div>`}
 $('wBoard').innerHTML=h;return true}
$('wList').addEventListener('click',e=>{const el=e.target.closest('[data-w]');if(!el)return;W.id=el.dataset.w;liveAsk();wsSend({type:'watch.join',gameId:W.id})});
$('wBack').onclick=()=>{if(W.id){wsSend({type:'watch.leave'});watchOpen()}else show('menu')};
const _show2=show;show=function(id){if(id!=='watch'&&W.id){wsSend({type:'watch.leave'});W.id=null}_show2(id);if(id==='watch')watchOpen();if(id==='menu'&&$('watchBtnT'))$('watchBtnT').textContent=wt(0)};
const watchDraw=()=>liveDraw(()=>watchList(W.games));
handle('watch.list',m=>{liveGot(m);W.games=m.games||[];watchDraw();return true});
handle('watch.changed',m=>{W.games=liveMerge(W.games,m).sort((a,b)=>a.startedAt<b.startedAt?1:a.startedAt>b.startedAt?-1:0);watchDraw();return true});
handle('watch.end',m=>{if(W.id===m.gameId){toastG('🏁 '+wt(3));W.id=null;setTimeout(watchOpen,1500)}return true});
handle('game.state',m=>m.you===null&&watchState(m)===true);
handle('error',m=>{if((m.code==='GAME_NOT_FOUND'||m.code==='WATCHERS_FULL')&&W.id){W.id=null;watchOpen();return true}});
$('watchBtnT').textContent=wt(0);
