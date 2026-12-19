// ---------- engine (rus shashkasi). 1 w,2 W,-1 b,-2 B
const DIRS=[[-1,-1],[-1,1],[1,-1],[1,1]],inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8,side=v=>v>0?1:v<0?-1:0;
function caps(b,r,c,col,king,cap,path,out){let f=false;
 for(const[dr,dc]of DIRS){
  if(king){let i=1;while(inb(r+dr*i,c+dc*i)&&b[r+dr*i][c+dc*i]===0)i++;
   const er=r+dr*i,ec=c+dc*i;if(!inb(er,ec)||side(b[er][ec])!==-col||cap.some(x=>x[0]===er&&x[1]===ec))continue;
   let j=1;while(inb(er+dr*j,ec+dc*j)&&b[er+dr*j][ec+dc*j]===0){const lr=er+dr*j,lc=ec+dc*j;f=true;caps(b,lr,lc,col,true,[...cap,[er,ec]],[...path,[lr,lc]],out);j++}}
  else{const er=r+dr,ec=c+dc,lr=r+2*dr,lc=c+2*dc;
   if(inb(lr,lc)&&side(b[er][ec])===-col&&!cap.some(x=>x[0]===er&&x[1]===ec)&&b[lr][lc]===0){f=true;
    caps(b,lr,lc,col,(col===1&&lr===0)||(col===-1&&lr===7),[...cap,[er,ec]],[...path,[lr,lc]],out)}}}
 if(!f&&cap.length)out.push({path,cap})}
function moves(b,col){const C=[],M=[];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=b[r][c];if(side(v)!==col)continue;const k=Math.abs(v)===2;
  b[r][c]=0;caps(b,r,c,col,k,[],[[r,c]],C);b[r][c]=v;if(C.length)continue;
  for(const[dr,dc]of DIRS){if(!k&&dr!==-col)continue;let i=1;while(inb(r+dr*i,c+dc*i)&&b[r+dr*i][c+dc*i]===0){M.push({path:[[r,c],[r+dr*i,c+dc*i]],cap:[]});if(!k)break;i++}}}
 return C.length?C:M}
function apply(b,m){const n=b.map(x=>x.slice()),s=m.path[0],e=m.path[m.path.length-1];let v=n[s[0]][s[1]];n[s[0]][s[1]]=0;
 m.cap.forEach(([r,c])=>n[r][c]=0);if(m.path.some(([r])=>(v===1&&r===0)||(v===-1&&r===7)))v*=2;n[e[0]][e[1]]=v;return n}
function evalB(b){let s=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=b[r][c];if(!v)continue;s+=side(v)*(Math.abs(v)===2?3.2:1+(v>0?(7-r):r)*.04+((c>1&&c<6)?.05:0))}return s}
function mm(b,d,col,a,be){const ms=moves(b,col);if(!ms.length)return col===1?-99:99;if(!d)return evalB(b);
 if(col===1){let x=-1e9;for(const m of ms){x=Math.max(x,mm(apply(b,m),d-1,-1,a,be));a=Math.max(a,x);if(a>=be)break}return x}
 let x=1e9;for(const m of ms){x=Math.min(x,mm(apply(b,m),d-1,1,a,be));be=Math.min(be,x);if(a>=be)break}return x}
function aiMove(b){const ms=moves(b,-1),L_=opp?.bot?BOTLV[opp.lvl??1]:null,depth=L_?L_.d:S.rating>1500?5:S.rating>1300?4:3,noise=L_?L_.r:(S.rating<1250?1.2:.3);let best=1e9,pick=ms[0];
 for(const m of ms){const v=mm(apply(b,m),depth,1,-1e9,1e9)+Math.random()*noise;if(v<best){best=v;pick=m}}return pick}
