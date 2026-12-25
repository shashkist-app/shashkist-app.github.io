// ---------- live lists: players online, live games, the "online" number on the home screen
// The open screen asks once with live:true. The server then sends only what changed (players.changed, watch.changed,
// online.count) until live.stop, another live list or the end of the connection; after a reconnect "hello" asks again.
// A server that does not know this answers without "live": then the list is asked again on a timer (poll).
// renew: a full copy once a minute. It also counts as the player being here, like the old timer did.
const LIVE={menu:{ask:'online.count',poll:30000},players:{ask:'players.online',poll:8000,renew:60000},watch:{ask:'watch.list',poll:5000,renew:60000}};
const LV={on:false,timer:null,ack:null,ackMs:8000};
const liveScreen=()=>{const s=document.querySelector('.scr.on')?.id.slice(2);return s==='watch'&&W.id?null:LIVE[s]||null};
const wsOpen=()=>!!NET.ws&&NET.ws.readyState===1;
/** Call after anything that may change what is on the screen; many calls in a row make one request. */
function liveAsk(){clearTimeout(LV.timer);LV.timer=setTimeout(liveNow,0)}
function liveNow(){clearTimeout(LV.timer);clearTimeout(LV.ack);const k=document.hidden?null:liveScreen();
 if(!k){if(LV.on&&wsOpen())NET.ws.send('{"type":"live.stop"}');LV.on=false;return}
 if(!wsOpen())return; // "hello" asks when the connection is back
 const ws=NET.ws;ws.send(JSON.stringify({type:k.ask,live:true}));
 // no answer: the connection is dead although the browser still calls it open, so take a new one
 LV.ack=setTimeout(()=>{if(NET.ws!==ws)return;NET.ws=null;try{ws.close()}catch(_){}connectWs()},LV.ackMs)}
/** A full list arrived. */
function liveGot(m){const k=liveScreen();
 if(!k||k.ask!==m.type){if(m.live&&!k){LV.on=true;liveAsk()}return} // the screen was left before the answer came
 clearTimeout(LV.ack);clearTimeout(LV.timer);LV.on=!!m.live;const ms=m.live?k.renew:k.poll;if(ms)LV.timer=setTimeout(liveNow,ms)}
/** Rows with the changes applied. */
function liveMerge(rows,m){const by=new Map(rows.map(r=>[r.id,r]));m.gone.forEach(id=>by.delete(id));m.set.forEach(r=>by.set(r.id,r));return[...by.values()]}
// a row must not move away under a finger that is already pressing it: the list is drawn when the finger is lifted
const PRESS={on:false,draw:null};
function liveDraw(draw){if(PRESS.on)PRESS.draw=draw;else draw()}
document.addEventListener('pointerdown',()=>{PRESS.on=true},true);
['pointerup','pointercancel'].forEach(e=>document.addEventListener(e,()=>setTimeout(()=>{PRESS.on=false;const f=PRESS.draw;PRESS.draw=null;if(f)f()},50),true));
handle('hello',()=>{LV.on=false;liveAsk()});
document.addEventListener('visibilitychange',liveAsk);
const _shLive=show;show=function(id){const r=_shLive(id);liveAsk();return r};
