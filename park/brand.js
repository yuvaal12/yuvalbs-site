(()=>{
const RIDES=[['/work/richard/','richard','Richard'],['/work/toro/','toro','TORO'],['/work/bernie/','bernie','Bernie'],['/work/in-the-field/','elal','Systems in the field'],['/work/chaeki/','chaeki','CHA·EKI'],['/work/lega6/','lega6','LEGA6'],['/work/modi-in/','modi','MODI-IN'],['/work/ai/','booth','AI'],['/work/lab/','fountain','Lab'],['/work/system/','fountain','System'],['/work/campaign/','booth','Campaign']];
const p=location.pathname.replace(/index\.html$/,'');const i=RIDES.findIndex(r=>r[0]===p);
const main=document.querySelector('main');
if(main){
 const r=i>=0?RIDES[i]:null;const bar=document.createElement('div');bar.className='ride-bar wrap';
 bar.innerHTML=(r?`<img src="/park/walk/ic/${r[1]}.webp" alt="">`:'')+`<div class="rb-t"><span>Yuvaland${r&&i<7?' · Ride '+String(i+1).padStart(2,'0')+' of 07':''}</span><b>${r?r[2]:'Yuvaland'}</b></div><div class="rb-dots" aria-hidden="true">${Array.from({length:10},(_,k)=>`<i style="--i:${k}"></i>`).join('')}</div><a class="rb-back" href="/">← Back to the park</a>`;
 main.prepend(bar);
}
document.querySelectorAll('a.next').forEach(a=>{const r=RIDES.find(r=>a.getAttribute('href')===r[0]);const b=a.querySelector('b');if(r&&b){const im=document.createElement('img');im.className='nx-ride';im.src=`/park/walk/ic/${r[1]}.webp`;im.alt='';b.prepend(im)}const s=a.querySelector('span');if(s&&/Next project/i.test(s.textContent))s.textContent='Next ride'});
})();
