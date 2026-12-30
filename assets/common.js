const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const metric=(v,l)=>'<div class="metric"><b>'+esc(v)+'</b><span>'+esc(l)+'</span></div>';
const color=i=>['#5ce3df','#ffbf76','#9eefad','#b7a9ff','#fb91a7','#8ac9ff'][i%6];
/* Offline files do not have a reliable shared localStorage origin.
   Carry a three-bit achievement mask on every navigation link instead.
   HTTP(S) uses project-scoped shared storage; if blocked, the same URL fallback works. */
const achievementState=(()=>{
 const loc=typeof location!=='undefined'?location:null;
 const key='oscity:achievements:v1';
 const parseHash=()=>{const m=loc&&/^#os-city-progress=([0-7])$/.exec(loc.hash);return m?Number(m[1]):null};
 let urlMode=!!loc&&loc.protocol==='file:',mask=parseHash()??0;
 function readStorage(){
  const v=localStorage.getItem(key);
  if(typeof v==='string'&&/^[0-7]$/.test(v))return Number(v);
  let old=0;for(let i=1;i<=3;i++)if(localStorage.getItem('oscity:'+i)==='1')old|=1<<(i-1);
  return old;
 }
 if(!urlMode){try{mask=readStorage()|(parseHash()??0);localStorage.setItem(key,String(mask))}catch{urlMode=true}}
 function writeUrl(){
  if(!loc)return;
  const hash='#os-city-progress='+mask;
  if(loc.hash===hash)return;
  try{history.replaceState(history.state,'',hash)}catch{loc.hash=hash}
 }
 function render(){
  const count=(mask&1?1:0)+(mask&2?1:0)+(mask&4?1:0);
  const el=$('count');if(el)el.textContent=count+' / 3';
  for(let i=1;i<=3;i++){
   const badge=$('achievement-'+i);
   if(badge){const earned=!!(mask&(1<<(i-1)));badge.textContent=earned?'✓ 已解鎖':'○ 尚未解鎖';badge.className='achievement '+(earned?'earned':'pending')}
  }
  if(urlMode)writeUrl();
  if(typeof document.querySelectorAll==='function'){
   for(const a of document.querySelectorAll('a[data-city-nav]')){
    const base=a.getAttribute('href').split('#')[0];
    a.setAttribute('href',base+(urlMode?'#os-city-progress='+mask:''));
   }
  }
 }
 function persist(){if(!urlMode){try{localStorage.setItem(key,String(mask))}catch{urlMode=true}}render()}
 function award(k){if(!Number.isInteger(k)||k<1||k>3)return;mask|=1<<(k-1);persist()}
 function reset(){mask=0;persist()}
 function refresh(){if(!urlMode){try{mask=readStorage()}catch{urlMode=true}}else if(parseHash()!==null)mask=parseHash();render()}
 function count(){return (mask&1?1:0)+(mask&2?1:0)+(mask&4?1:0)}
 if(typeof window!=='undefined'&&window.addEventListener){
  window.addEventListener('pageshow',refresh);window.addEventListener('storage',e=>{if(!urlMode&&(e.key===key||e.key===null))refresh()});
 }
 render();
 const resetButton=$('reset-achievements');if(resetButton)resetButton.onclick=()=>{if(typeof confirm==='undefined'||confirm('確定將三項城市成就全部重置？'))reset()};
 return {award,reset,count};
})();
function badge(k){achievementState.award(k)}
function achievements(){return achievementState.count()}
function player(render,max){
 let index=0,timer=null;
 const stop=()=>{clearInterval(timer);timer=null;$('play').textContent='▶ 自動播放'};
 const show=()=>{render(index);$('prev').disabled=index===0;$('next').disabled=index>=max();$('play').disabled=index>=max();$('end').disabled=index>=max();$('progress').style.width=(max()?index/max()*100:0)+'%';$('step').textContent=index+' / '+max();if(index>=max())stop()};
 $('prev').onclick=()=>{stop();index=Math.max(0,index-1);show()};
 $('next').onclick=()=>{stop();index=Math.min(max(),index+1);show()};
 $('end').onclick=()=>{stop();index=max();show()};
 $('play').onclick=()=>{if(timer){stop();return}if(index>=max())return;$('play').textContent='Ⅱ 暫停';timer=setInterval(()=>{index=Math.min(max(),index+1);show()},Number($('speed').value))};
 $('speed').onchange=stop;
 return {reset(){stop();index=0;show()},stop};
}
