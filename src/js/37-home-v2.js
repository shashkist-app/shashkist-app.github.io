// ---------- home screen v2: section titles, play subtitle, task counter, level ring
const HV2={uz:{sub:"Reyting o'yini · raqib qidirish",more:"Boshqa",today:"Bugun",fb:"Fikr bildirish"},
 ru:{sub:"Рейтинговая игра · поиск соперника",more:"Ещё",today:"Сегодня",fb:"Отзыв"},
 en:{sub:"Rated game · find an opponent",more:"More",today:"Today",fb:"Feedback"}};
const hv2=k=>{const l=S.lang;if(HV2[l])return HV2[l][k];if(l==='uzc')return cyr(HV2.uz[k]);if(l==='kaa')return HV2.uz[k];
 return (['kk','ky','tg','tk','az'].includes(l)?HV2.ru:HV2.en)[k]};
function homeV2(){
 const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
 set('playSub',hv2('sub'));set('hsMore',hv2('more'));set('hsToday',hv2('today'));set('fbShort',hv2('fb'));
 // blitz label "Title · detail" -> title with a small second line
 const bz=$('blitzBtnT');if(bz&&!bz.querySelector('small')){const [a,...b]=bz.textContent.split(' · ');if(b.length){bz.textContent=a;const sm=document.createElement('small');sm.textContent=b.join(' · ');bz.appendChild(sm)}}
 // tasks that are done but not collected yet
 const tc=$('taskCnt');if(tc){let n=0;try{const v=S.tasks?.v||[],g=S.tasks?.got||[];TGOAL.forEach((x,i)=>{if((v[i]||0)>=x&&!g[i])n++})}catch(_){}tc.hidden=!n;tc.textContent=n}
 // level ring follows the XP bar
 const lv=lvlOf(S.xp),a=xpAt(lv),b=xpAt(lv+1),f=Math.max(0,Math.min(1,(S.xp-a)/(b-a))),C=2*Math.PI*20;
 set('lvRN',lv);const r=$('lvRing');if(r){r.style.strokeDasharray=C;r.style.strokeDashoffset=C*(1-f)}}
const _rHome=render;render=function(id){const r=_rHome(id);if(id==='menu')homeV2();return r};
const _shHome=show;show=function(id){const r=_shHome(id);if(id==='menu')homeV2();return r};
homeV2();
