"use strict";
let result=null,comparison=[],selected='',processes=[];
const fmt=x=>x.toFixed(2);
function render(k){
 const f=k?result.frames[k-1]:null,finished=k===result.frames.length;
 $('metrics').innerHTML=metric(k,'城市時間')+metric(fmt(result.avgWait),'預計平均 Waiting')+metric(fmt(result.avgTurn),'預計平均 Turnaround');
 $('status').textContent=finished?'所有車隊完成｜CPU 使用率 '+fmt(result.utilization)+'%':f?'時間 '+f.time+' → '+k+'：'+(f.id==='IDLE'?'CPU 空閒':f.id+' 正在使用 CPU'):'待命：按下一步派遣車隊';
 $('queue').innerHTML=f&&!finished?f.queue.map(x=>'<span class="token">'+x+'</span>').join('')||'<small>無等待程序</small>':'<small>無等待程序</small>';
 $('gantt').innerHTML=result.timeline.map(s=>'<div class="segment '+(s.id==='IDLE'?'idle ':'')+(s.end>k?'future':'')+'" style="--c:'+color(Math.max(0,processes.findIndex(p=>p.id===s.id)))+';width:'+(s.end-s.start)*42+'px"><span>'+s.id+'</span><small>'+s.start+'–'+s.end+'</small></div>').join('');
 $('results').innerHTML=result.results.map(p=>'<tr>'+[p.id,p.arrival,p.burst,p.completion,p.turnaround,p.waiting].map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('');
 $('compare').innerHTML=comparison.map(([a,r])=>'<tr class="'+(a===selected?'active':'')+'"><td>'+a+'</td><td>'+fmt(r.avgWait)+'</td><td>'+fmt(r.avgTurn)+'</td></tr>').join('');
 const best=Math.min(...comparison.map(x=>x[1].avgWait));if(finished&&result.avgWait===best){badge(1);$('mission').textContent='✓ 任務成功：最佳平均等待時間！'}else $('mission').textContent=finished?'試試其他策略，降低平均等待時間。':'等待排程完成';
}
const control=player(render,()=>result?.frames.length||0);
function run(){
 control.stop();
 try{
  const lines=$('data').value.trim().split(/\n/).filter(x=>x.trim());
  const p=lines.map((l,i)=>{const m=l.trim().match(/^(\d+)\s*[,，\s]\s*(\d+)$/);if(!m)throw Error('第 '+(i+1)+' 行格式錯誤：請輸入 Arrival, Burst');return {id:'P'+(i+1),arrival:Number(m[1]),burst:Number(m[2])}});
  const q=Number($('q').value);if(!Number.isInteger(q)||q<1||q>50)throw Error('比較 RR 需要 Quantum 1–50 的整數');
  const a=$('algo').value,c=['FCFS','SJF','RR'].map(a=>[a,OS.schedule(p,a,q)]);
  processes=p;comparison=c;selected=a;result=c.find(x=>x[0]===a)[1];$('error').textContent='';control.reset();
 }catch(e){$('error').textContent=e.message+'（尚未套用，畫面保留上次結果）';}
}
$('run').onclick=run;$('preset').onchange=()=>{$('data').value=$('preset').value==='0'?'0, 5\n1, 3\n2, 1\n3, 2':'2, 4\n2, 1\n8, 2';run()};$('algo').onchange=run;run();
