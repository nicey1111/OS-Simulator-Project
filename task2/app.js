"use strict";
let state, lost=false, fixed=false, demo=null, di=0;
function render(){
 const complete=state.threads.every(p=>p.pc===3);
 $('metrics').innerHTML=metric(state.counter,'共享 counter')+metric(state.owner===null?'FREE':'T'+(state.owner+1),'Mutex 持有者')+metric(state.threads.reduce((n,p)=>n+p.pc,0)+'/6','已執行指令');
 $('energy').style.width=(state.counter/2*100)+'%';
 $('status').textContent=complete?(state.counter===2?'能源更新成功：counter = 2':'警報：Lost Update！應為 2，實際為 '+state.counter):state.log.at(-1)||'選擇機器人執行下一條指令。';
 $('threads').innerHTML=state.threads.map((p,i)=>'<article class="thread '+(state.owner===i?'owner':'')+'"><h3>機器人 T'+(i+1)+'</h3><p>暫存器：<b>'+ (p.reg===null?'—':p.reg)+'</b></p><div class="steps">'+['LOAD','ADD','STORE'].map((x,j)=>'<span class="'+(j<p.pc?'done':j===p.pc?'next':'')+'">'+x+'</span>').join('')+'</div><button id="t'+i+'" '+(p.pc===3?'disabled':'')+'>'+(p.pc===3?'完成':state.mutex&&state.owner!==null&&state.owner!==i?'嘗試執行（等待）':'執行 '+['LOAD','ADD','STORE'][p.pc])+'</button></article>').join('');
 state.threads.forEach((p,i)=>$('t'+i).onclick=()=>{demo=null;$('demoNext').disabled=true;$('demoInfo').textContent='自由操作';step(i)});
 $('log').textContent=state.log.join('\n')||'尚未執行';$('log').scrollTop=$('log').scrollHeight;
 if(complete){if(!state.mutex&&state.counter===1)lost=true;if(state.mutex&&state.counter===2)fixed=true;}
 if(lost&&fixed){badge(2);$('mission').textContent='✓ 任務成功：重現並修復 Lost Update！'}else $('mission').textContent='無鎖重現 '+(lost?'✓':'○')+' ｜ Mutex 修復 '+(fixed?'✓':'○');
}
function step(i){state=OS.syncStep(state,i);render()}
function reset(){state=OS.syncInit($('mode').value==='on');demo=null;di=0;$('demoNext').disabled=true;$('demoInfo').textContent='';render()}
$('mode').onchange=reset;$('reset').onclick=reset;
$('demo').onclick=()=>{reset();demo=state.mutex?[0,1,0,1,0,1,1,1]:[0,1,0,1,0,1];$('demoNext').disabled=false;$('demoInfo').textContent='案例 0 / '+demo.length};
$('demoNext').onclick=()=>{if(!demo)return;step(demo[di++]);$('demoInfo').textContent='案例 '+di+' / '+demo.length;$('demoNext').disabled=di===demo.length; if(di===demo.length)demo=null};
reset();
