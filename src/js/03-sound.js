// ---------- sound (WebAudio)
let AC,MST;function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MST=AC.createDynamicsCompressor();MST.connect(AC.destination)}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
['pointerdown','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>{try{ac()}catch(e){}},{capture:true,passive:true}));
function buzz(p){try{navigator.vibrate?.(p)}catch(e){}}
function snd(f,d=.12,type='sine',v=.12,at=0){if(!S.snd)return;try{const a=ac(),o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.008);g.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(g).connect(MST);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function wood(freq=1900,v=.5,at=0,len=.06){if(!S.snd)return;try{const a=ac(),n=Math.floor(a.sampleRate*len),b=a.createBuffer(1,n,a.sampleRate),dd=b.getChannelData(0);for(let i=0;i<n;i++)dd[i]=(Math.random()*2-1)*Math.pow(1-i/n,6);
 const src=a.createBufferSource(),bp=a.createBiquadFilter(),g=a.createGain(),t0=a.currentTime+at;src.buffer=b;bp.type='bandpass';bp.frequency.value=freq;bp.Q.value=3;g.gain.value=v;src.connect(bp).connect(g).connect(MST);src.start(t0);snd(freq/8,.09,'sine',v*.35,at)}catch(e){}}
function bell(f,at=0,v=.09){[1,2.01,3.02,4.2].forEach((h,i)=>snd(f*h,1.1/(i+1),'sine',v/(i+1.3),at))}
function melody(notes,step=.12){notes.forEach((f,i)=>bell(f,i*step,.08))}
const MAT=['plastic','stone','wood','glass','glass','metal','wood','glass','glass','stone'];
const matOf=side=>MAT[side>0||S.showOpp===false||!opp?S.pskin:(opp.ps??S.pskin)]||'wood';
function hit(mat,strong=0,at=0){const j=Math.random()*80;
 if(mat==='wood'){wood(1500+j,.5+strong*.15,at);snd(140,.12,'sine',.08,at)}
 else if(mat==='plastic'){wood(2300+j,.4+strong*.15,at,.04)}
 else if(mat==='stone'){wood(3200+j,.45+strong*.15,at,.03);snd(95,.2,'sine',.1+strong*.05,at)}
 else if(mat==='glass'){wood(4200,.15,at,.02);[1,2.4,3.9].forEach((h,i)=>snd((1568+j)*h,.35+strong*.25,'sine',.05/(i+1),at))}
 else if(mat==='metal'){wood(3600,.15,at,.02);[1,2.76,5.4].forEach((h,i)=>snd((880+j)*h,.6+strong*.4,'triangle',.05/(i+1),at))}}
const sfx={move:side=>hit(matOf(side??1)),cap:side=>{const m=matOf(side??1);hit(m,1);hit(m,1,.08)},
 king:()=>melody([523,659,784,1046,1319],.13),win:()=>{melody([523,659,784,1046],.14);[523,659,784].forEach(f=>bell(f,.62,.06))},
 lose:()=>[440,392,330].forEach((f,i)=>snd(f,.5,'sine',.07,i*.22)),tick:()=>wood(2600,.18,0,.03),coin:()=>{bell(1319,0,.06);bell(1760,.08,.06)},
 ring:()=>{[0,.5].forEach(o=>{bell(880,o,.11);bell(1175,o+.17,.11)});buzz([180,90,180,90,180])},
 found:()=>{melody([659,880,1319],.11);buzz([120,60,220])},
 ping:()=>{snd(1046,.7,'sine',.045);snd(1568,.45,'sine',.02,.02)},
 combo:n=>melody(n>2?[523,659,784,1046,1319,1568]:[587,740,880,1175],.09)};
const vib=(k,s)=>{try{k==='n'?tg?.HapticFeedback?.notificationOccurred(s):k==='i'?tg?.HapticFeedback?.impactOccurred(s):tg?.HapticFeedback?.selectionChanged()}catch(e){}};
