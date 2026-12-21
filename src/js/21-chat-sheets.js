// ------------------------------------------------------------ bottom sheets for emotes/stickers and phrases
const sheets=['emoBar','phrBox'],closeSheets=()=>sheets.forEach(k=>$(k).hidden=true);
const toggleSheet=k=>{const open=$(k).hidden;closeSheets();$(k).hidden=!open};
$('emoB').onclick=e=>{e.stopPropagation();toggleSheet('emoBar')};
$('phrB').onclick=e=>{e.stopPropagation();toggleSheet('phrBox')};
// a pick closes the sheet; a tap anywhere else closes it too (category tabs keep it open)
// the two sheets share a switch at the top: Phrases | Stickers
document.addEventListener('click',e=>{const sg=e.target.closest('[data-seg]');if(sg){e.stopPropagation();closeSheets();$(sg.dataset.seg==='phr'?'phrBox':'emoBar').hidden=false;return}},true);
document.addEventListener('click',e=>{if(e.target.closest('#phrCat,#stkTabs'))return;
 if(e.target.closest('#emoBar [data-emo],#stk [data-s],#phrBox [data-ph]')){setTimeout(closeSheets,0);return}
 if(!e.target.closest('.sheet'))closeSheets()});
// emoji-only chat lines stay big, text lines stay small
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('m')){const tx=n.firstChild?.textContent||'';if(!/[\p{L}\p{N}]/u.test(tx))n.classList.add('emo')}}))).observe($('msgs'),{childList:true});
const _sh5=show;show=function(id){closeSheets();return _sh5(id)};
