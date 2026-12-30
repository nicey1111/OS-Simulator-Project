/* OS CITY core: pure deterministic algorithms independent of the DOM. */
(function(root){
"use strict";
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
function schedule(input,algo,q=2){
 check(Array.isArray(input)&&input.length>=1&&input.length<=12,'請輸入 1–12 個程序');
 check(['FCFS','SJF','RR'].includes(algo),'不支援的演算法');
 check(algo!=='RR'||Number.isInteger(q)&&q>=1&&q<=50,'Quantum 必須為 1–50 的整數');
 const ps=input.map((p,i)=>({...p,i,left:p.burst,end:null}));
 check(ps.every(p=>Number.isInteger(p.arrival)&&p.arrival>=0&&p.arrival<=100&&Number.isInteger(p.burst)&&p.burst>=1&&p.burst<=50),'Arrival 0–100、Burst 1–50，皆為整數');
 check(new Set(ps.map(p=>p.id)).size===ps.length,'程序名稱不得重複');
 const ordered=[...ps].sort((a,b)=>a.arrival-b.arrival||a.i-b.i), ready=[], timeline=[], frames=[];
 let t=0, cursor=0, current=null, slice=0, completed=0;
 function admit(){while(cursor<ordered.length&&ordered[cursor].arrival<=t)ready.push(ordered[cursor++]);}
 while(completed<ps.length){
  admit();
  if(!current&&ready.length){if(algo==='SJF')ready.sort((a,b)=>a.burst-b.burst||a.arrival-b.arrival||a.i-b.i);current=ready.shift();slice=0;}
  const id=current?current.id:'IDLE';
  frames.push({time:t,id,queue:ready.map(p=>p.id),left:ps.map(p=>p.left),done:ps.filter(p=>p.end!==null).map(p=>p.id)});
  const prev=timeline.at(-1);
  if(prev&&prev.id===id&&!((algo==='RR')&&slice===0&&current))prev.end=t+1;else timeline.push({id,start:t,end:t+1});
  if(current){current.left--;slice++;}
  t++;admit();
  if(current&&current.left===0){current.end=t;completed++;current=null;}
  else if(current&&algo==='RR'&&slice===q){ready.push(current);current=null;}
 }
 const results=ps.map(p=>({id:p.id,arrival:p.arrival,burst:p.burst,completion:p.end,turnaround:p.end-p.arrival,waiting:p.end-p.arrival-p.burst}));
 return {timeline,frames,results,avgWait:results.reduce((s,p)=>s+p.waiting,0)/ps.length,avgTurn:results.reduce((s,p)=>s+p.turnaround,0)/ps.length,makespan:t,utilization:100*ps.reduce((s,p)=>s+p.burst,0)/t};
}
function syncInit(mutex=false){return {mutex,counter:0,owner:null,threads:[{pc:0,reg:null},{pc:0,reg:null}],log:[],attempts:0}}
function syncStep(state,i){
 check(i===0||i===1,'Thread 不存在');
 const s=JSON.parse(JSON.stringify(state)),p=s.threads[i],name='T'+(i+1);
 if(p.pc===3)return s;
 s.attempts++;
 if(s.mutex&&s.owner!==null&&s.owner!==i){s.log.push(name+' 等待：Mutex 由 T'+(s.owner+1)+' 持有');return s;}
 if(p.pc===0){if(s.mutex)s.owner=i;p.reg=s.counter;s.log.push(name+' LOAD ← '+p.reg);}
 else if(p.pc===1){p.reg++;s.log.push(name+' ADD → '+p.reg);}
 else {s.counter=p.reg;s.log.push(name+' STORE → counter = '+s.counter);if(s.mutex)s.owner=null;}
 p.pc++;return s;
}
function pages(ref,n,algo){
 check(Array.isArray(ref)&&ref.length>=1&&ref.length<=60&&ref.every(x=>Number.isInteger(x)&&x>=0&&x<=999),'請輸入 1–60 個 0–999 的整數頁碼');
 check(Number.isInteger(n)&&n>=1&&n<=8,'Frame 必須為 1–8 的整數');
 check(['FIFO','LRU','CLOCK'].includes(algo),'不支援的演算法');
 const slots=Array(n).fill(null), loaded=Array(n).fill(-1), used=Array(n).fill(-1),bits=Array(n).fill(0),steps=[];let hand=0,hits=0,faults=0;
 ref.forEach((page,t)=>{
  let idx=slots.indexOf(page),victim=null,hit=idx!==-1,why;
  if(hit){hits++;why='已在記憶體：Hit';}
  else{
   faults++;
   if(algo==='CLOCK'){
    while(slots[hand]!==null&&bits[hand]===1){bits[hand]=0;hand=(hand+1)%n;}
    idx=hand;hand=(hand+1)%n;
   }else{
    idx=slots.indexOf(null);
    if(idx===-1){const ages=algo==='FIFO'?loaded:used;idx=ages.indexOf(Math.min(...ages));}
   }
   victim=slots[idx];slots[idx]=page;loaded[idx]=t;
   why=victim===null?'空 Frame：載入頁面':(algo==='FIFO'?'最早載入':algo==='LRU'?'最久未使用':'Clock 指標找到可替換頁')+'：淘汰 '+victim;
  }
  used[idx]=t;bits[idx]=1;
  steps.push({page,frames:[...slots],hit,victim,idx,why,hits,faults,hand,bits:[...bits]});
 });
 return {steps,hits,faults};
}
const api={schedule,syncInit,syncStep,pages};if(typeof module!=='undefined')module.exports=api;else root.OS=api;
})(typeof globalThis!=='undefined'?globalThis:this);
