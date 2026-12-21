// ---------- state
let S;try{S=JSON.parse(localStorage.getItem('shashka2')||'null')}catch(e){}
if(!S){const u=tg?.initDataUnsafe?.user,lc=(u?.language_code||navigator.language||'uz').slice(0,2);
 S={name:u?.first_name||'Mehmon',tag:1000+Math.random()*9000|0,rating:1200,w:0,l:0,d:0,streak:0,hist:[],coins:100,lang:L[lc]?lc:'uz',skin:0,owned:[0],day:'',tasks:{d:'',v:[0,0,0,0],got:[0,0,0,0]},invN:0,snd:1,games:0}}
S.ownS??=[0];S.efx??=0;S.ownE??=[0];S.pskin??=0;S.crown??=0;S.ownP??=[0];S.ownC??=[0];S.xp??=0;S.ls??=0;S.maxStreak??=0;S.bought??=0;
const save=()=>{try{localStorage.setItem('shashka2',JSON.stringify(S))}catch(e){}};
const t=k=>L[S.lang][k];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
if(S.tasks.d!==today())S.tasks={d:today(),v:[0,0,0,0],got:[0,0,0,0]};
const TGOAL=[1,3,5,1],TREW=[60,40,40,20];
const PIECES=[
 {n:{uz:'Klassik',ru:'Классика'},p:0,wA:'#fbf6ea',wB:'#ddd0b4',wE:'#b9a986',wk:'#a07a1a',bA:'#5a5a5a',bB:'#1d1d1d',bE:'#000',bk:'#e9b356'},
 {n:{uz:'Marmar',ru:'Мрамор'},p:250,wA:'#ffffff',wB:'#cfd3da',wE:'#9aa1ad',wk:'#6b7280',bA:'#4a4f5c',bB:'#20232b',bE:'#0d0f14',bk:'#cfd3da'},
 {n:{uz:"Yog'och",ru:'Дерево'},p:350,wA:'#f1d3a3',wB:'#c99a5b',wE:'#8a6233',wk:'#5a3a17',bA:'#8a5a34',bB:'#4a2c15',bE:'#2a170a',bk:'#f1d3a3'},
 {n:{uz:'Yoqut va sapfir',ru:'Рубин и сапфир'},p:400,wA:'#ff9a8a',wB:'#c0392b',wE:'#7d1f16',wk:'#ffe08a',bA:'#8fb3ff',bB:'#2c4fa8',bE:'#172c63',bk:'#ffe08a'},
 {n:{uz:'Zumrad',ru:'Изумруд'},p:600,wA:'#effff6',wB:'#a7e3c2',wE:'#5fa983',wk:'#1f6b4f',bA:'#34a87d',bB:'#0f4d38',bE:'#062a1e',bk:'#effff6'},
 {n:{uz:'Oltin va kumush (Premium)',ru:'Золото и серебро (Premium)'},p:-1,wA:'#fff4c2',wB:'#e3b73f',wE:'#9a7414',wk:'#5a3d00',bA:'#eef1f6',bB:'#9aa3b2',bE:'#5f6776',bk:'#2b3140'},
 {n:{uz:'Shokolad',ru:'Шоколад'},p:300,wA:'#fff1dc',wB:'#e8c9a0',wE:'#b08a5c',wk:'#6b3e1c',bA:'#8a5a3c',bB:'#4b2a17',bE:'#2a160a',bk:'#f3d2a8'},
 {n:{uz:'Muz va olov',ru:'Лёд и пламя'},p:700,wA:'#f2fbff',wB:'#9fd6ee',wE:'#4f98b8',wk:'#1d5a77',bA:'#ffb07a',bB:'#d1491f',bE:'#7c230b',bk:'#fff0c2'},
 {n:{uz:'Kosmos',ru:'Космос'},p:900,wA:'#e8e6ff',wB:'#a79cf0',wE:'#6a5cc4',wk:'#2b2170',bA:'#4a3f8f',bB:'#1b1640',bE:'#0b0920',bk:'#c9c2ff'},
 {n:{uz:'Paxta va choynak',ru:'Хлопок и чайник'},p:800,wA:'#ffffff',wB:'#e9eef5',wE:'#b7c2d1',wk:'#2f6db3',bA:'#3d84d6',bB:'#1d4f8f',bE:'#0f2d55',bk:'#ffffff'}];
