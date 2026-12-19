// ------------------------------------------------------------ play the slide once per move, not on every redraw
let slidSig='';
const _draw=draw;draw=function(){_draw();const el=$('board').querySelector('.p.new');if(!el)return;
 const sig=newSq+'|'+fromSq+'|'+B.map(r=>r.join('')).join('');
 if(sig===slidSig)el.classList.remove('new');else slidSig=sig};
