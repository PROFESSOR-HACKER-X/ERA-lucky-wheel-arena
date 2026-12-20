const SHADES=['#f4f7fa','#9fb0c0','#e8c476','#7fd1c0','#e58aa5','#8aa5e5','#c7d2de','#a5d68a','#5b6b7c','#d7b8e5'];
let entries=JSON.parse(localStorage.getItem('era-wheel')||'[]'),angle=0,spinning=false,lastWinner=null,history=[];
const c=document.getElementById('wheel'),x=c.getContext('2d'),$=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function save(){localStorage.setItem('era-wheel',JSON.stringify(entries));}
function draw(){x.clearRect(0,0,520,520);const cx=260,cy=260,R=238;
 if(!entries.length){x.fillStyle='#10161d';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
  x.fillStyle='#a2b6c9';x.font='700 22px Arial';x.textAlign='center';x.fillText('Add entries to begin',cx,cy);return;}
 const slice=Math.PI*2/entries.length;
 entries.forEach((e,i)=>{const a0=angle+i*slice,a1=a0+slice;
  x.fillStyle=SHADES[i%SHADES.length];x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a1);x.closePath();x.fill();
  x.strokeStyle='#0b0e11';x.lineWidth=2;x.stroke();
  x.save();x.translate(cx,cy);x.rotate(a0+slice/2);x.textAlign='right';x.fillStyle='#0b0e11';
  x.font='800 '+(entries.length>10?15:19)+'px Arial';
  const label=e.length>18?e.slice(0,17)+'…':e;x.fillText(label,R-16,7);x.restore();});
 x.fillStyle='#0b0e11';x.beginPath();x.arc(cx,cy,44,0,7);x.fill();
 x.strokeStyle='#d7e0ea';x.lineWidth=3;x.stroke();
 x.fillStyle='#f0f4f8';x.font='900 17px Arial';x.textAlign='center';x.fillText('ERA',cx,cy+6);
 x.fillStyle='#fff';x.beginPath();x.moveTo(cx-16,6);x.lineTo(cx+16,6);x.lineTo(cx,42);x.closePath();x.fill();}
function renderEntries(){$('entries').innerHTML=entries.map((e,i)=>'<span class="chip">'+esc(e)+' <a href="#" data-del="'+i+'" style="color:#e58aa5;text-decoration:none;font-weight:900">×</a></span>').join('')
 ||'<span class="muted">No entries yet.</span>';
 document.querySelectorAll('[data-del]').forEach(a=>a.onclick=ev=>{ev.preventDefault();entries.splice(+a.dataset.del,1);save();renderEntries();draw();});
 $('history').innerHTML=history.length?'<p class="muted">Recent winners: '+history.map(esc).join(' · ')+'</p>':'';}
function spin(){if(spinning)return;
 if(entries.length<2){$('winner').textContent='Add at least 2 entries';return;}
 spinning=true;const start=angle,turns=(5+Math.random()*4)*Math.PI*2,dur=4200,t0=performance.now();
 function frame(t){const p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,4);
  angle=start+turns*ease;draw();
  if(p<1)requestAnimationFrame(frame);
  else{spinning=false;const slice=Math.PI*2/entries.length;
   let pointer=(-Math.PI/2-angle)%(Math.PI*2);if(pointer<0)pointer+=Math.PI*2;
   const idx=Math.floor(pointer/slice)%entries.length;
   lastWinner=entries[idx];history.unshift(lastWinner);history=history.slice(0,6);
   $('winner').textContent='★ '+lastWinner;renderEntries();}}
 requestAnimationFrame(frame);}
$('addBtn').onclick=()=>{const v=$('entry').value.trim();if(!v)return;entries.push(v);$('entry').value='';save();renderEntries();draw();};
$('entry').addEventListener('keydown',e=>{if(e.key==='Enter')$('addBtn').click();});
$('sampleBtn').onclick=()=>{entries=['Gold Prize','Silver Prize','Try Again','Bonus Spin','Mystery Box','Free Ticket'];save();renderEntries();draw();};
$('spinBtn').onclick=spin;
$('removeWinnerBtn').onclick=()=>{if(!lastWinner)return;entries=entries.filter(e=>e!==lastWinner);lastWinner=null;save();renderEntries();draw();$('winner').textContent='Winner removed — spin again';};
$('clearBtn').onclick=()=>{entries=[];history=[];lastWinner=null;save();renderEntries();draw();$('winner').textContent='Ready to spin';};
if(!entries.length)entries=['Gold Prize','Silver Prize','Try Again','Bonus Spin','Mystery Box','Free Ticket'];
renderEntries();draw();
