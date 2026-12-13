(()=>{
// Work mega menu: hover or focus "Work" in the top nav to see every project
const W=[
 ['/work/richard/','richard','Richard','Product · Fintech','/n/x_ri_bill.webp','A household budget app that lives in WhatsApp. One message logs an expense, and the whole family sees what’s left.'],
 ['/work/toro/','toro','TORO','Product · SaaS for small businesses','/n/x_toro_sheet.webp','Online booking for small businesses. Customers book themselves, SMS reminders go out on their own, and the owner sees it all in one dashboard.'],
 ['/work/tikits/','tikits','TIKITS','Product · Ticketing app','/n/x_tik_tix.webp','An app for buying event tickets. Pick the event, pick your seats, pay, and the ticket is ready to scan at the gate.'],
 ['/work/bernie/','bernie','Bernie','Product · Health','/b/overview.webp','A calorie coach on WhatsApp. Send a short message, Bernie logs the meal, and your dietitian can follow along between sessions.'],
 ['/work/in-the-field/','elal','Systems in the field','Client work · UI systems','/n/x_elal_sign.webp','Queue screens for El Al at Ben Gurion Airport, and a queue-number kiosk for Yochananof supermarkets.'],
 ['/work/chaeki/','chaeki','CHA·EKI','Brand identity · Concept','/ch/ph_posters.webp','A Japanese tea brand built as a railway line: six tea regions, packs that work like train tickets, and an immersive site.'],
 ['/work/lega6/','lega6','LEGA6','Brand & website · My studio','/n/lg7_hero.webp','The identity and website of my digital product studio, where the mascot steps out of the logo into a hi-tech 3D jungle.'],
 ['/work/modi-in/','modi','MODI-IN','Logo & website · Business intelligence','/n/mo_hero.webp','Logo, website and development for an OSINT and business-intelligence firm: raw data turning into an answer.'],
 ['/work/campaign/','','Eli Dukorsky','Campaign · Municipal election','/n/dk2m_bus.webp','A mayoral campaign for Kiryat Bialik: one visual language across billboards, buses, social, a landing page and merchandise.']];
const hdr=document.querySelector('header.nav,.nav');const link=hdr&&hdr.querySelector('#mnav a[href="/#work"]');
if(!hdr||!link)return;const wide=()=>innerWidth>760;
const css=`.mm{position:absolute;left:50%;top:calc(100% + 6px);width:min(1080px,calc(100vw - 32px));transform:translate(-50%,-8px);opacity:0;visibility:hidden;transition:opacity .22s,transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s .3s;z-index:30;background:#fff;color:#141414;border:1px solid #E4E1D8;border-radius:22px;box-shadow:0 30px 80px -30px rgba(20,20,20,.35);overflow:hidden;font-size:15px}
.mm.on{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .22s,transform .3s cubic-bezier(.2,.8,.2,1)}
.mm-b{display:flex;justify-content:space-between;padding:14px 22px 0}.mm-b i{width:6px;height:6px;border-radius:50%;background:#E4E1D8;transition:background .3s calc(var(--i)*25ms),box-shadow .3s calc(var(--i)*25ms)}
.mm.on .mm-b i{background:var(--bc);box-shadow:0 0 8px var(--bc)}
.mm-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:22px;padding:12px 22px 22px}
.mm-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.mm-l a{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:12px;padding:7px 10px;border-radius:12px;color:inherit;text-decoration:none;transition:background .2s}
.mm-l a:hover,.mm-l a:focus-visible,.mm-l a.mm-on{background:#F3F2EE;outline:none}
.mm-l .ic{width:40px;height:40px;display:grid;place-items:center}.mm-l .ic img{max-width:40px;max-height:40px;width:auto;height:auto;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.mm-l .ic b{width:10px;height:10px;border-radius:50%;background:#FFC23D;box-shadow:0 0 10px #FFC23D}
.mm-l a:hover .ic img,.mm-l a.mm-on .ic img{transform:translateY(-3px) scale(1.08)}
.mm-l strong{font-weight:600;font-size:15px}.mm-l .k{font:12px/1.2 var(--mono,ui-monospace,monospace);color:#6E6D68;white-space:nowrap}
.mm-p{display:flex;flex-direction:column;gap:14px;min-width:0}
.mm-p .im{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#F3F2EE}
.mm-p .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none;transition:opacity .25s}
.mm-p h4{margin:0;font-size:20px;line-height:1.2}.mm-p p{margin:0;color:#4A4945;line-height:1.5}
.mm-l .k{display:block}@media (max-width:1000px){.mm-l .k{display:none}.mm-g{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}.mm-f{display:flex;justify-content:space-between;gap:16px;padding:14px 22px;border-top:1px solid #ECE9E1;font:13px var(--mono,ui-monospace,monospace)}
.mm-f a{color:#141414;text-decoration:none}.mm-f a:hover{text-decoration:underline}
@media (prefers-reduced-motion:reduce){.mm,.mm.on,.mm-b i,.mm-l .ic img{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const C=['#FF3DA5','#FFC23D','#36E4FF','#C8FF3D'];
const mm=document.createElement('div');mm.className='mm';mm.id='megawork';mm.setAttribute('role','region');mm.setAttribute('aria-label','All work');
mm.innerHTML=`<div class="mm-b" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="--i:${i};--bc:${C[i%4]}"></i>`).join('')}</div>
<div class="mm-g"><ul class="mm-l">${W.map((w,i)=>`<li><a href="${w[0]}" data-i="${i}"><span class="ic">${w[1]?`<img src="/park/walk/ic/${w[1]}.webp" alt="" loading="lazy">`:'<b></b>'}</span><strong>${w[2]}</strong><span class="k">${w[3].split(' · ')[0]}</span></a></li>`).join('')}</ul>
<div class="mm-p" aria-hidden="true"><div class="im"><img alt="" loading="lazy"></div><div><h4></h4></div><p></p></div></div>
<div class="mm-f"><a href="/#work">All work, in order →</a><a href="/#park">Back to the park</a></div>`;
hdr.style.position=getComputedStyle(hdr).position==='static'?'relative':getComputedStyle(hdr).position;
hdr.appendChild(mm);
const im=mm.querySelector('.im img'),h4=mm.querySelector('h4'),pp=mm.querySelector('.mm-p p'),as=[...mm.querySelectorAll('.mm-l a')];
const show=i=>{const w=W[i];as.forEach(a=>a.classList.toggle('mm-on',+a.dataset.i===i));if(im.dataset.src!==w[4]){im.style.opacity=0;const n=new Image();n.onload=()=>{im.src=w[4];im.style.opacity=1};n.src=w[4];im.dataset.src=w[4]}h4.textContent=w[2];pp.textContent=w[5]};
const here=W.findIndex(w=>location.pathname.startsWith(w[0]));show(here<0?0:here);
as.forEach(a=>{a.addEventListener('mouseenter',()=>show(+a.dataset.i));a.addEventListener('focus',()=>show(+a.dataset.i))});
link.setAttribute('aria-haspopup','true');link.setAttribute('aria-expanded','false');link.setAttribute('aria-controls','megawork');
let t;const open=()=>{if(!wide())return;clearTimeout(t);mm.classList.add('on');link.setAttribute('aria-expanded','true')},close=()=>{t=setTimeout(()=>{mm.classList.remove('on');link.setAttribute('aria-expanded','false')},160)};
[link,mm].forEach(e=>{e.addEventListener('mouseenter',open);e.addEventListener('mouseleave',close)});
link.addEventListener('focus',open);mm.addEventListener('focusout',e=>{if(!mm.contains(e.relatedTarget)&&e.relatedTarget!==link)close()});
link.addEventListener('blur',e=>{if(!mm.contains(e.relatedTarget))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mm.classList.contains('on')){mm.classList.remove('on');link.setAttribute('aria-expanded','false');link.focus()}});
mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mm.classList.remove('on')));
})();
