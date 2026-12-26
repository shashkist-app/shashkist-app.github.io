// ------------------------------------------------------------ rematch with the same opponent (online)
const RM={uz:['Revansh taklifi','yana o\'ynashni taklif qilyapti','Qabul','Rad etish','Revansh taklifi yuborildi','Raqib revanshni rad etdi','Raqib javob bermadi','Raqib band yoki chiqib ketgan'],
 ru:['Реванш','предлагает сыграть ещё','Принять','Отклонить','Предложение реванша отправлено','Соперник отказался от реванша','Соперник не ответил','Соперник занят или вышел'],
 en:['Rematch','wants to play again','Accept','Decline','Rematch offer sent','Opponent declined the rematch','No answer from opponent','Opponent is busy or left']};
const rm=i=>(RM[S.lang]||(S.lang==='uzc'?deep(RM.uz,cyrS):S.lang==='kaa'?RM.uz:['kk','ky','tg','tk','az'].includes(S.lang)?RM.ru:RM.en))[i];
handle('rematch.incoming',m=>{vib('n','success');dialog('🔁',rm(0),`<p class="mut">${esc(noTag(m.from.name))} · ⭐ ${m.from.rating} — ${rm(1)}</p>`,[[rm(3),()=>wsSend({type:'rematch.answer',id:m.id,accept:false})],[rm(2),()=>wsSend({type:'rematch.answer',id:m.id,accept:true}),1]]);return true});
handle('rematch.sent',()=>{toastG('🔁 '+rm(4));return true});
handle('rematch.declined',()=>{toastG('😅 '+rm(5));return true});
handle('rematch.expired',()=>{toastG('⌛ '+rm(6));return true});
handle('rematch.failed',m=>{$('dlg').classList.remove('on');toastG('⚠️ '+(m.code==='BUSY'?rm(7):rm(6)));return true});
