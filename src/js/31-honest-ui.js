// ---------- honest UI: real numbers only, no accidental exits
// Online: the "online" counter shows the real number of connected players (server: online.count).
// Offline (server unreachable): demo-only parts are hidden instead of showing made-up numbers.
const HU={uz:['Raqib topilmadi — kompyuter bilan o\'ynaysiz','Hozircha bo\'sh. Do\'stingizni taklif qiling!'],
 ru:['Соперник не найден — играете с компьютером','Пока пусто. Пригласите друга!'],
 en:['No opponent found — you play the computer','Quiet right now. Invite a friend!']};
const hu=i=>(HU[S.lang]||(S.lang==='uzc'?deep(HU.uz,cyrS):S.lang==='kaa'?HU.uz:['kk','ky','tg','tk','az'].includes(S.lang)?HU.ru:HU.en))[i];

function paintOnline(n){const e=$('liveN');if(!e)return;const box=e.closest('.live');
 if(!NET.on||typeof n!=='number'){if(box)box.hidden=true;return}
 if(box)box.hidden=false;e.textContent=n.toLocaleString('ru-RU')}
paintOnline();
handle('hello',m=>{paintOnline(m.online)});
handle('online.count',m=>{paintOnline(m.n);return true});
setInterval(()=>{if(NET.on&&$('s-menu').classList.contains('on'))wsSend({type:'online.count'})},30000);

// the tournament tab is a demo until real tournaments exist on the server
const _apHonest=applyProfile;applyProfile=function(p){_apHonest(p);const i=NAVI.findIndex(x=>x[0]==='tour');if(i>=0){NAVI.splice(i,1);bnav(document.querySelector('.scr.on')?.id.slice(2)||'menu')}};

// say it plainly when the server gave us the computer because nobody was searching
handle('game.state',m=>{const isNew=!NET.game||NET.game.id!==m.gameId,o=m.you==='WHITE'?m.black:m.white;
 if(isNew&&o?.bot&&$('s-search').classList.contains('on'))setTimeout(()=>toastG(o.persona?cpT(4).replace('{n}',o.name):'🤖 '+hu(0)),600)});

// Telegram asks "close anyway?" while a game is running, so a stray tap on ✕ does not lose it
function guardExit(on){try{on?tg?.enableClosingConfirmation():tg?.disableClosingConfirmation()}catch(_){}}
const _shHonest=show;show=function(id){const r=_shHonest(id);guardExit(id==='game'&&!over);return r};
after('game.end',()=>guardExit(false));
