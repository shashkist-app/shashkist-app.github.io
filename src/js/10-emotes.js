// ------------------------------------------------------------ big emotes over the board (free for everyone)
const EMOTES=['😆','😭','😜','😡','👍','🤝'];
let emoLast=0;
function emotePop(e,me){if(!me&&(S.chatMute||chatHidden()))return;const d=document.createElement('div');d.className='emoPop '+(me?'me':'op');d.textContent=e;
 document.querySelector('.bw').append(d);setTimeout(()=>d.remove(),2000);try{vib('l')}catch(_){}}
$('emoRow').innerHTML=EMOTES.map(e=>`<button data-emo="${e}">${e}</button>`).join('');
$('emoB').onclick=()=>{$('emoBar').hidden=!$('emoBar').hidden};
$('emoBar').onclick=ev=>{const b=ev.target.closest('[data-emo]');if(!b)return;$('emoBar').hidden=true;
 if(Date.now()-emoLast<2500)return; // gentle spam guard
 emoLast=Date.now();const e=b.dataset.emo;emotePop(e,true);
 if(typeof NET!=='undefined'&&NET.game){wsSend({type:'chat.sticker',code:e});return}
 if(!opp.bot&&Math.random()<.4)setTimeout(()=>emotePop(EMOTES[Math.random()*6|0],false),1300)};
let fbType=0;
$('retG').onclick=()=>show('game');
let hiddenAt=0,oppIv=null;
document.addEventListener('visibilitychange',()=>{const inGame=$('s-game').classList.contains('on')&&!over&&S.active;if(!inGame)return;
 if(document.hidden){hiddenAt=Date.now();S.active.ts=hiddenAt;save()}else if(hiddenAt){const gone=(Date.now()-hiddenAt)/1000;hiddenAt=0;if(gone>30)finish('l','away');else toast(t('backMsg'))}});
function resumeGame(a){opp=a.opp;show('game');newGame();clearInterval(timer);B=a.B;turn=a.turn;moveNo=a.moveNo;capW=a.capW;capB=a.capB;kmv=a.kmv;startTurn();toast(t('backMsg'))}
function checkResume(){const a=S.active;if(!a)return;const gone=(Date.now()-a.ts)/1000;
 if(gone>30){opp=a.opp;over=false;finish('l','away');return}
 let left=Math.ceil(30-gone);dialog('⏳',t('resT'),`<p class="mut">${t('resS')}</p><p class="delta" id="resC">${left}</p>`,[[t('resB'),()=>{clearInterval(iv);resumeGame(a)},1]]);
 const iv=setInterval(()=>{left--;const e=$('resC');if(e)e.textContent=left;if(left<=0){clearInterval(iv);$('dlg').classList.remove('on');opp=a.opp;over=false;finish('l','away')}},1000)}
// raqib uzilishi (namuna: onlayn o'yinlarda kamdan-kam)
function maybeOppDrop(){if(over||opp?.bot||turn!==-1||oppIv||Math.random()>.04)return true;let left=30;
 const bar=document.createElement('div');bar.id='oppBar';bar.className='toast on';bar.style.cssText='position:fixed;top:calc(12px + var(--sat));left:50%;transform:translateX(-50%);z-index:20';$('s-game').append(bar);
 const tickD=()=>{bar.textContent='📡 '+t('oppGone')+' '+left;if(left--<=0){clearInterval(oppIv);oppIv=null;bar.remove();finish('w','oppAway')}};tickD();clearInterval(timer);
 oppIv=setInterval(()=>{tickD();if(left===18&&Math.random()<.5){clearInterval(oppIv);oppIv=null;bar.remove();startTurn()}},1000);return false}
$('showOpp').onchange=e=>{S.showOpp=e.target.checked;save();if(NET.on)api('/me/settings',{showOppStyle:S.showOpp}).catch(()=>{})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-fbt]');if(b){fbType=+b.dataset.fbt;render('fb')}});
$('fbTx').oninput=e=>$('fbN').textContent=e.target.value.length;
$('fbF').onsubmit=e=>{e.preventDefault();const tx=$('fbTx').value.trim();if(tx.length<5)return;if(NET.on){api('/feedback',{kind:['IDEA','COMPLAINT','BUG'][fbType],text:tx}).then(()=>{$('fbTx').value='';$('fbN').textContent=0;toastG('✅ '+t('fbOk'));netFeedback()}).catch(netErr);return}
 // Haqiqiy versiya: POST /api/feedback (JWT bilan) -> bot admin chatiga [✅ Tasdiqlash] [❌ Rad] tugmalari bilan yuboradi
 (S.fb??=[]).push({type:fbType,text:tx,at:Date.now(),st:'new'});save();$('fbTx').value='';$('fbN').textContent=0;toastG('✅ '+t('fbOk'));sfx.coin();render('fb')};
$('sndB').onclick=()=>{S.snd=S.snd?0:1;save();$('sndB').innerHTML=gm(S.snd?'snd':'mute')};
