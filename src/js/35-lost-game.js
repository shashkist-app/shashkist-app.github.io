// ---------- a game that no longer exists on the server is closed with an explanation (never a frozen board)
// Causes: the server restarted (deploy), or the connection was lost long enough for the game to end without us.
const LG={uz:['O\'yin uzildi','Server qayta ishga tushdi yoki aloqa uzildi. Bu o\'yin hisobga olinmaydi — reyting va tangalar o\'zgarmadi.','Menyu'],
 ru:['Игра прервана','Сервер перезапустился или пропала связь. Эта партия не засчитывается — рейтинг и монеты не изменились.','Меню'],
 en:['Game interrupted','The server restarted or the connection dropped. This game does not count — rating and coins are unchanged.','Menu']};
const lg=i=>(LG[S.lang]||(S.lang==='uzc'?deep(LG.uz,cyrS):S.lang==='kaa'?LG.uz:['kk','ky','tg','tk','az'].includes(S.lang)?LG.ru:LG.en))[i];

function gameLost(){if(!NET.game||over)return;
 NET.game=null;over=true;S.active=false;clearInterval(timer);paintTurn();guardExit(false);
 dialog('📡',lg(0),`<p class="mut">${lg(1)}</p>`,[[lg(2),()=>show('menu'),1]])}

handle('hello',m=>{if(!m.activeGame)gameLost()});   // reconnected and the server has no game for us
handle('game.none',()=>{gameLost();return true});   // asked for our game, it is gone
handle('server.restart',()=>{gameLost();return true});

// watchdog: the clock ran out a while ago and nothing came from the server -> ask; "game.none" closes it
setInterval(()=>{if(!NET.on||!NET.game||over||!NET.deadline)return;
 if(Date.now()>NET.deadline+8000)wsSend({type:'game.sync'})},4000);
