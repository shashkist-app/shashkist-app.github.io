// ---------- search screen v2: mode chip, your avatar in the radar, stat tiles, a tip, cancel at the bottom
const SV2={uz:{rated:"Reyting o'yini",classic:"Klassik",blitz:"Tezkor",wait:"Kutilyapti",you:"Reytingingiz",range:"Oraliq",tipT:"Maslahat",hint:"Qidiruvni to'xtatib bosh menyuga qaytasiz",
  tips:["Urish majburiy — ko'p urishni oldindan ko'ring.","Damka butun diagonal bo'ylab yuradi.","Markazni egallash ko'pincha ustunlik beradi.","Orqa qatorni erta bo'shatmang — raqib damka bo'lib oladi."]},
 ru:{rated:"Рейтинговая игра",classic:"Классика",blitz:"Быстрая",wait:"Ожидание",you:"Ваш рейтинг",range:"Диапазон",tipT:"Совет",hint:"Поиск остановится, вы вернётесь в меню",
  tips:["Бить обязательно — просчитывайте серии взятий заранее.","Дамка ходит по всей диагонали.","Захват центра часто даёт преимущество.","Не оголяйте последний ряд рано — соперник проведёт дамку."]},
 en:{rated:"Rated game",classic:"Classic",blitz:"Blitz",wait:"Waiting",you:"Your rating",range:"Range",tipT:"Tip",hint:"Stops the search and returns to the menu",
  tips:["Capturing is mandatory — look ahead for multi-jumps.","A king moves along the whole diagonal.","Holding the centre often gives the edge.","Don't empty your back row early — the opponent will crown."]}};
const sv2=k=>{const l=S.lang;if(SV2[l])return SV2[l][k];const c=x=>Array.isArray(x)?x.map(cyr):cyr(x);if(l==='uzc')return c(SV2.uz[k]);if(l==='kaa')return SV2.uz[k];
 return (['kk','ky','tg','tk','az'].includes(l)?SV2.ru:SV2.en)[k]};
function searchV2(){
 const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
 set('sModeT',sv2('rated')+' · '+sv2(NET.blitz?'blitz':'classic'));set('sWaitT',sv2('wait'));
 set('sRt',S.rating);set('sRtT',sv2('you'));set('sRngT',sv2('range'));set('sTipT',sv2('tipT'));set('sHint',sv2('hint'));
 const tp=sv2('tips');set('sTip',tp[Math.random()*tp.length|0]);
 // the server does not send an online count yet ("—"): hide that tile instead of showing a dash
 const o=$('onl')?.textContent.trim();$('sOnl').hidden=!o||o==='—';
 avatarInto($('sAv'),NET.on?(window.Telegram?.WebApp?.initDataUnsafe?.user?.photo_url||S.photo):null,S.name)}
const _shSV2=show;show=function(id){const r=_shSV2(id);if(id==='search')searchV2();return r};
const _ssSV2=startSearch;startSearch=function(){const r=_ssSV2();if($('s-search').classList.contains('on'))searchV2();return r};
Object.assign(window.__shkTest||{},{searchV2,rating:()=>S.rating}); // test hook
