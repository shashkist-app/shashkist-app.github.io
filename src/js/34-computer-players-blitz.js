// ---------- always-online computer players (🤖, clearly marked) and ⚡ blitz games (15 s per move)
const CP={uz:{t:['kompyuter','Hozircha boshqa odam yo\'q — kompyuter o\'yinchilar bilan o\'ynang: ⚔️ oddiy, ⚡ tezkor.','Tezkor o\'yin · 15 soniya','⚡ Tezkor o\'yin: har yurishga 15 soniya','raqib topilmadi — 🤖 {n} (kompyuter) bilan o\'ynaysiz'],
  s:{calm:'xotirjam',attacker:'hujumchi',tricky:'ayyor',solid:'puxta',master:'usta'}},
 ru:{t:['компьютер','Других людей пока нет — сыграйте с компьютерными игроками: ⚔️ обычная, ⚡ быстрая.','Быстрая игра · 15 секунд','⚡ Быстрая игра: 15 секунд на ход','соперник не найден — играете с 🤖 {n} (компьютер)'],
  s:{calm:'спокойный',attacker:'атакующий',tricky:'хитрый',solid:'надёжный',master:'мастер'}},
 en:{t:['computer','No other people right now — play the computer players: ⚔️ normal, ⚡ quick.','Quick game · 15 seconds','⚡ Quick game: 15 seconds per move','no opponent found — you play 🤖 {n} (computer)'],
  s:{calm:'calm',attacker:'attacker',tricky:'tricky',solid:'solid',master:'master'}}};
const cpL=()=>CP[S.lang]||(S.lang==='uzc'?deep(CP.uz,cyrS):S.lang==='kaa'?CP.uz:['kk','ky','tg','tk','az'].includes(S.lang)?CP.ru:CP.en);
const cpT=i=>cpL().t[i];
const cpStyle=k=>cpL().s[k]||'';
const cpIdle=()=>({uz:'nofaol',ru:'неактивен',en:'away'})[S.lang]||(['kk','ky','tg','tk','az'].includes(S.lang)?'неактивен':'nofaol');

// ⚡ button on the home screen: the same search, in the blitz queue
$('blitzBtn').onclick=()=>{NET.blitz=true;NET._bz=1;show('search');toastG(cpT(3))};
const _shCp=show;show=function(id){if(id==='search'){if(!NET._bz)NET.blitz=false;NET._bz=0}
 const r=_shCp(id);if(id==='menu')$('blitzBtnT').textContent=cpT(2);return r};
$('blitzBtnT').textContent=cpT(2);
after('game.end',()=>{NET.blitz=false});
