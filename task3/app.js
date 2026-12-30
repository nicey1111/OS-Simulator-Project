"use strict";
let result=null,compare=[],ref=[],n=3,selected='';
function render(k){
 const s=k?result.steps[k-1]:null,frames=s?s.frames:Array(n).fill(null),hits=s?s.hits:0,faults=s?s.faults:0;
 $('metrics').innerHTML=metric(hits,'Page Hits')+metric(faults,'Page Faults')+metric(k?(faults/k*100).toFixed(1)+'%':'—','Fault rate');
 $('status').textContent=s?'存取 '+s.page+' ｜ '+s.why+(selected==='CLOCK'?' ｜ 下一指標 F'+(s.hand+1):''):'等待第一個資料箱';
 $('sequence').innerHTML=ref.map((p,i)=>'<span class="'+(i===k-1?'current':i<k-1?'past':'')+'">'+p+'</span>').join('');
 $('frames').innerHTML=frames.map((p,i)=>'<div class="frame '+(s&&s.idx===i?'focus':'')+'"><small>F'+(i+1)+'</small><br>'+(p===null?'空':p)+(selected==='CLOCK'?'<br><small>bit '+(s?s.bits[i]:0)+'</small>':'')+'</div>').join('');
 $('head').innerHTML='<tr><th>步驟</th><th>Page</th>'+frames.map((_,i)=>'<th>F'+(i+1)+'</th>').join('')+'<th>結果</th><th>淘汰</th></tr>';
 $('history').innerHTML=result.steps.slice(0,k).map((s,i)=>'<tr class="'+(i===k-1?'active':'')+'"><td>'+(i+1)+'</td><td>'+s.page+'</td>'+s.frames.map(p=>'<td>'+(p===null?'—':p)+'</td>').join('')+'<td style="color:'+(s.hit?'var(--green)':'var(--orange)')+'">'+(s.hit?'Hit':'Fault')+'</td><td>'+(s.victim===null?'—':s.victim)+'</td></tr>').join('');
 $('compare').innerHTML=compare.map(([a,r])=>'<tr class="'+(a===selected?'active':'')+'"><td>'+a+'</td><td>'+r.hits+'</td><td>'+r.faults+'</td><td>'+(100*r.faults/ref.length).toFixed(1)+'%</td></tr>').join('');
 const [fifo,lru]=compare.map(x=>x[1].faults);
 if(k===ref.length&&fifo!==lru&&['FIFO','LRU'].includes(selected)&&result.faults===Math.min(fifo,lru)){badge(3);$('mission').textContent='✓ 任務成功：找到較低 Fault 的策略！'}else $('mission').textContent=k===ref.length?'再比較 FIFO 與 LRU，找出更佳策略。':'等待配送完成';
}
const control=player(render,()=>result?.steps.length||0);
function run(){control.stop();try{
 const raw=$('ref').value.trim();if(!/^\d+(?:\s*[,，]\s*\d+|\s+\d+)*$/.test(raw))throw Error('請輸入以逗號或空白分隔的整數頁碼');
 const r=raw.split(/[,，\s]+/).map(Number),count=Number($('n').value),a=$('algo').value,c=['FIFO','LRU','CLOCK'].map(a=>[a,OS.pages(r,count,a)]);
 ref=r;n=count;selected=a;compare=c;result=c.find(x=>x[0]===a)[1];$('error').textContent='';control.reset();
 }catch(e){$('error').textContent=e.message+'（尚未套用，畫面保留上次結果）'}}
$('run').onclick=run;$('algo').onchange=run;$('preset').onchange=()=>{$('ref').value=$('preset').value==='0'?'7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2':'1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5';run()};run();
