// ------------------------------------------------------------ referral progress from the server (online only)
const RT={uz:['Faol do\'stlar','Do\'stingiz havolangiz orqali kirib, kamida {g} ta o\'yinni yakunlasin (har birida kamida {m} ta yurish). Shunda ikkalangizga {c} 🪙.','{n} ta faol do\'st — {d} kunlik Premium','Premium berildi ✅','Kirganlar'],
 ru:['Активные друзья','Друг заходит по вашей ссылке и завершает минимум {g} партии (в каждой от {m} ходов). Тогда вам обоим {c} 🪙.','{n} активных друзей — Premium на {d} дней','Premium получен ✅','Пришли'],
 en:['Active friends','Your friend joins with your link and finishes at least {g} games ({m}+ moves each). Then you both get {c} 🪙.','{n} active friends — {d} days of Premium','Premium received ✅','Joined']};
const rt=i=>(RT[S.lang]||(S.lang==='uzc'?deep(RT.uz,cyrS):S.lang==='kaa'?RT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?RT.ru:RT.en))[i];
function renderReferral(){const r=S.refRule;if(!r)return;const n=S.invActive||0,goal=r.friendsForPremium,f=s=>s.replace('{g}',r.games).replace('{m}',r.minMoves).replace('{c}',r.coins).replace('{n}',goal).replace('{d}',r.premiumDays);
 $('invN').textContent=n+' / '+(S.invN||0);
 $('tierL').innerHTML=`<p class="mut" style="margin:6px 0 12px">${f(rt(1))}</p>
  <div class="tr"><span style="font-size:24px">${r.premiumGiven?'✅':'👑'}</span><div class="x"><b>${r.premiumGiven?rt(3):f(rt(2))}</b><div class="prog"><i style="width:${Math.min(100,n/goal*100)}%"></i></div></div><b>${Math.min(n,goal)}/${goal}</b></div>
  <p class="mut" style="font-size:12px;margin-top:8px">${rt(0)}: ${n} · ${rt(4)}: ${S.invN||0}</p>`}
const _render2=render;render=function(id){_render2(id);if(NET.on&&id==='invite')renderReferral()};
