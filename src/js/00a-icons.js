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
 user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c0-4 3.4-7 7.5-7s7.5 3 7.5 7"/>'};
const gi=(n,red)=>`<svg class="gi${red?' r':''}" viewBox="0 0 24 24" aria-hidden="true">${GI[n]||''}</svg>`;
const gm=(n,red)=>`<span class="gm${red?' red':''}">${gi(n,red)}</span>`; // icon in a gold medallion
document.querySelectorAll('[data-gi]').forEach(e=>e.insertAdjacentHTML('afterbegin',e.classList.contains('gb')?gi(e.dataset.gi,e.dataset.red):gm(e.dataset.gi,e.dataset.red)));
