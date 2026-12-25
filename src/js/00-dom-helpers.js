const $=i=>document.getElementById(i);
const tg=window.Telegram?.WebApp;
// the server sends "Ali#1234": the number is shown only in the player card, the own profile and the block list, where namesakes matter
const noTag=n=>String(n||'').replace(/#\d{1,4}$/,'');
// the letter in a round avatar: skips emoji and signs, turns fancy letters (𝓐, 𝔃) into plain ones, never cuts a character in half
const initialOf=n=>{const s=noTag(n).normalize('NFKC');return([...s.replace(/^[^\p{L}\p{N}]+/u,'')][0]||[...s.trim()][0]||'?').toUpperCase()};
