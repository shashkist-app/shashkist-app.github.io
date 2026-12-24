// ------------------------------------------------------------ quick phrases: 48 in 6 groups
// A phrase travels as a short code ("p:gg") and every player reads it in their own language.
// The server accepts only the codes it knows (GameService.PHRASES), so add a phrase there too.
const PHR_CATS=[['hi','salam','luck','gl','howru','evening','morning','letsgo'],['think','nice','oops','close','wait','myturn','king','hurry'],
 ['wow','strong','well','respect','smart','champ','master','beauty'],['gotcha','surprise','trap','tea','sleep','turtle','missed','notover'],
 ['haha','sad','phew','thx','argh','omg','unlucky','cool'],['gg','again','bye','youwon','revenge','friends','enjoyed','rest']];
const PHR={uz:{c:['Salom','O\'yin','Maqtov','Hazil','Hissiyot','Xayr'],
 hi:'👋 Salom!',salam:'🤝 Assalomu alaykum!',luck:'🍀 Omad!',gl:'😊 Yaxshi o\'yin tilayman!',howru:'🙌 Qalaysiz?',evening:'🌙 Xayrli kech!',morning:'☀️ Xayrli tong!',letsgo:'🔥 Qani, boshladik!',
 think:'🤔 O\'ylayapman…',nice:'👍 Zo\'r yurish!',oops:'🙈 Xato qildim',close:'😬 Yaqin keldi!',wait:'⏳ Shoshiltirmang',myturn:'🎯 Endi navbat meniki',king:'👑 Damka bo\'ldim!',hurry:'⚡ Tezroq yuring',
 wow:'🤩 Voy-bo\'!',strong:'💪 Kuchli o\'ynaysiz',well:'👏 Barakalla!',respect:'🫡 Hurmat!',smart:'🧠 Aqlli yurish!',champ:'🏆 Siz chempionsiz',master:'🎩 Usta ekansiz',beauty:'✨ Chiroyli!',
 gotcha:'😏 Ana xolos!',surprise:'😜 Bu yurishni kutmagandingiz-a?',trap:'🪤 Ehtiyot bo\'ling, tuzoq!',tea:'🍵 Choy ichib kelaymi?',sleep:'😴 Uxlab qoldingizmi?',turtle:'🐢 Toshbaqa ham tezroq yuradi',missed:'🫣 Ko\'rmay qoldingiz-ku!',notover:'🙃 Hali hammasi oldinda',
 haha:'😂 Ha-ha',sad:'😢 Afsus',phew:'😮‍💨 Uf, qutuldim',thx:'🙏 Rahmat!',argh:'😡 Eh, attang!',omg:'😱 Voy!',unlucky:'🥲 Omadim kelmadi',cool:'😎 Hammasi nazoratda',
 gg:'🤝 Yaxshi o\'yin bo\'ldi!',again:'🔁 Yana bittami?',bye:'👋 Xayr!',youwon:'🏳️ Bu safar siz yutdingiz',revenge:'😤 Qasos olaman!',friends:'🤗 Do\'st bo\'lamizmi?',enjoyed:'⭐ Siz bilan o\'ynash yoqdi',rest:'🌙 Yaxshi dam oling'},
 ru:{c:['Привет','Игра','Похвала','Шутки','Эмоции','Пока'],
 hi:'👋 Привет!',salam:'🤝 Ассалому алейкум!',luck:'🍀 Удачи!',gl:'😊 Хорошей игры!',howru:'🙌 Как дела?',evening:'🌙 Добрый вечер!',morning:'☀️ Доброе утро!',letsgo:'🔥 Поехали!',
 think:'🤔 Думаю…',nice:'👍 Отличный ход!',oops:'🙈 Ошибся',close:'😬 Было близко!',wait:'⏳ Не торопите',myturn:'🎯 Теперь мой ход',king:'👑 Я в дамках!',hurry:'⚡ Ходите быстрее',
 wow:'🤩 Ого!',strong:'💪 Сильно играете',well:'👏 Молодец!',respect:'🫡 Уважение!',smart:'🧠 Умный ход!',champ:'🏆 Вы чемпион',master:'🎩 Да вы мастер',beauty:'✨ Красиво!',
 gotcha:'😏 Вот так-то!',surprise:'😜 Не ожидали такого хода?',trap:'🪤 Осторожно, ловушка!',tea:'🍵 Сходить пока за чаем?',sleep:'😴 Вы уснули?',turtle:'🐢 Черепаха и то быстрее',missed:'🫣 Проглядели!',notover:'🙃 Ещё не вечер',
 haha:'😂 Ха-ха',sad:'😢 Жаль',phew:'😮‍💨 Фух, спасся',thx:'🙏 Спасибо!',argh:'😡 Эх, досада!',omg:'😱 Ой!',unlucky:'🥲 Не повезло',cool:'😎 Всё под контролем',
 gg:'🤝 Хорошая игра!',again:'🔁 Ещё одну?',bye:'👋 Пока!',youwon:'🏳️ В этот раз вы победили',revenge:'😤 Я отыграюсь!',friends:'🤗 Будем друзьями?',enjoyed:'⭐ Приятно было сыграть',rest:'🌙 Хорошего отдыха'},
 en:{c:['Hello','Game','Praise','Banter','Feelings','Bye'],
 hi:'👋 Hi!',salam:'🤝 Assalamu alaikum!',luck:'🍀 Good luck!',gl:'😊 Have a good game!',howru:'🙌 How are you?',evening:'🌙 Good evening!',morning:'☀️ Good morning!',letsgo:'🔥 Let\'s go!',
 think:'🤔 Thinking…',nice:'👍 Nice move!',oops:'🙈 My mistake',close:'😬 That was close!',wait:'⏳ Don\'t rush me',myturn:'🎯 My turn now',king:'👑 I got a king!',hurry:'⚡ Move faster',
 wow:'🤩 Wow!',strong:'💪 You play strong',well:'👏 Well done!',respect:'🫡 Respect!',smart:'🧠 Clever move!',champ:'🏆 You\'re a champion',master:'🎩 You\'re a master',beauty:'✨ Beautiful!',
 gotcha:'😏 Gotcha!',surprise:'😜 Didn\'t see that coming?',trap:'🪤 Careful, it\'s a trap!',tea:'🍵 Should I go make tea?',sleep:'😴 Did you fall asleep?',turtle:'🐢 A turtle would be faster',missed:'🫣 You missed that!',notover:'🙃 It\'s not over yet',
 haha:'😂 Haha',sad:'😢 Too bad',phew:'😮‍💨 Phew, escaped',thx:'🙏 Thanks!',argh:'😡 Argh!',omg:'😱 Oh no!',unlucky:'🥲 Bad luck',cool:'😎 All under control',
 gg:'🤝 Good game!',again:'🔁 One more?',bye:'👋 Bye!',youwon:'🏳️ You won this time',revenge:'😤 I\'ll get my revenge!',friends:'🤗 Shall we be friends?',enjoyed:'⭐ Enjoyed playing with you',rest:'🌙 Have a good rest'}};
