// ------------------------------------------------------------ heartbeat + "opponent offline" countdown on their panel
setInterval(()=>{if(NET.ws&&NET.ws.readyState===1)NET.ws.send('{"type":"ping"}')},5000);
addEventListener('pagehide',()=>{try{NET.ws&&NET.ws.close()}catch(_){}});
const AW={uz:['Raqib oflayn','qaytmasa, siz yutasiz'],ru:['Соперник офлайн','если не вернётся — победа ваша'],en:['Opponent offline','if they don\'t return, you win']};
const aw=i=>(AW[S.lang]||(S.lang==='uzc'?deep(AW.uz,cyrS):S.lang==='kaa'?AW.uz:['kk','ky','tg','tk','az'].includes(S.lang)?AW.ru:AW.en))[i];
let awayIv=null;
const clearAway=()=>{clearInterval(awayIv);awayIv=null;$('pOpp')?.querySelector('.away')?.remove()};
handle('opponent.away',m=>{clearAway();clearInterval(oppIv);$('oppBar')?.remove();
  let left=+m.data||30;const el=document.createElement('div');el.className='away';
  const tk=()=>{el.innerHTML=`<span>📴 ${aw(0)}</span><b>${Math.max(0,left)}</b><span class="mut" style="font-size:12px">${aw(1)}</span>`;if(--left<0)clearInterval(awayIv)};
  tk();$('pOpp').append(el);awayIv=setInterval(tk,1000);try{vib('n','warning')}catch(_){}return true});
handle('opponent.back',()=>{clearAway()});
handle('game.end',()=>{clearAway()});
const _sh6=show;show=function(id){if(id!=='game')clearAway();return _sh6(id)};
