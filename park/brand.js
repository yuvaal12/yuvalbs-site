(()=>{
// Yuvaland on project pages: each page opens on its own ride, playing, in the brand colour
const RIDES=[
 ['/work/richard/','richard','richard','Richard','The Butler Carousel','A household budget app that lives in WhatsApp. One message logs an expense, and the whole family sees what’s left.'],
 ['/work/toro/','toro','toro','TORO','The Booking Wheel','Online booking for small businesses. Customers book themselves, SMS reminders go out on their own, and the owner sees it all in one dashboard.'],
 ['/work/bernie/','bernie','bernie','Bernie','The Flame Swings','A calorie coach on WhatsApp. Send a short message, Bernie logs the meal, and your dietitian can follow along between sessions.'],
 ['/work/in-the-field/','elal','elal','Systems in the field','The Jet Tower','Interfaces people use every day: El Al’s counter queue screens at Ben Gurion Airport, and a queue-number kiosk for Yochananof supermarkets.'],
 ['/work/chaeki/','chaeki','chaeki','CHA·EKI','The Fuji Tea Coaster','A Japanese tea brand built as a railway line: six tea regions, packs that work like train tickets, and an immersive site.'],
 ['/work/lega6/','lega6','lega6','LEGA6','The Dino Drop','The identity and website of my digital product studio, where the mascot steps out of the logo into a hi-tech 3D jungle.'],
 ['/work/modi-in/','modi','modi','MODI-IN','The Globe Tower','Logo, website and development for an OSINT and business-intelligence firm, built around one idea: raw data turning into an answer.'],
 ['/work/tikits/','ai','tikits','TIKITS','The Ticket Booth','An app for buying event tickets. Pick the event, pick your seats, pay, and the ticket is ready to scan at the gate.'],
 ['/work/ai/','logo','fountain','AI','The Signature Fountain','The heart of the park, where every ride starts'],
 ['/work/lab/','logo','fountain','Lab','The Signature Fountain','The heart of the park, where every ride starts'],
 ['/work/system/','logo','fountain','System','The Signature Fountain','The heart of the park, where every ride starts']];
const p=location.pathname.replace(/index\.html$/,'');const i=RIDES.findIndex(r=>r[0]===p);const r=i>=0?RIDES[i]:null;
const hero=document.querySelector('.case-hero');
const col=(hero&&getComputedStyle(hero).getPropertyValue('--pbg').trim())||'#2D4BFF';
if(r){
 const n=i<8?`Ride ${String(i+1).padStart(2,'0')} of 08`:'The park';
 const s=document.createElement('section');s.className='ride-hero wrap';s.style.setProperty('--rc',col);{const c=document.createElement('i');c.style.color=col;document.body.appendChild(c);const m=getComputedStyle(c).color.match(/\d+/g)||[0,0,0];c.remove();const L=(.299*m[0]+.587*m[1]+.114*m[2])/255;s.style.setProperty('--rt',L>.62?'#141414':'#fff')}
 s.innerHTML=`<div class="yr"><div class="yr-v"><video src="/park/walk/rv/${r[1]}.mp4?v=3" poster="/park/walk/ic/${r[2]}.webp" muted loop playsinline autoplay preload="metadata" aria-label="${r[4]}, the ${r[3]} ride in Yuvaland"></video></div>
 <div class="yr-t"><span class="yr-k">Yuvaland · ${n} · ${r[4]}</span><h2>${r[3]}</h2><p>${r[5]}</p><div class="yr-b"><a class="yr-back" href="/">← Back to the park</a><a class="yr-down" href="#case">Read the case ↓</a></div>
 <div class="yr-dots" aria-hidden="true">${Array.from({length:14},(_,k)=>`<i style="--i:${k}"></i>`).join('')}</div></div></div>`;
 const m=document.querySelector('main');m&&m.prepend(s);
 const cs=document.querySelector('article.case,main article');if(cs&&!cs.id)cs.id='case';
 const v=s.querySelector('video');if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause()}
}
document.querySelectorAll('a.next').forEach(a=>{const q=RIDES.find(x=>a.getAttribute('href')===x[0]);const b=a.querySelector('b');if(q&&b){const im=document.createElement('img');im.className='nx-ride';im.src=`/park/walk/ic/${q[2]}.webp`;im.alt='';b.prepend(im)}const s=a.querySelector('span');if(s&&/Next project/i.test(s.textContent))s.textContent='Next ride'});
})();
