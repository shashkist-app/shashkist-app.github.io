// ------------------------------------------------------------ newcomers: one finished game puts you on the leaderboard
const FG={uz:['Birinchi o\'yiningizni o\'ynang','Bitta o\'yinni tugatsangiz, reytingga chiqasiz','O\'ynash'],
 ru:['Сыграйте первую партию','Закончите одну игру — и вы в рейтинге','Играть'],
 en:['Play your first game','Finish one game to appear on the leaderboard','Play']};
const fg=i=>(FG[S.lang]||(S.lang==='uzc'?deep(FG.uz,cyrS):S.lang==='kaa'?FG.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FG.ru:FG.en))[i];
const _ap2=applyProfile;applyProfile=function(p){_ap2(p);S.srvGames=p.games;paintFirst()};
function paintFirst(){const n=NET.on?S.srvGames:(S.games||0);const show_=n===0;
 ['firstM','firstR'].forEach(k=>{const el=$(k);if(!el)return;el.hidden=!show_;
  if(show_)el.innerHTML=`<span class="e">${gm('flag')}</span><p>${fg(0)}<small>${fg(1)}</small></p><button data-go="search" class="fgP">${gi('play')}${fg(2)}</button>`})}
after('game.end',()=>api('/me').then(p=>applyProfile(p.profile||p)).catch(()=>{}));
const _sh7=show;show=function(id){const r=_sh7(id);if(id==='menu'||id==='rating')paintFirst();return r};paintFirst();
