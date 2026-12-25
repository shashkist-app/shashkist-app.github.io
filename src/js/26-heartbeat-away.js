// ------------------------------------------------------------ heartbeat + "opponent offline" countdown
setInterval(()=>{if(NET.ws&&NET.ws.readyState===1)NET.ws.send('{"type":"ping"}')},5000);
addEventListener('pagehide',()=>{try{NET.ws&&NET.ws.close()}catch(_){}});
const AW={uz:'qaytmasa, siz yutasiz',ru:'если не вернётся — победа ваша',en:'if they don\'t return, you win'};
const aw=()=>AW[S.lang]||(S.lang==='uzc'?deep(AW.uz,cyrS):S.lang==='kaa'?AW.uz:['kk','ky','tg','tk','az'].includes(S.lang)?AW.ru:AW.en);
let awayIv=null,awayLeft=null; // seconds until the absent opponent loses; null while they are here. Painted by 50-turn-note.js
const clearAway=()=>{clearInterval(awayIv);awayIv=null;if(awayLeft!==null){awayLeft=null;paintTurn()}};
handle('opponent.away',m=>{clearAway();clearInterval(oppIv);$('oppBar')?.remove();
  awayLeft=+m.data||30;paintTurn();awayIv=setInterval(()=>{if(awayLeft>0)awayLeft--;else clearInterval(awayIv);paintTurn()},1000);
  try{vib('n','warning')}catch(_){}return true});
handle('opponent.back',()=>{clearAway()});
handle('game.end',()=>{clearAway()});
const _sh6=show;show=function(id){if(id!=='game')clearAway();return _sh6(id)};
