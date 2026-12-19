// ------------------------------------------------------------ quick phrases (no free text: nothing to moderate)
const PHR_CATS=[['👋',['hi','salam','luck','gl']],['♟',['think','nice','oops','close']],['👏',['wow','strong','well','respect']],['😅',['haha','sad','phew','thx']],['🏁',['gg','again','bye']]];
const PHR={uz:{c:['Salom','O\'yin','Maqtov','Hissiyot','Xayr'],hi:'👋 Salom!',salam:'🤝 Assalomu alaykum!',luck:'🍀 Omad!',gl:'😊 Yaxshi o\'yin tilayman!',think:'🤔 O\'ylayapman…',nice:'👍 Zo\'r yurish!',oops:'🙈 Xato qildim',close:'😬 Yaqin keldi!',wow:'🤩 Voy-bo\'!',strong:'💪 Kuchli o\'ynaysiz',well:'👏 Barakalla!',respect:'🫡 Hurmat!',haha:'😂 Ha-ha',sad:'😢 Afsus',phew:'😮‍💨 Uf, qutuldim',thx:'🙏 Rahmat!',gg:'🤝 Yaxshi o\'yin bo\'ldi!',again:'🔁 Yana bittami?',bye:'👋 Xayr!'},
 ru:{c:['Привет','Игра','Похвала','Эмоции','Пока'],hi:'👋 Привет!',salam:'🤝 Ассалому алейкум!',luck:'🍀 Удачи!',gl:'😊 Хорошей игры!',think:'🤔 Думаю…',nice:'👍 Отличный ход!',oops:'🙈 Ошибся',close:'😬 Было близко!',wow:'🤩 Ого!',strong:'💪 Сильно играете',well:'👏 Молодец!',respect:'🫡 Уважение!',haha:'😂 Ха-ха',sad:'😢 Жаль',phew:'😮‍💨 Фух, спасся',thx:'🙏 Спасибо!',gg:'🤝 Хорошая игра!',again:'🔁 Ещё одну?',bye:'👋 Пока!'},
 en:{c:['Hello','Game','Praise','Feelings','Bye'],hi:'👋 Hi!',salam:'🤝 Assalamu alaikum!',luck:'🍀 Good luck!',gl:'😊 Have a good game!',think:'🤔 Thinking…',nice:'👍 Nice move!',oops:'🙈 My mistake',close:'😬 That was close!',wow:'🤩 Wow!',strong:'💪 You play strong',well:'👏 Well done!',respect:'🫡 Respect!',haha:'😂 Haha',sad:'😢 Too bad',phew:'😮‍💨 Phew, escaped',thx:'🙏 Thanks!',gg:'🤝 Good game!',again:'🔁 One more?',bye:'👋 Bye!'}};
const phrL=()=>PHR[S.lang]||(['uzc','kaa'].includes(S.lang)?PHR.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PHR.ru:PHR.en);
// a phrase travels as a short code ("p:gg"); every player sees it in their own language
const phrText=code=>code&&code.startsWith('p:')?(phrL()[code.slice(2)]||null):code;
let phrCat=0;
function renderPhrases(){const L=phrL();
 $('phrCat').innerHTML=PHR_CATS.map((c,i)=>`<button data-pc="${i}" class="${i===phrCat?'on':''}">${c[0]} ${L.c[i]}</button>`).join('')+`<button data-mute="1">${S.chatMute?'🔕':'🔔'}</button>`;
 $('phr').innerHTML=PHR_CATS[phrCat][1].map(k=>`<button data-ph="${k}">${L[k]}</button>`).join('')}
$('phrCat').onclick=e=>{const c=e.target.closest('[data-pc]');if(c){phrCat=+c.dataset.pc;renderPhrases();return}
 if(e.target.closest('[data-mute]')){S.chatMute=!S.chatMute;save();renderPhrases();toast(S.chatMute?'🔕':'🔔')}};
$('phr').onclick=e=>{const b=e.target.closest('[data-ph]');if(!b)return;const code='p:'+b.dataset.ph;say(phrText(code),true);
 if(typeof NET!=='undefined'&&NET.game){wsSend({type:'chat.sticker',code});return}
 task(3);if(!opp.bot&&!S.chatMute&&Math.random()<.5){const r=['p:thx','p:gl','p:nice','p:gg'];setTimeout(()=>say(phrText(r[Math.random()*4|0]),false),1100)}};
