// ------------------------------------------------------------ free-text chat, quick chips, report and block
// Online the server checks every line (80 chars, no links or phone numbers, swear words become ***, flood limit,
// 3 finished games first) and sends it back to both players; only then is it shown. Nothing here trusts the text:
// it is always painted with textContent.
const CHT={uz:{segP:'Iboralar',segS:'Stikerlar',freeE:'Taxta ustida katta chiqadi · bepul',recent:'Oxirgi ishlatilganlar',owned:'Sizda bor',newB:'yangi',
  packS:'{n} ta jonli stiker, taxtaga sakrab tushadi',msg:'Xabar',ph:'Xabar yozing…',phNew:'3 ta o\'yindan keyin yozish mumkin',phOff:'Yozuvli chat o\'chirilgan',phMute:'Yozish vaqtincha yopilgan',
  CHAT_FAST:'Biroz sekinroq yozing',CHAT_LINK:'Havola, @username va telefon raqam yuborilmaydi',CHAT_LONG:'Xabar 80 belgidan oshmasin',CHAT_NEW:'3 ta o\'yindan keyin yozish mumkin',
  CHAT_MUTED:'Shikoyatlar sabab yozish 24 soatga yopildi',STICKER_LOCKED:'Bu stiker paketi sizda yo\'q',REPORT_LIMIT:'Bugun juda ko\'p shikoyat yubordingiz',NO_OPPONENT:'Raqib topilmadi',
  hide:'Bu o\'yinda xabarlarini yashirish',unhide:'Xabarlarini ko\'rsatish',report:'Shikoyat qilish',block:'Bloklash',why:'Shikoyat sababi',
  reasons:['Haqorat yoki so\'kinish','Spam yoki reklama','Aldash yoki bot','Boshqa'],send:'Shikoyatni yuborish',reported:'Shikoyat yuborildi. Rahmat!',
  blockQ:'Bloklaysizmi?',blockS:'U bilan qayta juftlanmaysiz va xabarlari ko\'rinmaydi. Profil sozlamalarida ochish mumkin.',blocked:'Bloklandi',
  tcT:'Yozuvli chat',tcS:'O\'chirilsa, faqat iboralar va stikerlar qoladi',blkT:'Bloklanganlar',blkS:'Bloklagan o\'yinchilaringiz ro\'yxati',none:'Hech kim bloklanmagan',unblock:'Ochish',close:'Yopish'},
 ru:{segP:'Фразы',segS:'Стикеры',freeE:'Большие на доске · бесплатно',recent:'Недавние',owned:'Есть у вас',newB:'новинка',
  packS:'{n} живых стикеров, прыгают на доску',msg:'Сообщение',ph:'Напишите сообщение…',phNew:'Писать можно после 3 игр',phOff:'Текстовый чат выключен',phMute:'Чат временно закрыт',
  CHAT_FAST:'Пишите чуть медленнее',CHAT_LINK:'Ссылки, @username и номера телефонов нельзя',CHAT_LONG:'Не больше 80 символов',CHAT_NEW:'Писать можно после 3 игр',
  CHAT_MUTED:'Из-за жалоб чат закрыт на 24 часа',STICKER_LOCKED:'У вас нет этого набора стикеров',REPORT_LIMIT:'Сегодня слишком много жалоб',NO_OPPONENT:'Соперник не найден',
  hide:'Скрыть его сообщения в этой игре',unhide:'Показать сообщения',report:'Пожаловаться',block:'Заблокировать',why:'Причина жалобы',
  reasons:['Оскорбления или мат','Спам или реклама','Обман или бот','Другое'],send:'Отправить жалобу',reported:'Жалоба отправлена. Спасибо!',
  blockQ:'Заблокировать?',blockS:'Вы больше не встретитесь в подборе, его сообщения скрыты. Разблокировать можно в профиле.',blocked:'Заблокирован',
  tcT:'Текстовый чат',tcS:'Если выключить, останутся только фразы и стикеры',blkT:'Заблокированные',blkS:'Список заблокированных игроков',none:'Никто не заблокирован',unblock:'Разблокировать',close:'Закрыть'},
 en:{segP:'Phrases',segS:'Stickers',freeE:'Big on the board · free',recent:'Recent',owned:'You own it',newB:'new',
  packS:'{n} live stickers that jump onto the board',msg:'Message',ph:'Write a message…',phNew:'You can write after 3 games',phOff:'Text chat is off',phMute:'Chat is closed for now',
  CHAT_FAST:'Write a bit slower',CHAT_LINK:'Links, @usernames and phone numbers are not allowed',CHAT_LONG:'Keep it under 80 characters',CHAT_NEW:'You can write after 3 games',
  CHAT_MUTED:'Chat is closed for 24 hours after reports',STICKER_LOCKED:'You don\'t own this sticker pack',REPORT_LIMIT:'Too many reports today',NO_OPPONENT:'No opponent found',
  hide:'Hide their messages this game',unhide:'Show their messages',report:'Report',block:'Block',why:'Reason',
  reasons:['Insults or swearing','Spam or ads','Cheating or a bot','Other'],send:'Send report',reported:'Report sent. Thank you!',
  blockQ:'Block this player?',blockS:'You won\'t be matched again and their messages are hidden. Unblock in your profile.',blocked:'Blocked',
  tcT:'Text chat',tcS:'When off, only phrases and stickers are left',blkT:'Blocked players',blkS:'Players you have blocked',none:'Nobody is blocked',unblock:'Unblock',close:'Close'}};
