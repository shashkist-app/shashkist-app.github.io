// ------------------------------------------------------------ chat bubble next to the sender's name (always visible)
const _say=say;say=function(s,me){_say(s,me);const pl=$(me?'pMe':'pOpp');if(!pl)return;
 pl.querySelector('.bub')?.remove();const b=document.createElement('div');b.className='bub';b.textContent=String(s);
 if(!/[\p{L}\p{N}]/u.test(String(s)))b.classList.add('emo');pl.append(b);
 setTimeout(()=>b.classList.add('out'),3600);setTimeout(()=>b.remove(),4100)};
