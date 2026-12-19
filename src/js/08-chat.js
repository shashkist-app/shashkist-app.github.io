// ---------- chat
function say(s,me){const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=s;const sm=document.createElement('small');sm.textContent=me?S.name:opp.name.split('#')[0];d.append(sm);$('msgs').append(d);$('msgs').scrollTop=1e5;snd(me?700:500,.05)}
$('stk').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;say(b.dataset.s,true);task(3);if(!opp.bot&&Math.random()<.5)setTimeout(()=>say(OPP_STK[Math.random()*9|0],false),900)};
