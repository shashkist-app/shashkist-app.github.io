// ------------------------------------------------------------ Merciless level + the "wow" when someone beats it
const MER={uz:['💀 Shavqatsiz — yutib bo\'lmaydi','SHAVQATSIZNI YENGDINGIZ!','Siz buni uddaladingiz. Bunga juda kam odam erishadi.','Durang — Shavqatsizga qarshi!','Uni to\'xtatish ham katta yutuq.','Ajoyib!','Birinchi g\'alaba bonusi'],
 ru:['💀 Беспощадный — победить невозможно','ВЫ ПОБЕДИЛИ БЕСПОЩАДНОГО!','У вас получилось. Это удаётся единицам.','Ничья против Беспощадного!','Остановить его — уже подвиг.','Супер!','Бонус за первую победу'],
 en:['💀 Merciless — unbeatable','YOU BEAT THE MERCILESS!','You did it. Very few players ever do.','Draw against the Merciless!','Holding it to a draw is a feat.','Awesome!','First-win bonus']};
let mer=i=>(MER[S.lang]||(S.lang==='uzc'?deep(MER.uz,cyrS):S.lang==='kaa'?MER.uz:['kk','ky','tg','tk','az'].includes(S.lang)?MER.ru:MER.en))[i];
for(const k in L){if(Array.isArray(L[k].lv)&&L[k].lv.length===4)L[k].lv=[...L[k].lv,(MER[k]||(k==='uzc'?deep(MER.uz,cyrS):k==='kaa'?MER.uz:['kk','ky','tg','tk','az'].includes(k)?MER.ru:MER.en))[0]]}
function wow(sp,s){const win=sp!=='MERCILESS_DRAW',el=document.createElement('div');el.className='wow';
 el.innerHTML=`<div class="tr">${win?'🏆':'🛡️'}</div><h1>${win?mer(1):mer(3)}</h1><p>${win?mer(2):mer(4)}</p>
  <div class="pr"><b>+${s.coins} 🪙</b>${s.ratingDelta>0?`<b>+${s.ratingDelta} ${({uz:'reyting',ru:'рейтинга',en:'rating'})[S.lang]||(['kk','ky','tg','tk','az'].includes(S.lang)?'рейтинга':'reyting')}</b>`:''}</div>${sp==='MERCILESS_FIRST_WIN'?`<p class="mut">🎁 ${mer(6)}</p>`:''}<button>${mer(5)}</button>`;
 document.body.append(el);el.querySelector('button').onclick=()=>el.remove();
 try{warm([392,494,587,784,988],.16,.06);vib('n','success')}catch(_){}
 if(win){confetti();setTimeout(confetti,700);setTimeout(confetti,1500)}}
after('game.end',m=>{const sp=m.summary?.special;if(sp)setTimeout(()=>wow(sp,m.summary),900)});
