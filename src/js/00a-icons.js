// ---------- gold line icons: SVG instead of emoji for the app's own controls (game bar, bottom nav, home banner)
// Stroke colour comes from CSS (svg.gi uses the gold gradient #giG; svg.gi.r the rose one #giR, both in the page template).
const GI={
 home:'<path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>',
 smile:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.2c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2M9.2 9.6v.8M14.8 9.6v.8"/>',
 chat:'<path d="M4 6.5C4 5.1 5.1 4 6.5 4h11C18.9 4 20 5.1 20 6.5v8c0 1.4-1.1 2.5-2.5 2.5H10l-4.5 3.5V17C4.7 17 4 16.3 4 15.5z"/><path d="M8.5 9h7M8.5 12.5h4.5"/>',
 snd:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
 mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
 hand:'<path d="M2.5 10.5L6 7l3 1 3-1.5 3.5 1L18 7l3.5 3.5"/><path d="M6 7l-3.5 3.5 6.8 6.8c.6.6 1.6.6 2.2 0s.6-1.6 0-2.2"/><path d="M9.3 17.3c.6.6 1.6.6 2.2 0l.3-.3c.6.6 1.6.6 2.2 0s.6-1.6 0-2.2l.4.4c.6.6 1.6.6 2.2 0s.6-1.6 0-2.2L12 8.5l-2.4 1.8c-.8.6-1.9.4-2.4-.4"/><path d="M16.6 13l1.9-2 3-.5"/>',
 flag:'<path d="M5.5 21V4"/><path d="M5.5 4.5c4-2 6.5 2 11 0v8.5c-4.5 2-7-2-11 0"/>',
 clock:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M10 3h4"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 swords:'<path d="M14.5 17.5L4 7V4h3l10.5 10.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5L17 4h3v3l-2.5 2.5M5 14l4 4M7 17l-3 3M3 19l2 2"/>',
 trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5c0 3 1.3 4.6 3.4 5M16.5 6h3c0 3-1.3 4.6-3.4 5M12 13.5V17M8.5 20.5h7l-.8-3.5H9.3z"/>',
 gift:'<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v7.5h14v-7.5M12 8.5V20M12 8.5C10.5 5 7 4.5 7 6.8 7 8.5 12 8.5 12 8.5zM12 8.5c1.5-3.5 5-4 5-1.7 0 1.7-5 1.7-5 1.7z"/>',
 brush:'<path d="M14.5 4.5l5 5-7.5 7.5-5-5z"/><path d="M7 12l-1.8 1.8c-1 1-1 2.4-.4 3.6-.9.9-1.6 1.6-2.3 2.1 2.5.4 4.6-.1 6-1.5L10 16.5"/><path d="M17 7l2.5-2.5"/>',
 arena:'<path d="M3 9.5c0-2 4-3.5 9-3.5s9 1.5 9 3.5v6c0 2-4 3.5-9 3.5s-9-1.5-9-3.5z"/><path d="M3 9.5c0 2 4 3.5 9 3.5s9-1.5 9-3.5M8 12.7V19M16 12.7V19M12 3v3M12 3l3 1-3 1"/>',
 medal:'<circle cx="12" cy="15" r="5.5"/><path d="M8.5 10.8L6 3.5h4l2 5 2-5h4l-2.5 7.3"/><path d="M12 12.8v4.4"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/>',
 star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
 flame:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8.3.5 1.8 1.6 2.8 2.6 3.2C11.8 6.6 13 4.4 15 3c-.3 2.8 3.5 6 3.5 11.2 0 3.9-2.7 6.8-6.5 6.8z"/>',
 gem:'<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9.5 4L8 9l4 11 4-11-1.5-5"/>',
 pad:'<path d="M7 7.5h10a4.5 4.5 0 0 1 4.3 5.8l-1 3.3a2.6 2.6 0 0 1-4.5.9L14 15.5h-4l-1.8 2a2.6 2.6 0 0 1-4.5-.9l-1-3.3A4.5 4.5 0 0 1 7 7.5z"/><path d="M7.5 10.5v3M6 12h3M15.5 11.2v.1M17.5 13v.1"/>',
 bag:'<path d="M5 8h14l-1 12.5H6z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
 check:'<circle cx="12" cy="12" r="8.5"/><path d="M8.3 12.3l2.5 2.5 5-5.3"/>',
 send:'<path d="M21 3.5L3.5 10.5l7 3 3 7z"/><path d="M21 3.5l-10.5 10"/>',
 group:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.9.2 5 2.6 5 5.8"/>',
 tv:'<rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M8 21h8M8.5 2.5L12 6l3.5-3.5M10.5 10v5l4-2.5z"/>',
 chart:'<path d="M4 20.5h16M7 17v-5M12 17V7M17 17v-8"/>',
 signal:'<path d="M12 13v8M8.5 9.5a5 5 0 0 1 7 0M5.5 6.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="12.5" r=".8"/>',
 replay:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
 hourglass:'<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4 4.5 5.5 4.5 8.5S7.5 16.5 7.5 20.5M16.5 3.5c0 4-4.5 5.5-4.5 8.5s4.5 4.5 4.5 8.5"/>',
 globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.3 3.3 5 3.3 8.5s-1 6.2-3.3 8.5c-2.3-2.3-3.3-5-3.3-8.5s1-6.2 3.3-8.5z"/>',
 sad:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 16c.9-1.3 2.1-2 3.5-2s2.6.7 3.5 2M9.2 9.6v.8M14.8 9.6v.8"/>',
 play:'<path d="M8 5.5v13l10.5-6.5z"/>',
 copy:'<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6A2 2 0 0 0 13.5 4H6A2 2 0 0 0 4 6v7.5a2 2 0 0 0 2 2h2.5"/>',
 user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c0-4 3.4-7 7.5-7s7.5 3 7.5 7"/>'};
const gi=(n,red)=>`<svg class="gi${red?' r':''}" viewBox="0 0 24 24" aria-hidden="true">${GI[n]||''}</svg>`;
// medal in gold / silver / bronze for places 1-3
const MEDC=['#f0cf7c','#d9dde6','#d99a62'];
const gmed=i=>`<svg class="gi" style="stroke:${MEDC[i]}" viewBox="0 0 24 24" aria-hidden="true">${GI.medal}</svg>`;
// dialog header emoji -> icon (dialog() in 11-game-end-ads.js)
const DICO={'🏆':'trophy','🤝':'hand','🏳':'flag','⏱':'clock','🪙':'coin','📡':'signal','🎮':'pad','🔁':'replay','⚔️':'swords','⏳':'hourglass','🌐':'globe','📺':'tv','😔':'sad','🎁':'gift'};
const gm=(n,red)=>`<span class="gm${red?' red':''}">${gi(n,red)}</span>`; // icon in a gold medallion
document.querySelectorAll('[data-gi]').forEach(e=>e.insertAdjacentHTML('afterbegin',e.classList.contains('gb')||e.classList.contains('gbtn')?gi(e.dataset.gi,e.dataset.red):gm(e.dataset.gi,e.dataset.red)));
document.querySelectorAll('[data-gi0]').forEach(e=>e.innerHTML=gi(e.dataset.gi0));
document.querySelectorAll('[data-med]').forEach(e=>e.innerHTML=gmed(+e.dataset.med));
