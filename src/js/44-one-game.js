// ---------- one game at a time: while a game is still running, "Play" / "Computer" take you back to it
// (the server already answers a new search with the running game; this keeps the screen from showing a search)
const OG={uz:"Avval boshlangan o'yinni tugating",ru:'Сначала доиграйте начатую партию',en:'Finish the game you started first'};
const ogT=()=>OG[S.lang]||(S.lang==='uzc'?cyrS(OG.uz):S.lang==='kaa'?OG.uz:['kk','ky','tg','tk','az'].includes(S.lang)?OG.ru:OG.en);
const liveGame=()=>typeof over!=='undefined'&&!over&&!!B&&!!(S.active||(typeof NET!=='undefined'&&NET.game));
const _shOne=show;show=function(id){if((id==='search'||id==='bot')&&liveGame()){const r=_shOne('game');toastG(ogT());return r}return _shOne(id)};
Object.assign(window.__shkTest||{},{oneGame:{live:liveGame,text:ogT}}); // test hook