const phrL=()=>PHR[S.lang]||(S.lang==='uzc'?deep(PHR.uz,cyrS):S.lang==='kaa'?PHR.uz:['kk','ky','tg','tk','az'].includes(S.lang)?PHR.ru:PHR.en);
const phrText=code=>code&&code.startsWith('p:')?(phrL()[code.slice(2)]||null):code;
let phrCat=0;
function renderPhrases(){const L=phrL();
 $('phrCat').innerHTML=PHR_CATS.map((c,i)=>`<button data-pc="${i}" class="${i===phrCat?'on':''}">${L.c[i]}</button>`).join('');
 $('phr').innerHTML=PHR_CATS[phrCat].map(k=>`<button data-ph="${k}">${L[k]}</button>`).join('');
 const rec=(S.phrRec||[]).filter(k=>L[k]).slice(0,3);$('phrRec').innerHTML=rec.map(k=>`<button data-ph="${k}">${L[k]}</button>`).join('');
 $('phrRecW').hidden=!rec.length}
$('phrCat').onclick=e=>{const c=e.target.closest('[data-pc]');if(c){phrCat=+c.dataset.pc;renderPhrases()}};
// one way to send a phrase: the sheet, the recent row and the quick chips under the chat all call this
function sendPhrase(k){const code='p:'+k;if(!phrL()[k])return;say(phrText(code),true);
 S.phrRec=[k,...(S.phrRec||[]).filter(x=>x!==k)].slice(0,6);save();
 if(typeof NET!=='undefined'&&NET.game){wsSend({type:'chat.sticker',code});return}
 task(3);if(!opp.bot&&!S.chatMute&&Math.random()<.5){const r=['thx','gl','nice','gg','haha','notover'];setTimeout(()=>say(phrText('p:'+r[Math.random()*r.length|0]),false),1100)}}
$('phrBox').addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(b)sendPhrase(b.dataset.ph)});
