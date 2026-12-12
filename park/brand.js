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
// walking scroll guide
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pw=document.createElement('div');pw.className='pwalk';pw.setAttribute('aria-hidden','true');
pw.innerHTML='<div class="pw-track"></div><div class="pw-me"><img class="pw-l" src="/park/walk/p_l.webp" alt=""><img class="pw-r" src="/park/walk/p_r.webp" alt=""><img class="pw-t" src="/park/walk/p_t.webp" alt=""></div>';
document.body.appendChild(pw);const me=pw.querySelector('.pw-me'),L=pw.querySelector('.pw-l'),R=pw.querySelector('.pw-r'),T=pw.querySelector('.pw-t');
let last=scrollY,ph=0,mv=0,dir=1;
(function f(){const max=document.documentElement.scrollHeight-innerHeight,y=scrollY;pw.classList.toggle('on',y>200);
 const pr=Math.max(0,Math.min(1,y/(max||1)));const dy=y-last;last=y;
 if(Math.abs(dy)>.5){dir=dy>0?1:-1;mv=Math.min(1,mv+.25)}else mv=Math.max(0,mv-.08);
 if(!rm)ph+=Math.min(.5,Math.abs(dy)*.02);const sw=Math.sin(ph)*26*mv;
 L.style.transform=`rotate(${sw}deg)`;R.style.transform=`rotate(${-sw}deg)`;T.style.transform=`translateY(${-Math.abs(Math.cos(ph))*3*mv}%)`;
 me.style.left=`calc(16px + (100% - 132px) * ${pr})`;me.style.transform=`scaleX(${dir})`;requestAnimationFrame(f)})();
})();
