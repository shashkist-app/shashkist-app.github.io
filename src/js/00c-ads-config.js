// ---------- AdsGram setup. Each block id belongs to an AdsGram "platform" whose app URL must be exactly the Mini App's
// address (https://shashkist.games). The old block 66317 was made for another address, so AdsGram refuses it here.
// To switch ads on: create a platform for https://shashkist.games in the AdsGram cabinet, add a "Reward" and an
// "Interstitial" block, and put their ids below. Empty = that kind of ad is off and its button is hidden.
const ADS_CFG={reward:'',inter:''};
const ADS_STATE={off:false};
function adsReady(blockId){return !!(blockId&&!ADS_STATE.off&&window.Adsgram)}
// Shows one ad. Resolves true only when it was watched to the end; never rejects, so no raw SDK error reaches the
// player. A setup error (wrong platform address, unknown block) switches ads off until the app is opened again.
function adsShow(blockId){return new Promise(res=>{if(!adsReady(blockId))return res(false);
 let ctl;try{ctl=window.Adsgram.init({blockId})}catch(e){ADS_STATE.off=true;console.warn('AdsGram',e);return res(false)}
 Promise.resolve().then(()=>ctl.show()).then(r=>res(!!(r&&r.done)),e=>{const d=String(e&&(e.description||e.message)||e||'');
  if(/platform|block ?id|app url|not found|invalid|unknown/i.test(d))ADS_STATE.off=true;console.warn('AdsGram',d);res(false)})})}
