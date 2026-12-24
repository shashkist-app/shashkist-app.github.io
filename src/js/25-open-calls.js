// ------------------------------------------------------------ "X is looking for a game" for idle players
const CL={uz:['o\'yin qidiryapti','Hozir o\'ynaysizmi?','Qo\'shilish','Keyinroq','Kimdir sizdan oldin qo\'shildi'],
 ru:['ищет соперника','Сыграете сейчас?','Играть','Позже','Кто-то успел раньше'],
 en:['is looking for a game','Play now?','Join','Later','Someone joined first']};
const cl=i=>(CL[S.lang]||(S.lang==='uzc'?deep(CL.uz,cyrS):S.lang==='kaa'?CL.uz:['kk','ky','tg','tk','az'].includes(S.lang)?CL.ru:CL.en))[i];
let callOpen=0;
handle('mm.call',m=>{if(NET.game&&!over)return true;const f=m.from,id=++callOpen;try{sfx.ping()}catch(_){}vib('n','success');
  dialog('🎮',(f.flag||'')+' '+f.name+' · ⭐ '+f.rating,`<p class="mut">${cl(0)}. ${cl(1)}</p>`,
   [[cl(3),()=>{}],[cl(2),()=>wsSend({type:'mm.call.accept',from:f.id}),1]]);
  setTimeout(()=>{if(callOpen===id&&$('dlg').classList.contains('on')&&$('dT').textContent.includes(f.name))$('dlg').classList.remove('on')},(m.ttlSeconds||25)*1000);return true});
handle('mm.call.gone',()=>{toastG('⌛ '+cl(4));return true});
