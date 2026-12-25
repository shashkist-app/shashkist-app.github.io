// ---------- incoming invite (namuna: real versiyada WebSocket orqali keladi)
function incoming(){if(NET.on||NET.booting)return;if($('s-game').classList.contains('on')||$('s-search').classList.contains('on')||$('dlg').classList.contains('on'))return;
 const o=mkOpp();let s=15;vib('n','warning');sfx.ring();
 dialog('⚔️',t('incT'),`<div class="av" style="margin:8px auto;width:64px;height:64px;font-size:28px;background:var(--lt)">${esc(initialOf(o.name))}</div><p><b>${esc(o.flag+' '+o.name)}</b> ${t('incS')}</p><p class="mut">${t('rating')}: ${o.rating} · ${league(o.rating)}</p><p class="delta" id="incS">${s}</p>`,
  [[t('decline'),()=>clearInterval(iv)],[t('accept'),()=>{clearInterval(iv);opp=o;show('game');newGame()},1]]);
 const iv=setInterval(()=>{s--;const e=$('incS');if(e)e.textContent=s;if(e&&s>0&&s%4===0){sfx.ring();vib('n','warning')}if(s<=0||!e){clearInterval(iv);if(s<=0)$('dlg').classList.remove('on')}},1000)}
setTimeout(incoming,8000);setInterval(()=>Math.random()<.7&&incoming(),25000);
if(tg){try{tg.ready();tg.expand();tg.setHeaderColor?.('#1c202b');tg.setBackgroundColor?.('#1c202b')}catch(e){}}
