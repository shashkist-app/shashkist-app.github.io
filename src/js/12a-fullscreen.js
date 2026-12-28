// ---------- full screen in Telegram on phones (Bot API 8.0+)
// Without it Telegram keeps its header above the page and, on Android, the system bars around it.
// BotFather's launch mode is not enough: the game is also opened from buttons in bot messages, so the page asks itself.
// Older Telegram versions and computers stay as they were. The insets are used in css/29-fullscreen.css.
(function(){
 if(!tg)return;
 const mark=()=>document.documentElement.classList.toggle('fs',tg.isFullscreen===true);
 try{
  tg.onEvent?.('fullscreenChanged',mark);mark(); // BotFather may have opened the page in full screen already
  if(['android','ios'].includes(tg.platform)&&tg.isVersionAtLeast?.('8.0')===true&&tg.isFullscreen!==true)tg.requestFullscreen();
 }catch(e){}
})();
