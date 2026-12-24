// Website sign-in (outside Telegram) with the official Telegram Login Widget.
// Telegram signs the user data; the server checks it (/api/auth/widget), so it is the same account as in the Mini App.
// The bot's domain must be set in BotFather: /setdomain -> shashkist.games
(function(){
 if(IN_TG||!API_URL||NET.booting)return;
 const BOT='ShashkistGameBot';
 const TXT={uz:'Reyting, tangalar va onlayn o\'yin uchun Telegram orqali kiring',ru:'Войдите через Telegram — рейтинг, монеты и онлайн-игра',en:'Sign in with Telegram for rating, coins and online play'};
 const note=$('protoNote');if(!note)return;
 const box=document.createElement('div');box.id='webLogin';box.className='web-login';
 const p=document.createElement('p');p.className='mut';p.textContent=TXT[S.lang]||(S.lang==='uzc'?deep(TXT.uz,cyrS):TXT.uz);box.appendChild(p);
 window.onTelegramAuth=function(user){
  const start=new URLSearchParams(location.search).get('start');
  const w=Object.assign({},user,{lang:(navigator.language||'en').slice(0,2).toLowerCase()},start?{start}:{});
  try{localStorage.setItem('shk_web',JSON.stringify(w))}catch(e){}
  location.reload();
 };
 const sc=document.createElement('script');sc.async=true;sc.src='https://telegram.org/js/telegram-widget.js?22';
 sc.setAttribute('data-telegram-login',BOT);sc.setAttribute('data-size','large');sc.setAttribute('data-radius','12');
 sc.setAttribute('data-onauth','onTelegramAuth(user)');sc.setAttribute('data-request-access','write');
 box.appendChild(sc);note.after(box);
})();
