// ------------------------------------------------------------ feedback decision arrives live
const FBS={uz:{ACCEPTED:'✅ Taklifingiz qabul qilindi',REJECTED:'Taklifingiz ko\'rib chiqildi',DONE:'🎉 Taklifingiz bajarildi'},
 ru:{ACCEPTED:'✅ Ваше предложение принято',REJECTED:'Ваше предложение рассмотрено',DONE:'🎉 Ваше предложение выполнено'},
 en:{ACCEPTED:'✅ Your suggestion was accepted',REJECTED:'Your suggestion was reviewed',DONE:'🎉 Your suggestion is done'}};
handle('feedback.status',m=>{const L_=FBS[S.lang]||(S.lang==='uzc'?deep(FBS.uz,cyrS):S.lang==='kaa'?FBS.uz:['kk','ky','tg','tk','az'].includes(S.lang)?FBS.ru:FBS.en);
 if(L_[m.status])toastG(L_[m.status]+' · #'+m.id);netFeedback();return true});
