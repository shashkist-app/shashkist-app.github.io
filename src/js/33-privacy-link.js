// ---------- privacy policy link at the bottom of the profile (opens outside the game, which keeps running)
{const PV={uz:'🔒 Maxfiylik siyosati',ru:'🔒 Политика конфиденциальности',en:'🔒 Privacy policy'};
 const url=()=>new URL('privacy.html',location.href).href;
 const _shPv=show;show=function(id){const r=_shPv(id);if(id==='profile'&&!$('pvLink')){
  const b=document.createElement('button');b.id='pvLink';b.className='mut';b.style.cssText='background:none;margin:14px auto 4px;display:block;font-size:13px;text-decoration:underline';
  b.textContent=PV[S.lang]||(['kk','ky','tg','tk','az'].includes(S.lang)?PV.ru:S.lang==='uzc'?deep(PV.uz,cyrS):S.lang==='kaa'?PV.uz:PV.en);
  b.onclick=()=>{try{tg?.openLink?tg.openLink(url()):open(url(),'_blank')}catch(_){open(url(),'_blank')}};
  $('s-profile').append(b)}return r}}