function chT(k){const d=CHT[S.lang]||(S.lang==='uzc'?deep(CHT.uz,cyrS):S.lang==='kaa'?CHT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?CHT.ru:CHT.en);return d[k]??CHT.en[k]}
const REASONS=['ABUSE','SPAM','CHEAT','OTHER'];
// messages of this game's opponent hidden by the player (for this game only)
let chatHideFor=null;
function chatHidden(){return chatHideFor!=null&&chatHideFor===(typeof NET!=='undefined'&&NET.game?NET.game.id:'local')}
function paintChatTexts(){document.querySelectorAll('[data-ct]').forEach(e=>e.textContent=chT(e.dataset.ct))}
// ---- the text field: shown only against a person (the computer does not read chat)
function chatMode(){if(!opp||opp.bot)return'bot';if(S.textChat===false)return'off';
 if(typeof NET!=='undefined'&&NET.on&&NET.game){if(S.chatMuted&&S.chatMuted>Date.now())return'mute';if((S.games||0)<3)return'new'}return'on'}
function paintChatBar(){const m=chatMode(),i=$('chatIn');$('chatBar').classList.toggle('bot',m==='bot');
 const on=m==='on';i.disabled=!on;$('chatSend').disabled=!on;i.placeholder=chT({on:'ph',off:'phOff',new:'phNew',mute:'phMute',bot:'ph'}[m]);$('cinW').classList.toggle('dim',!on)}
