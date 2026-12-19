// ------------------------------------------------------------ rating at stake & spectators (online ranked games)
function stakeHtml(a){return a?`<i class="w">+${a[0]}</i><i>${a[1]>=0?'+':''}${a[1]}</i><i class="l">${a[2]}</i>`:''}
after('game.state',m=>{if(!m.you)return;const me=m.you==='WHITE'?'white':'black',op=me==='white'?'black':'white';
 $('gMst').innerHTML=stakeHtml(m.stakes&&m.stakes[me]);$('gOst').innerHTML=stakeHtml(m.stakes&&m.stakes[op]);
 const w=$('wCnt');w.hidden=!m.watchers;w.textContent='👁 '+(m.watchers||0)});
after('game.end',()=>{$('gMst').innerHTML=$('gOst').innerHTML='';$('wCnt').hidden=true});
