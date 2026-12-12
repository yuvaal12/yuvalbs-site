(()=>{
const IW=2784,IH=1504,R=window.RIDES,ORDER=window.ORDER,PK=window.PARK;
const stage=document.getElementById('stage'),world=document.getElementById('world'),camEl=document.getElementById('cam'),walk=document.getElementById('walk');
const intro=document.getElementById('intro'),prog=document.getElementById('prog'),jungle=document.getElementById('jungle'),jv=document.getElementById('jv');
const cards=[...document.querySelectorAll('.card')],dots=[...prog.querySelectorAll('button')],dinos=[...jungle.querySelectorAll('.dino')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let vw=innerWidth,vh=stage.clientHeight,mob=vw<760;
const ss=t=>t*t*(3-2*t),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---- timeline ----
let K=[],stops=[],J={},TOT=0;
function cover(){return Math.max(vw/IW,vh/IH)}
function build(){
 vw=innerWidth;vh=stage.clientHeight;mob=vw<760;K=[];stops=[];
 const c=cover();let t=0;
 const ov={fx:.5,fy:.5,s:c,ox:.5,oy:.5};
 K.push({t:0,...ov});t=.7;K.push({t,...ov});
 ORDER.forEach((k,i)=>{
  const r=R[k];t+=1.1;
  let s=Math.max(c*1.05,(mob?.42:.6)*vh/(r.h*IH));
  const left=r.fx<.5;
  const ox=mob?.5:(left?.34:.66),oy=mob?.36:.52;
  const kf={fx:r.fx,fy:r.fy,s,ox,oy,ride:true,k};
  K.push({t,...kf});stops.push({k,t0:t,t1:t+.55,i});t+=.55;K.push({t,...kf});
  if(k==='lega6'){
   J.a=t+.15;J.b=t+.85;J.c=t+2.1;J.d=t+2.6;
   K.push({t:J.b,fx:r.fx,fy:r.fy-.02,s:s*4.2,ox:.5,oy:.5});
   K.push({t:J.c,fx:r.fx,fy:r.fy-.02,s:s*4.2,ox:.5,oy:.5});
   K.push({t:J.c+.2,...kf});
   t=J.d;
  }
 });
 t+=1.1;K.push({t,...ov});t+=.6;K.push({t,...ov});TOT=t;
 walk.style.height=(TOT*100+100)+'vh';
}
let TV=0,BOB=0,ROLL=0;
function cam(t){
 let i=0;while(i<K.length-2&&K[i+1].t<=t)i++;
 const a=K[i],b=K[i+1];const raw=b.t>a.t?cl((t-a.t)/(b.t-a.t),0,1):0;const u=ss(raw);
 const L=(x,y)=>x+(y-x)*u;
 let s=Math.exp(L(Math.log(a.s),Math.log(b.s)));
 let fx=L(a.fx,b.fx),fy=L(a.fy,b.fy),ox=L(a.ox,b.ox),oy=L(a.oy,b.oy);
 const walking=a.ride&&b.ride&&a.k!==b.k;
 if(walking){
  // walk along the plaza ring instead of flying straight across
  const C=PK.rings[0],rx=C.rx*1.25,ry=C.ry*1.25;
  const pa=Math.atan2((a.fy-C.cy)/ry,(a.fx-C.cx)/rx),pb0=Math.atan2((b.fy-C.cy)/ry,(b.fx-C.cx)/rx);
  let d=pb0-pa;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  const ra=Math.hypot((a.fx-C.cx)/rx,(a.fy-C.cy)/ry),rb=Math.hypot((b.fx-C.cx)/rx,(b.fy-C.cy)/ry);
  const ang=pa+d*u,rr=ra+(rb-ra)*u+.12*Math.sin(Math.PI*u);
  fx=C.cx+Math.cos(ang)*rr*rx;fy=C.cy+Math.sin(ang)*rr*ry;
  TV=Math.sin(Math.PI*raw);
  s*=1+.55*TV;ox=.5+(ox-.5)*(1-TV);oy=.5+(oy-.5)*(1-TV)+.06*TV;
 } else TV=0;
 BOB=Math.sin(t*46)*TV;ROLL=Math.sin(t*23)*TV;
 let tx=ox*vw-fx*IW*s,ty=oy*vh-fy*IH*s;
 tx=cl(tx,vw-IW*s,0);ty=cl(ty,vh-IH*s,0);
 return {tx,ty,s};
}
let cur=null,tgt=0,curT=0,active=-1,diving=false;
function progress(){const r=walk.getBoundingClientRect();return cl(-r.top/(r.height-vh),0,1)*TOT}
function apply(t){
 if(diving)return;
 const c=cam(t);world.style.transform=`translate3d(${c.tx}px,${c.ty}px,0) scale(${c.s})`;
 camEl.style.transform=reduce?'':`translateY(${BOB*7}px) rotateX(${TV*14}deg) rotateZ(${ROLL*.35}deg)`;
 fgX=c.tx;
 intro.style.opacity=cl(1-t/.6,0,1);intro.style.visibility=t>.6?'hidden':'visible';
 stage.classList.toggle('over',t<.5||t>TOT-.8);
 prog.style.opacity=(t>.6&&t<TOT-1)?1:0;
 let on=-1;
 stops.forEach((s,i)=>{
  const m=(s.t0+s.t1)/2,half=(s.t1-s.t0)/2+.32;
  const d=Math.abs(t-m);let o=cl((half-d)/.25,0,1);
  if(s.k==='lega6'&&J.a&&t>J.a)o=cl(1-(t-J.a)/.2,0,1)*o;
  const el=cards[i];el.style.opacity=o;el.style.visibility=o>0.02?'visible':'hidden';
  if(!mob)el.style.transform=`translateY(calc(-50% + ${(1-o)*24}px))`;else el.style.transform=`translateY(${(1-o)*20}px)`;
  if(o>.5)on=i;
 });
 if(on!==active){active=on;dots.forEach((d,i)=>d.classList.toggle('on',i===on));}
 // jungle
 let jo=0;if(J.a){if(t>J.a&&t<J.d)jo=t<J.b?(t-J.a)/(J.b-J.a):t<J.c+.2?1:1-(t-J.c-.2)/(J.d-J.c-.2)}
 jo=cl(jo,0,1);jungle.style.opacity=jo;jungle.style.visibility=jo>0?'visible':'hidden';
 if(jo>0){
  if(!jv.src){jv.src=mob?'/lega6/i/film_home_m.mp4':'/lega6/i/film_home.mp4'}
  if(jv.paused)jv.play().catch(()=>{});
  const p=cl((t-J.a)/(J.d-J.a),0,1);
  dinos.forEach(d=>{const k=+d.dataset.d;d.style.transform=`translate3d(${(p-.5)*-80*k}px,${(.5-p)*120*k}px,0) scale(${1+p*.15*k})`});
 } else if(!jv.paused)jv.pause();
}
function loop(){
 tgt=progress();curT+=(tgt-curT)*(reduce?1:.12);if(Math.abs(tgt-curT)<.0005)curT=tgt;
 apply(curT);const nw=performance.now();drawFx(nw);drawFg(nw);requestAnimationFrame(loop);
}
function goTo(t){const r=walk.getBoundingClientRect();const y=scrollY+r.top+(t/TOT)*(r.height-vh);scrollTo({top:y,behavior:reduce?'auto':'smooth'})}
dots.forEach((d,i)=>d.addEventListener('click',()=>goTo((stops[i].t0+stops[i].t1)/2)));
document.querySelectorAll('.hot').forEach(h=>h.addEventListener('click',()=>{
 const k=h.dataset.k;if(k==='ai'){openIntro(h);return}
 const s=stops.find(s=>s.k===k);if(s)goTo((s.t0+s.t1)/2);
}));
// ---- intro screen (ticket booth) ----
const scr=document.getElementById('screen'),sv=document.getElementById('sv'),snd=document.getElementById('snd');
function openIntro(){
 const r=R.ai;diving=true;stage.classList.add("dive");intro.style.opacity=0;
 const s=Math.max(cover()*7,vh*1.6/(r.h*IH));
 const fx=r.sx,fy=r.sy;
 world.style.transform=`translate3d(${vw/2-fx*IW*s}px,${vh/2-fy*IH*s}px,0) scale(${s})`;
 setTimeout(()=>{
  sv.src=(innerWidth<innerHeight)?'/a/hero_v_en.mp4':'/a/hero_en.mp4';sv.muted=true;snd.textContent='Sound on';
  scr.classList.add('on');sv.play().catch(()=>{});document.getElementById('sx').focus();
 },reduce?0:650);
}
function closeIntro(){
 scr.classList.remove('on');sv.pause();
 setTimeout(()=>{diving=false;apply(curT);setTimeout(()=>stage.classList.remove('dive'),950)},reduce?0:200);
}
document.querySelectorAll('[data-intro]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();if(scrollY>walk.offsetTop+10){scrollTo({top:walk.offsetTop});setTimeout(openIntro,400)}else openIntro()}));
document.getElementById('sx').addEventListener('click',closeIntro);
scr.addEventListener('click',e=>{if(e.target===scr)closeIntro()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&scr.classList.contains('on'))closeIntro()});
snd.addEventListener('click',()=>{sv.muted=!sv.muted;snd.textContent=sv.muted?'Sound on':'Sound off';if(sv.paused)sv.play().catch(()=>{})});
// ---- living layer ----
const cv=document.getElementById('fx'),g=cv.getContext('2d'),CW=cv.width,CH=cv.height,SX=CW/IW;
const P=['#FF3DB8','#36E4FF','#FFC23D','#B26BFF','#7CFF5B','#FF6A3D'];
const F=window.PARK;// plaza + sky + beams
const HR=Object.values(R).map(r=>r.hot);
let drops=[],tw=[],walkers=[],sparks=[],nextFw=0;
function initTw(){
 const img=document.getElementById('bg');const w=232,h=125;
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 try{x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h).data;const pts=[];
  for(let y=0;y<h;y++)for(let i=0;i<w;i++){const o=(y*w+i)*4,l=.3*d[o]+.59*d[o+1]+.11*d[o+2];if(l>205&&d[o]>170)pts.push([i/w,y/h,`rgb(${d[o]},${d[o+1]},${d[o+2]})`])}
  for(let i=pts.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
  tw=pts.slice(0,mob?140:260).map(p=>({x:p[0],y:p[1],c:p[2],ph:Math.random()*6.28,sp:1+Math.random()*2.5}));
 }catch(e){tw=[]}
}
function initWalkers(){
 walkers=[];const n=mob?70:130;
 for(let i=0;i<n;i++){
  const ring=F.rings[i%F.rings.length];
  walkers.push({ring,a:Math.random()*6.28,dr:(Math.random()*.06-.03),v:(Math.random()<.5?-1:1)*(.012+Math.random()*.018),ph:Math.random()*6.28,
   c:['#2a1b4a','#3a1f3f','#1f2a4a','#4a2a1f','#262626'][i%5],top:P[i%P.length],bal:Math.random()<.12?P[(i*7)%P.length]:null});
 }
}
function person(x,y,h,w,t){
 const sw=Math.sin(t*6+w.ph)*h*.12;
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,h*.22,h*.07,0,0,6.28);g.fill();
 g.strokeStyle=w.c;g.lineWidth=h*.13;g.lineCap='round';
 g.beginPath();g.moveTo(x,y-h*.42);g.lineTo(x-sw*.5,y);g.moveTo(x,y-h*.42);g.lineTo(x+sw*.5,y);g.stroke();
 g.fillStyle=w.top;g.globalAlpha=.85;g.beginPath();g.roundRect(x-h*.13,y-h*.8,h*.26,h*.42,h*.08);g.fill();g.globalAlpha=1;
 g.fillStyle='#E8C3A8';g.beginPath();g.arc(x,y-h*.9,h*.1,0,6.28);g.fill();
 if(w.bal){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x+h*.12,y-h*.6);g.lineTo(x+h*.2,y-h*1.35);g.stroke();
  g.fillStyle=w.bal;g.shadowColor=w.bal;g.shadowBlur=8;g.beginPath();g.ellipse(x+h*.2,y-h*1.48,h*.14,h*.17,0,0,6.28);g.fill();g.shadowBlur=0}
}
function firework(){
 const x=F.sky.x0+Math.random()*(F.sky.x1-F.sky.x0),y=F.sky.y0+Math.random()*(F.sky.y1-F.sky.y0);
 const c=P[Math.random()*P.length|0],c2=P[Math.random()*P.length|0],n=46+Math.random()*30|0,sp=1.6+Math.random()*1.6;
 for(let i=0;i<n;i++){const a=i/n*6.28+Math.random()*.1,v=sp*(.6+Math.random()*.4);sparks.push({x:x*CW,y:y*CH,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:i%3?c:c2})}
}
let last=0;
function drawFx(now){
 const t=now/1000,dt=Math.min(.05,(now-(last||now))/1000);last=now;
 g.clearRect(0,0,CW,CH);
 // searchlights
 g.globalCompositeOperation='lighter';
 F.beams.forEach((b,i)=>{const a=b.a+Math.sin(t*.4+i*1.7)*.32,L=CH*.9;const x=b.x*CW,y=b.y*CH;
  const gr=g.createLinearGradient(x,y,x+Math.sin(a)*L,y-Math.cos(a)*L);gr.addColorStop(0,'rgba(170,200,255,.28)');gr.addColorStop(1,'rgba(170,200,255,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a-.05)*L,y-Math.cos(a-.05)*L);g.lineTo(x+Math.sin(a+.05)*L,y-Math.cos(a+.05)*L);g.closePath();g.fill()});
 // twinkles
 tw.forEach(p=>{const a=.35+.65*Math.max(0,Math.sin(t*p.sp+p.ph));const r=(mob?7:6)*(.6+a);
  const gr=g.createRadialGradient(p.x*CW,p.y*CH,0,p.x*CW,p.y*CH,r);gr.addColorStop(0,`rgba(255,240,220,${a*.75})`);gr.addColorStop(1,'rgba(255,200,255,0)');g.fillStyle=gr;g.fillRect(p.x*CW-r,p.y*CH-r,r*2,r*2)});
 // ride glows
 Object.values(R).forEach((r,i)=>{const a=.18+.14*Math.sin(t*2+i);const x=r.fx*CW,y=(r.fy+r.h*.45)*CH,rr=r.h*CH*.55;
  const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,hexa(r.c2,a));gr.addColorStop(1,hexa(r.c2,0));g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rr,rr*.38,0,0,6.28);g.fill()});
 // fireworks
 if(!reduce&&t>nextFw){firework();nextFw=t+.5+Math.random()*1.1}
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.x+=s.vx*dt*60;s.y+=s.vy*dt*60;s.vy+=.025*dt*60;s.vx*=.985;s.vy*=.985;s.l-=dt*.55;
  if(s.l<=0){sparks.splice(i,1);continue}
  g.fillStyle=hexa(s.c,s.l);g.beginPath();g.arc(s.x,s.y,2.2*s.l+.6,0,6.28);g.fill();
  g.fillStyle=hexa(s.c,s.l*.25);g.beginPath();g.arc(s.x,s.y,7*s.l,0,6.28);g.fill()}
 // fountain spray
 const FL=R.logo;if(FL&&!reduce){const bx=FL.fx*CW,byy=(FL.fy+FL.h*.2)*CH,rx=FL.h*CH*.42,ry=rx*.32;
  for(let i=0;i<4;i++){const a=Math.random()*6.28;drops.push({x:bx+Math.cos(a)*rx,y:byy+Math.sin(a)*ry,vx:-Math.cos(a)*.35,vy:-(2.2+Math.random()*1.2),l:1,c:Math.random()<.5?'#9FF8FF':'#E59BFF'})}}
 for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.x+=d.vx*dt*60;d.y+=d.vy*dt*60;d.vy+=.09*dt*60;d.l-=dt*.9;if(d.l<=0){drops.splice(i,1);continue}
  g.fillStyle=hexa(d.c,d.l*.8);g.beginPath();g.arc(d.x,d.y,1.6,0,6.28);g.fill()}
 g.globalCompositeOperation='source-over';
 // people
 walkers.sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
 walkers.forEach(w=>{if(!reduce)w.a+=w.v*dt;const R0=w.ring;const rx=R0.rx*(1+w.dr),ry=R0.ry*(1+w.dr);
  const fx=R0.cx+Math.cos(w.a)*rx,fy=R0.cy+Math.sin(w.a)*ry;
  if(HR.some(b=>fx>b[0]&&fx<b[0]+b[2]&&fy>b[1]&&fy<b[1]+b[3]))return;
  const x=fx*CW,y=fy*CH;const per=.8+.4*((fy-.3)/.7);
  person(x,y,(mob?24:20)*per*(CW/1856),w,t)});
}
// foreground: lamps, trees and passers-by sliding past while walking
const fg=document.getElementById('fg'),fgc=fg.getContext('2d');let fgX=0;
const FGI=[];for(let i=0;i<14;i++)FGI.push({x:i*260+Math.random()*120,t:i%3,c:P[i%P.length],h:.5+Math.random()*.4});
function drawFg(now){
 const w=fg.width=fg.clientWidth,h=fg.height=fg.clientHeight;if(!w)return;
 fgc.clearRect(0,0,w,h);if(TV<.02||reduce)return;
 fgc.globalAlpha=Math.min(1,TV*1.4);const span=14*260;
 FGI.forEach(o=>{let x=((o.x+fgX*1.9)%span+span)%span-260;x=x*w/1600*1.2;
  fgc.filter='blur(6px)';
  if(o.t===0){fgc.fillStyle='#0a0614';fgc.fillRect(x,h*(1-o.h*.9),14,h);fgc.fillStyle=o.c;fgc.shadowColor=o.c;fgc.shadowBlur=40;fgc.beginPath();fgc.arc(x+7,h*(1-o.h*.9),16,0,6.28);fgc.fill();fgc.shadowBlur=0}
  else if(o.t===1){fgc.fillStyle='#07040f';fgc.beginPath();fgc.ellipse(x,h*1.02,170,h*o.h*.55,0,0,6.28);fgc.fill()}
  else{fgc.fillStyle='#0b0718';const ph=Math.sin(now/180+o.x);fgc.beginPath();fgc.arc(x,h*(1-o.h*.62),22,0,6.28);fgc.fill();fgc.fillRect(x-28,h*(1-o.h*.62)+20,56,h);
   fgc.strokeStyle='rgba(11,7,24,1)';fgc.lineWidth=18;fgc.beginPath();fgc.moveTo(x-10,h*.98);fgc.lineTo(x-10-ph*14,h*1.1);fgc.stroke()}
 });fgc.filter='none';fgc.globalAlpha=1;
}
const hx={};function hexa(h,a){let c=hx[h];if(!c){const n=parseInt(h.slice(1),16);c=hx[h]=[n>>16,(n>>8)&255,n&255]}return `rgba(${c[0]},${c[1]},${c[2]},${a})`}
// living video layer (whole park, loops)
const hv=document.getElementById('hv');
if(hv&&!reduce&&window.PARK_VIDEO){hv.src=innerWidth<760?'/park/walk/hero_m.mp4':'/park/walk/hero.mp4';hv.addEventListener('playing',()=>hv.classList.add('on'));hv.play().catch(()=>{});}
// boot
build();
const bg=document.getElementById('bg');
const startTw=()=>initTw();if(bg.complete)startTw();else bg.addEventListener('load',startTw);
initWalkers();
addEventListener('resize',()=>{const p=progress()/TOT;build();curT=tgt=p*TOT;});
curT=tgt=progress();requestAnimationFrame(loop);
})();