function chatReset(){chatHideFor=null;$('chatIn').value='';$('chatN').textContent='0/80';paintChatTexts();paintChatBar();paintChips(true)}
$('chatIn').addEventListener('input',e=>{$('chatN').textContent=[...e.target.value].length+'/80'});
$('chatIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendText()}});
$('chatSend').onclick=()=>sendText();
let lastTx=0;
function sendText(){const i=$('chatIn'),tx=i.value.replace(/\s+/g,' ').trim();if(!tx||chatMode()!=='on')return;
 if([...tx].length>80){toast(chT('CHAT_LONG'));return}
 if(Date.now()-lastTx<1500){toast(chT('CHAT_FAST'));return}lastTx=Date.now();
 i.value='';$('chatN').textContent='0/80';
 if(typeof NET!=='undefined'&&NET.on&&NET.game){wsSend({type:'chat.text',text:tx});return} // shown when the server sends it back
 say(tx,true);if(!S.chatMute&&Math.random()<.45){const r=['thx','haha','nice','howru','notover'];setTimeout(()=>say(phrText('p:'+r[Math.random()*r.length|0]),false),1300)}}
handle('chat.text',m=>{const tx=String(m.text||'').slice(0,120);if(!tx)return true;
 if(m.me){say(tx,true);return true}
 if(S.chatMute||S.textChat===false||chatHidden())return true;say(tx,false);return true});
const CHAT_ERR=['CHAT_FAST','CHAT_LINK','CHAT_LONG','CHAT_NEW','CHAT_MUTED','STICKER_LOCKED','REPORT_LIMIT','NO_OPPONENT'];
handle('error',m=>{if(!CHAT_ERR.includes(m.code))return;toast(chT(m.code));
 if(m.code==='CHAT_MUTED'){S.chatMuted=Date.now()+36e5;paintChatBar()}if(m.code==='CHAT_NEW'){S.games=Math.min(S.games||0,2);paintChatBar()}return true});
handle('report.ok',()=>{toastG(chT('reported'));return true});
handle('block.ok',()=>{toastG(chT('blocked'));chatHideFor=NET.game?NET.game.id:'local';return true});
// ---- quick chips above the field: phrases that fit the moment
function chipCodes(){if(over)return['gg','again','revenge','enjoyed'];if((moveNo||0)<2)return['hi','luck','gl','letsgo'];
 if(turn!==1)return['think','wait','trap','tea'];return(moveNo>>1)%2?['nice','gotcha','surprise','notover']:['smart','wow','phew','cool']}
let chipKey='';
function paintChips(force){const box=$('chips');if(!box)return;const on=$('s-game').classList.contains('on')&&opp&&!opp.bot;box.hidden=!on;if(!on)return;
 const c=chipCodes(),k=c.join()+S.lang;if(k===chipKey&&!force)return;chipKey=k;const L=phrL();
 box.innerHTML=c.filter(x=>L[x]).map(x=>`<button data-chip="${x}">${L[x]}</button>`).join('')}
$('chips').onclick=e=>{const b=e.target.closest('[data-chip]');if(b)sendPhrase(b.dataset.chip)};
setInterval(()=>{if($('s-game').classList.contains('on'))paintChips()},700);
// ---- opponent card: hide, report, block (from the opponent's avatar or name in an online game)
const _dialog=dialog;dialog=function(i,ti,body,btns,col){_dialog(i,ti,body,btns,col);
 if(NET.cardFor&&$('pcAv')){const id=NET.cardFor;NET.cardFor=null;const box=document.createElement('div');box.className='mod';
  [['hide',()=>{const g=NET.game?NET.game.id:'local';chatHideFor=chatHideFor===g?null:g;toast(chT(chatHideFor?'hide':'unhide'))}],
   ['report',()=>openReport()],['block',()=>_dialog('',chT('blockQ'),`<p class="mut">${esc(chT('blockS'))}</p>`,[[t('no'),()=>{}],[chT('block'),()=>wsSend({type:'player.block'}),1]])]]
  .forEach(([k,f])=>{const b=document.createElement('button');b.className='mb '+k;b.textContent=k==='hide'&&chatHidden()?chT('unhide'):chT(k);b.onclick=()=>{$('dlg').classList.remove('on');f()};box.append(b)});
  $('dB').append(box)}};
const _pcard=playerCard;playerCard=function(id){if(NET.on&&id&&id===NET.oppId)NET.cardFor=id;return _pcard(id)};
function openReport(){const rs=chT('reasons');
 _dialog('',chT('why'),`<div class="rep">${rs.map((r,i)=>`<label><input type="radio" name="why" value="${REASONS[i]}"${i?'':' checked'}><span>${esc(r)}</span></label>`).join('')}</div>`,
  [[t('cancel'),()=>{}],[chT('send'),()=>{const v=document.querySelector('input[name="why"]:checked')?.value||'OTHER';wsSend({type:'player.report',reason:v})},1]],1)}
// ---- settings: text chat on/off, the block list
$('txtChat').checked=S.textChat!==false;
$('txtChat').onchange=e=>{S.textChat=e.target.checked;save();paintChatBar()};
async function blocksApi(method,path){const r=await fetch(API_URL+'/api/me/blocks'+(path||''),{method,headers:NET.token?{Authorization:'Bearer '+NET.token}:{}});if(!r.ok)throw new Error(r.status);return r.json()}
function openBlocks(){blocksApi('GET').then(list=>{
 const body=list.length?`<div class="blk">${list.map(p=>`<div class="br"><span>${esc(p.name)}#${p.tag}</span><button data-unb="${+p.id}">${esc(chT('unblock'))}</button></div>`).join('')}</div>`:`<p class="mut">${esc(chT('none'))}</p>`;
 dialog('',chT('blkT'),body,[[chT('close'),()=>{},1]])}).catch(netErr)}
$('blkB').onclick=openBlocks;
document.addEventListener('click',e=>{const b=e.target.closest('[data-unb]');if(!b)return;b.disabled=true;
 blocksApi('DELETE','/'+(+b.dataset.unb)).then(()=>b.closest('.br').remove()).catch(netErr)});
paintChatTexts();
const _shCh=show;show=function(id){const r=_shCh(id);if(id==="profile"||id==="game"){paintChatTexts();$('txtChat').checked=S.textChat!==false;paintChatBar()}return r};
window.__shkChat={phr:()=>PHR,cats:()=>PHR_CATS,stkp:()=>STKP,set:(k,v)=>{S[k]=v},get:k=>S[k],mode:()=>chatMode(),net:m=>onNet(m)}; // test hook (no data, no secrets)
