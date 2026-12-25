const $=i=>document.getElementById(i);
const tg=window.Telegram?.WebApp;
// the letter in a round avatar: skips emoji and signs, turns fancy letters (𝓐, 𝔃) into plain ones, never cuts a character in half
const initialOf=n=>{const s=String(n||'').normalize('NFKC');return([...s.replace(/^[^\p{L}\p{N}]+/u,'')][0]||[...s.trim()][0]||'?').toUpperCase()};
