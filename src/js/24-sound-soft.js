// ------------------------------------------------------------ soft sound set: muted wooden taps, low warm tones
function softTap(at=0,v=.32,f=700){if(!S.snd)return;try{const a=ac(),len=.05,n=Math.floor(a.sampleRate*len),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,9);
 const src=a.createBufferSource(),lp=a.createBiquadFilter(),g=a.createGain(),t0=a.currentTime+at;src.buffer=buf;lp.type='bandpass';lp.frequency.value=f;lp.Q.value=3;
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.004);g.gain.exponentialRampToValueAtTime(.001,t0+len);
 src.connect(lp).connect(g).connect(MST);src.start(t0);snd(f*.86,.06,'sine',v*.18,at)}catch(e){}}
function warm(notes,step=.16,v=.045){notes.forEach((f,i)=>{snd(f,.55,'sine',v,i*step);snd(f*2,.35,'sine',v*.25,i*step)})}
Object.assign(sfx,{
 move:()=>softTap(0,.3,1300+Math.random()*90),
 cap:()=>{softTap(0,.32,1250);softTap(.075,.24,1550)},
 king:()=>warm([392,494,587]),
 win:()=>warm([392,494,587,784],.18),
 lose:()=>warm([392,330,262],.22,.04),
 tick:()=>softTap(0,.07,1800),
 coin:()=>warm([659,784],.09,.035),
 ring:()=>{warm([523,659],.2,.05);buzz([90,60,90])},
 found:()=>{warm([440,554,659],.12);buzz([80])},
 ping:()=>snd(587,.35,'sine',.035),
 combo:n=>warm(n>2?[440,554,659,880]:[440,554,659],.1,.04)});