const CROWNS=[{c:'♛',p:0,n:{uz:'Klassik toj',ru:'Классическая корона'}},{c:'👑',p:150,n:{uz:'Oltin toj',ru:'Золотая корона'}},{c:'⭐',p:200,n:{uz:'Yulduz',ru:'Звезда'}},{c:'💎',p:400,n:{uz:'Olmos',ru:'Алмаз'}},{c:'🦁',p:500,n:{uz:'Sher',ru:'Лев'}},{c:'🔥',p:-1,n:{uz:'Olov (Premium)',ru:'Огонь (Premium)'}},{c:'🌙',p:250,n:{uz:'Oy',ru:'Луна'}},{c:'⚡',p:300,n:{uz:'Chaqmoq',ru:'Молния'}},{c:'🎩',p:350,n:{uz:'Shlyapa',ru:'Цилиндр'}},{c:'🐉',p:800,n:{uz:'Ajdar',ru:'Дракон'}},{c:'🏆',p:1000,n:{uz:'Kubok',ru:'Кубок'}}];
const STKP=[{n:{uz:'Asosiy',ru:'Основной'},p:0,l:['😎','🔥','👏','😂','🤔','😱','👋','🙏','💪']},{n:{uz:'Hayvonlar',ru:'Звери'},p:200,l:['🐯','🦊','🐼','🐸','🦁','🐵','🐶','🐱']},{n:{uz:'Sport',ru:'Спорт'},p:250,l:['⚽','🏆','🥇','💯','🎯','🏁']},{n:{uz:'Choyxona',ru:'Чайхана'},p:300,l:['🍵','🫖','🍉','🥟','🍞','🍇']},{n:{uz:'Ishq va do\'stlik',ru:'Дружба'},p:200,l:['❤️','🤝','🥳','🙈','😘','🌹']},{n:{uz:'Premium',ru:'Premium'},p:-1,l:['👑','💎','🚀','🌟','🦄','🎉']},{n:{uz:'Qish',ru:'Зима',en:'Winter'},p:200,nw:1,l:['⛄','❄️','🎄','🎁','🧣','🎅']},{n:{uz:'Mazza',ru:'Угар',en:'Fun'},p:200,nw:1,l:['🤯','🥶','🤡','😈','🤣','🙀']},{n:{uz:'Jang',ru:'Битва',en:'Battle'},p:250,nw:1,l:['⚔️','🛡️','💥','🎖️','🏹','🐉']}]; // must match the server's chat/Stickers.java
const EFX=[{n:{uz:'Konfetti',ru:'Конфетти'},p:0,e:null,i:'🎊'},{n:{uz:'Yulduzlar',ru:'Звёзды'},p:300,e:['⭐','✨','🌟'],i:'⭐'},{n:{uz:'Yuraklar',ru:'Сердца'},p:300,e:['❤️','💖','💕'],i:'💖'},{n:{uz:'Tangalar yomg\'iri',ru:'Дождь монет'},p:500,e:['🪙','💰'],i:'🪙'},{n:{uz:'Mushaklar',ru:'Фейерверк'},p:600,e:['🎆','🎇','✨'],i:'🎆'},{n:{uz:'Toj yomg\'iri (Premium)',ru:'Дождь корон (Premium)'},p:-1,e:['👑','💎'],i:'👑'}];
const STABS={uz:['Taxtalar','Toshlar','Tojlar','Stikerlar','Effektlar'],ru:['Доски','Шашки','Короны','Стикеры','Эффекты'],tg:['Тахтаҳо','Сангҳо','Тоҷҳо','Стикерҳо','Эффектҳо'],ky:['Тактайлар','Таштар','Таажылар','Стикерлер','Эффекттер'],en:['Boards','Pieces','Crowns','Stickers','Effects']};
const nm=o=>o[S.lang]||(S.lang==='uzc'?cyr(o.uz):S.lang==='kaa'?o.uz:o.ru);let stab=0;
const pieceHtml=(w,king)=>`<div class="p ${w?'w':'b'}">${king?`<span class="cr">${CROWNS[S.crown].c}</span>`:''}</div>`;
const SKINS=[{lt:'#ecdcbd',dk:'#8a5b3b',fr:'#4b2f1f',p:0},{lt:'#d7eadf',dk:'#1f6b4f',fr:'#0e3a2b',p:300},{lt:'#eaf4fb',dk:'#5b8db0',fr:'#2b4d66',p:500},{lt:'#6b7390',dk:'#353b52',fr:'#151926',p:800},{lt:'#f3e7c8',dk:'#b08a45',fr:'#6e4c0c',p:-1},{lt:'#eceae6',dk:'#7d8794',fr:'#3e4652',p:450},{lt:'#f3e3c3',dk:'#c58b4f',fr:'#7a4d23',p:550},{lt:'#d8ecf2',dk:'#2f7f96',fr:'#174552',p:650},{lt:'#f6e3e9',dk:'#a8687e',fr:'#6b3346',p:700},{lt:'#6a6194',dk:'#352f57',fr:'#120f24',p:1000}];
const BNAMES={uz:['Marmar','Sahro','Okean','Sakura','Kosmos'],ru:['Мрамор','Пустыня','Океан','Сакура','Космос'],en:['Marble','Desert','Ocean','Sakura','Space']};
const NAMES=[['Jasur','🇺🇿'],['Dilnoza','🇺🇿'],['Алексей','🇷🇺'],['Madina','🇺🇿'],['Фирӯз','🇹🇯'],['Нурлан','🇰🇿'],['Айбек','🇰🇬'],['Kamola','🇺🇿'],['Дмитрий','🇷🇺'],['Сомон','🇹🇯']];
const LN=[['Bekzod','🇺🇿'],['Jasur','🇺🇿'],['Dilnoza','🇺🇿'],['Otabek','🇺🇿'],['Madina','🇺🇿'],['Sardor','🇺🇿'],['Kamola','🇺🇿'],['Aziz','🇺🇿'],['Shahzod','🇺🇿'],['Nodira','🇺🇿'],['Алексей','🇷🇺'],['Дмитрий','🇷🇺'],['Иван','🇷🇺'],['Мария','🇷🇺'],['Фирӯз','🇹🇯'],['Сомон','🇹🇯'],['Меҳрона','🇹🇯'],['Айбек','🇰🇬'],['Нурлан','🇰🇿'],['Асель','🇰🇬']];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const LEAD=Array.from({length:100},(_,i)=>{const n=LN[rnd()*LN.length|0];return[n[0]+'#'+(1000+rnd()*9000|0),n[1],Math.round(2150-i*9.5-rnd()*8)]});
const MY_STK=['😎','🔥','👏','😂','🤔','😱','👋','🙏','💪'],OPP_STK=['🐯','😤','🙃','😴','🫡','🎯','🥲','🤝','⚡'];
const league=r=>t('leagues')[r<1300?0:r<1500?1:r<1700?2:3];
