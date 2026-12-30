// ------------------------------------------------------------ play with a friend by link (online only)
const FT={uz:['Do\'st bilan o\'ynash','Havolani do\'stingizga yuboring. U ochishi bilan o\'yin boshlanadi.','Havola 15 daqiqa amal qiladi','Yuborish','Bekor qilish','Do\'stona o\'yin — reyting va tangalar o\'zgarmaydi','Havola eskirgan yoki ishlatilgan','Bu sizning havolangiz — do\'stingizga yuboring','Do\'stingiz hozir band yoki onlayn emas','Kel, shashka o\'ynaymiz! ♟','Do\'stona o\'yin — reyting hisoblanadi, tanga berilmaydi'],
 ru:['Играть с другом','Отправьте ссылку другу — игра начнётся, как только он её откроет.','Ссылка действует 15 минут','Отправить','Отмена','Дружеская партия — рейтинг и монеты не меняются','Ссылка устарела или уже использована','Это ваша ссылка — отправьте её другу','Друг сейчас занят или не в сети','Давай сыграем в шашки! ♟','Дружеская партия — рейтинг меняется, монеты не даются'],
 en:['Play with a friend','Send the link to a friend — the game starts as soon as they open it.','The link is valid for 15 minutes','Send','Cancel','Friendly game — rating and coins do not change','The link has expired or was already used','This is your own link — send it to a friend','Your friend is busy or offline','Let\'s play checkers! ♟','Friendly game — rating counts, no coins']};
const ft=i=>(FT[S.lang]||(S.lang==='uzc'?deep(FT.uz,cyrS):S.lang==='kaa'?FT.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FT.ru:FT.en))[i];
const friendLink=c=>'https://t.me/ShashkistGameBot/play?startapp=game_'+c;
$('friendBtnT').textContent=ft(0);
$('friendBtn').onclick=()=>wsSend({type:'friend.create'});
function friendCreated(code){const link=friendLink(code);
 dialog('🤝',ft(0),`<p class="mut">${ft(1)}</p><p><code style="word-break:break-all;font-size:13px">${link}</code></p><p class="mut" style="font-size:12px">${ft(2)}</p>`,
  [[ft(4),()=>wsSend({type:'friend.cancel'})],[ft(3),()=>{const url='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent(ft(9));
    try{tg?.openTelegramLink?tg.openTelegramLink(url):window.open(url,'_blank')}catch(e){try{navigator.clipboard.writeText(link)}catch(_){}}},1]])}
const FAIL={EXPIRED:6,OWN_LINK:7,HOST_BUSY:8};
handle('friend.created',m=>{friendCreated(m.code);return true});
handle('friend.failed',m=>{toastG('⚠️ '+ft(FAIL[m.code]??6));return true});
handle('game.state',m=>{const isNew=!NET.game||NET.game.id!==m.gameId;
 // stakes: the server counts friendly games in the rating too (an older one did not and sends none)
 if(isNew&&m.friendly)setTimeout(()=>toastG('🤝 '+ft(m.stakes?10:5)),1800);
 if(isNew&&m.you)$('dlg').classList.remove('on')}); // close the invite dialog when the friend arrives
// opened from a friend's link: t.me/ShashkistGameBot/play?startapp=game_CODE
const _sp=(tg?.initDataUnsafe?.start_param||'');
if(_sp.startsWith('game_'))NET.pendingJoin=_sp.slice(5);
