(()=>{
const IW=2784,IH=1504,R=window.RIDES,ORDER=window.ORDER,PK=window.PARK;
const $=id=>document.getElementById(id);
const stage=$('stage'),world=$('world'),camEl=$('cam'),pl=$('pl'),plsh=$('plsh'),jungle=$('jungle'),jv=$('jv');
const lgl=pl.querySelector('.lgl'),lgr=pl.querySelector('.lgr'),tor=pl.querySelector('.tor'),sda=pl.querySelector('.sda'),sdb=pl.querySelector('.sdb');let lvx=0,lvy=0;
const cards={};document.querySelectorAll('.pk-card').forEach(c=>cards[c.dataset.k]=c);
const dockB={};document.querySelectorAll('.dock button').forEach(b=>dockB[b.dataset.k]=b);
const dinos=[...jungle.querySelectorAll('.dino')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let vw=stage.clientWidth,vh=stage.clientHeight,mob=vw<760;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const cover=()=>Math.max(vw/IW,vh/IH);
// ride approach points (in front of each ride's base)
const AP={};for(const k in R){const r=R[k];AP[k]={x:r.fx*IW,y:(r.hot[1]+r.hot[3])*IH+(k==='logo'?40:30)}}
const PC={x:1417,y:955,rx:980,ry:505};
const FB={x:R.logo.fx*IW,y:(R.logo.hot[1]+R.logo.hot[3])*IH-95,rx:270,ry:118};
const P0={x:1540,y:1420};
const me={x:P0.x,y:P0.y,dir:1,moving:0,phase:0};
let target=null,targetK=null,started=true,overlay=null,active=null;
document.getElementById('park').classList.add('live');
const keys={};
// camera
const cam={x:IW/2,y:IH/2,s:cover()};
function camGoal(){
 return {x:me.x,y:me.y-60,s:cover()};
}
function applyCam(dt){
 const g=camGoal(),k=reduce?1:1-Math.pow(.0015,dt);
 cam.x+=(g.x-cam.x)*k;cam.y+=(g.y-cam.y)*k;cam.s=Math.exp(Math.log(cam.s)+(Math.log(g.s)-Math.log(cam.s))*k);
 let tx,ty;
 if(!mob){const top=0,s=Math.min(vw/IW,(vh-top)/IH);cam.s=s;tx=(vw-IW*s)/2;ty=top+((vh-top)-IH*s)/2}
 else{tx=vw/2-cam.x*cam.s;ty=vh/2-cam.y*cam.s;tx=cl(tx,vw-IW*cam.s,0);ty=cl(ty,vh-IH*cam.s,0)}
 world.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${cam.s})`;
 const b=me.moving*(reduce?0:1);
 
}
function inWalk(x,y){
 // keep inside the plaza, outside the fountain basin
 let dx=(x-PC.x)/PC.rx,dy=(y-PC.y)/PC.ry,d=Math.hypot(dx,dy);
 if(d>1){x=PC.x+dx/d*PC.rx;y=PC.y+dy/d*PC.ry}
 dx=(x-FB.x)/FB.rx;dy=(y-FB.y)/FB.ry;d=Math.hypot(dx,dy);
 if(d<1){x=FB.x+dx/(d||1)*FB.rx;y=FB.y+dy/(d||1)*FB.ry}
 return [x,y];
}
function step(dt){
 let vx=0,vy=0;
 if(keys.l)vx-=1;if(keys.r)vx+=1;if(keys.u)vy-=1;if(keys.d)vy+=1;
 if(vx||vy){target=null;targetK=null}
 else if(target){const dx=target.x-me.x,dy=target.y-me.y,d=Math.hypot(dx,dy);if(d<8){target=null;if(targetK){activate(targetK,true);targetK=null}}else{vx=dx/d;vy=dy/d}}
 const sp=(mob?330:380);const n=Math.hypot(vx,vy)||1;
 if(vx||vy){const [nx,ny]=inWalk(me.x+vx/n*sp*dt,me.y+vy/n*sp*dt*.9);
  if(target&&Math.hypot(nx-me.x,ny-me.y)<.05){target=null}
  lvx=vx/n;lvy=vy/n;me.x=nx;me.y=ny;me.moving=Math.min(1,me.moving+dt*6);me.phase+=dt*9.5;if(Math.abs(vx)>.15)me.dir=vx<0?-1:1}
 else me.moving=Math.max(0,me.moving-dt*6);
 // draw player: perspective scale by depth, legs swing, body bobs
 const per=.8+.4*((me.y-450)/1050);const h=(mob?230:200)*per,w=h*335/988;
 pl.style.width=w+'px';pl.style.left=(me.x-w/2)+'px';pl.style.top=(me.y-h)+'px';
 const m=reduce?0:me.moving,sw=Math.sin(me.phase)*24*m;
 const sq=Math.sin(me.phase),la=Math.max(0,sq)*m,ra=Math.max(0,-sq)*m;
 lgl.style.transform=`translateY(${-la*9}%) scaleY(${1-la*.16}) rotate(${sq*7*m}deg)`;lgr.style.transform=`translateY(${-ra*9}%) scaleY(${1-ra*.16}) rotate(${sq*7*m}deg)`;
 tor.style.transform=`translateY(${-Math.abs(Math.cos(me.phase))*2.2*m}%) rotate(${Math.sin(me.phase)*1.5*m}deg)`;
 const side=me.moving>.15&&(Math.abs(lvx)>.3||lvy<-.3);
 pl.classList.toggle('side',side);
 if(side){const a=Math.sin(me.phase)>0;sda.classList.toggle('on',a);sdb.classList.toggle('on',!a);pl.style.transform=`scaleX(${me.dir>0?-1:1}) translateY(${-Math.abs(Math.cos(me.phase))*1.5}%)`}
 else pl.style.transform=`scaleX(${me.dir}) rotate(${me.dir*3*m}deg)`;
 plsh.style.left=(me.x-45*per)+'px';plsh.style.top=(me.y-11*per)+'px';plsh.style.transform=`scale(${per*(1-.12*Math.abs(Math.cos(me.phase))*m)})`;
 // nearest ride
 let best=null,bd=1e9;for(const k in AP){const d=Math.hypot((AP[k].x-me.x),(AP[k].y-me.y)*1.3);if(d<bd){bd=d;best=k}}
 const near=bd<(mob?240:260)?best:null;
 if(near!==active){if(active){cards[active]&&cards[active].classList.remove('on');dockB[active]&&dockB[active].classList.remove('on')}
  active=near;if(active){cards[active]&&cards[active].classList.add('on');dockB[active]&&dockB[active].classList.add('on')}
  setMgo(active);skUpd()}
}
const SK={};document.querySelectorAll('.skt').forEach(i=>SK[i.dataset.k]=i);let hov=null;
document.querySelectorAll('.hot').forEach(h=>{h.addEventListener('mouseenter',()=>{hov=h.dataset.k;skUpd()});h.addEventListener('mouseleave',()=>{hov=null;skUpd()})});
function skUpd(){for(const k in SK)SK[k].classList.toggle('on',k===hov||k===active)}
const mgo=$('mgo');const BC={toro:['#13B5CA','#06202A'],richard:['#C8FF3D','#0E0E0E'],bernie:['#F45A21','#fff'],chaeki:['#2F7A5B','#fff'],elal:['#1F2F86','#fff'],lega6:['#18A37F','#fff'],modi:['#111','#C8FF3D'],yochananof:['#E30613','#fff'],ai:['#1FA4A9','#fff'],logo:['#2D4BFF','#fff']};
function setMgo(k){
 if(!k){mgo.hidden=true;return}
 const r=R[k],lab=k==='logo'?'▶ Meet me · intro film':k==='lega6'?'Enter the LEGA6 jungle →':'Open '+r.title+' →';
 mgo.textContent=lab;mgo.href=k==='logo'?'#about':r.href;mgo.dataset.k=k;const c=BC[k]||['#2D4BFF','#fff'];mgo.style.setProperty('--mc',c[0]);mgo.style.setProperty('--mt',c[1]);mgo.hidden=false;
}
mgo.addEventListener('click',e=>{const k=mgo.dataset.k;if(k==='logo'||k==='lega6'){e.preventDefault();e.stopPropagation();openRide(k)}});
function activate(k,arrived){ if(k==='ai'&&arrived){} }
function walkTo(k){start();const a=AP[k];target={x:a.x,y:a.y};targetK=k;[target.x,target.y]=inWalk(target.x,target.y)}
function start(){}
// pointer: click the ground to walk there, click a ride to walk up to it
function toWorld(cx,cy){const r=stage.getBoundingClientRect();const m=new DOMMatrix(getComputedStyle(world).transform);return [(cx-r.left-m.e)/m.a,(cy-r.top-m.f)/m.d]}
stage.addEventListener('click',e=>{
 if(e.target.closest('.pk-card,.dock,.jungle,.start,a,button:not(.hot)'))return;
 const h=e.target.closest('.hot');if(h){walkTo(h.dataset.k);return}
 const [x,y]=toWorld(e.clientX,e.clientY);[target]=[{x,y}];[target.x,target.y]=inWalk(x,y);targetK=null;
});
Object.entries(dockB).forEach(([k,b])=>b.addEventListener('click',e=>{e.stopPropagation();walkTo(k)}));
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
const gameOn=()=>scrollY<vh*.5&&!overlay&&!document.querySelector('.screen.on');
addEventListener('keydown',e=>{
 if(e.target.closest&&e.target.closest('input,textarea'))return;
 const m=KM[e.code];
 if(m&&gameOn()){keys[m]=1;start();e.preventDefault();return}
 if(e.key==='Enter'&&gameOn()&&active&&document.activeElement===stage){e.preventDefault();openRide(active)}
 if(e.key==='Escape'){if(overlay==='jungle')closeJungle()}
});
addEventListener('keyup',e=>{const m=KM[e.code];if(m)keys[m]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
function openRide(k){if(k==='logo')openIntro();else if(k==='lega6')openJungle();else if(false){}else{const a=cards[k]&&cards[k].querySelector('a.go');if(a)location.href=a.href}}
// ---- LEGA6 jungle ----
function openJungle(){overlay='jungle';jungle.classList.add('on');jungle.setAttribute('aria-hidden','false');if(!jv.src)jv.src=mob?'/lega6/i/film_home_m.mp4':'/lega6/i/film_home.mp4';jv.play().catch(()=>{});$('jx').focus()}
function closeJungle(){overlay=null;jungle.classList.remove('on');jungle.setAttribute('aria-hidden','true');jv.pause();stage.focus({preventScroll:true})}
document.querySelectorAll('[data-jungle]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openJungle()}));
$('jx').addEventListener('click',e=>{e.stopPropagation();closeJungle()});
addEventListener('pointermove',e=>{if(overlay!=='jungle')return;const px=e.clientX/innerWidth-.5,py=e.clientY/innerHeight-.5;dinos.forEach(d=>{const k=+d.dataset.d;d.style.transform=`translate3d(${-px*40*k}px,${-py*30*k}px,0)`})});
// ---- intro screen (ticket booth) ----
const scr=$('screen'),sv=$('sv'),snd=$('snd');
function openIntro(){
 overlay='intro';
 sv.src=(innerWidth<innerHeight)?'/a/hero_v_en.mp4':'/a/hero_en.mp4';sv.muted=true;snd.textContent='Sound on';
 scr.classList.add('on');sv.play().catch(()=>{});$('sx').focus();
}
function closeIntro(){scr.classList.remove('on');sv.pause();overlay=null;stage.focus({preventScroll:true})}
document.querySelectorAll('[data-intro]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(scrollY>10)scrollTo({top:0});openIntro()}));
$('sx').addEventListener('click',closeIntro);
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
 walkers=[];const n=mob?170:340;
 for(let i=0;i<n;i++){
  const ring=F.rings[i%F.rings.length];
  walkers.push({ring,a:Math.random()*6.28,dr:(Math.random()*.06-.03),v:(Math.random()<.5?-1:1)*(.012+Math.random()*.018),ph:Math.random()*6.28,
   c:['#2a1b4a','#3a1f3f','#1f2a4a','#4a2a1f','#262626'][i%5],top:P[i%P.length],bal:Math.random()<.12?P[(i*7)%P.length]:null});
 }
}
const crowd=[];(function(){const C=F.rings[2];let tries=0;while(crowd.length<(mob?70:150)&&tries<4000){tries++;
 const a=Math.random()*6.28,r=.35+Math.random()*.75;const fx=C.cx+Math.cos(a)*C.rx*r*1.25,fy=C.cy+Math.sin(a)*C.ry*r*1.25;
 if(fy<.3||fy>.97)continue;if(Object.values(R).some(q=>{const b=q.hot;return fx>b[0]-.01&&fx<b[0]+b[2]+.01&&fy>b[1]&&fy<b[1]+b[3]+.02}))continue;
 crowd.push({fx,fy,ph:Math.random()*6.28,c:['#2a1b4a','#3a1f3f','#1f2a4a','#4a2a1f','#262626'][crowd.length%5],top:P[crowd.length%P.length],bal:Math.random()<.1?P[(crowd.length*5)%P.length]:null,idle:1})}})();
function person(x,y,h,w,t){
 const sw=w.idle?Math.sin(t*1.5+w.ph)*h*.03:Math.sin(t*6+w.ph)*h*.12;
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
 crowd.forEach(w=>{const per=.8+.4*((w.fy-.3)/.7);person(w.fx*CW,w.fy*CH,(mob?24:20)*per*(CW/1856),w,t)});
 walkers.sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
 walkers.forEach(w=>{if(!reduce)w.a+=w.v*dt;const R0=w.ring;const rx=R0.rx*(1+w.dr),ry=R0.ry*(1+w.dr);
  const fx=R0.cx+Math.cos(w.a)*rx,fy=R0.cy+Math.sin(w.a)*ry;
  const hid=HR.some(b=>fx>b[0]&&fx<b[0]+b[2]&&fy>b[1]&&fy<b[1]+b[3]);w.al=(w.al??(hid?0:1))+((hid?0:1)-(w.al??0))*Math.min(1,dt*3);
  if(w.al<.02)return;
  const x=fx*CW,y=fy*CH;const per=.8+.4*((fy-.3)/.7);
  g.globalAlpha=w.al;person(x,y,(mob?24:20)*per*(CW/1856),w,t);g.globalAlpha=1});
}

// ---- code-driven motion for rides the film leaves still ----
function drawStatics(t){
 const k=SX;
 // MODI-IN: spinning lime globe + two sweeping beams
 const gx=1808*k,gy=1068*k,gr=53*k;
 g.save();g.beginPath();g.arc(gx,gy,gr,0,6.28);g.clip();
 g.strokeStyle='rgba(200,255,61,.85)';g.lineWidth=1.6;g.shadowColor='#C8FF3D';g.shadowBlur=8;
 for(let i=0;i<6;i++){const ph=((t*.35+i/6)%1)*Math.PI;const w=Math.abs(Math.cos(ph))*gr;g.globalAlpha=.25+.6*Math.sin(ph);g.beginPath();g.ellipse(gx,gy,w,gr,0,0,6.28);g.stroke()}
 g.restore();g.globalAlpha=1;
 g.globalCompositeOperation='lighter';
 for(let i=0;i<2;i++){const a=Math.sin(t*.7+i*Math.PI)*.9+(i?.4:-.4),L=260*k;const x=gx,y=gy-gr;
  const gr2=g.createLinearGradient(x,y,x+Math.sin(a)*L,y-Math.cos(a)*L);gr2.addColorStop(0,'rgba(200,255,61,.35)');gr2.addColorStop(1,'rgba(200,255,61,0)');
  g.fillStyle=gr2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a-.07)*L,y-Math.cos(a-.07)*L);g.lineTo(x+Math.sin(a+.07)*L,y-Math.cos(a+.07)*L);g.closePath();g.fill()}
 // LEGA6: drop-tower ring riding up and down the bone tower
 const ty=(990+125*(1-Math.cos(t*.9)))*k,tx=715*k;
 const rg=g.createRadialGradient(tx,ty,0,tx,ty,60*k);rg.addColorStop(0,'rgba(61,242,181,.55)');rg.addColorStop(1,'rgba(61,242,181,0)');g.fillStyle=rg;g.fillRect(tx-60*k,ty-60*k,120*k,120*k);
 g.globalCompositeOperation='source-over';
 g.strokeStyle='#3DF2B5';g.lineWidth=4*k;g.shadowColor='#3DF2B5';g.shadowBlur=14;g.beginPath();g.ellipse(tx,ty,48*k,13*k,0,0,6.28);g.stroke();
 for(let i=0;i<10;i++){const a=i/10*6.28+t*.6;g.fillStyle=i%2?'#ECFFF6':'#3DF2B5';g.beginPath();g.arc(tx+Math.cos(a)*48*k,ty+Math.sin(a)*13*k,2.6*k,0,6.28);g.fill()}
 g.shadowBlur=0;
 // Ticket booth: crystal ball pulse with orbiting sparks
 const bx=1260*k,by=1268*k,p=.5+.5*Math.sin(t*2.2);
 g.globalCompositeOperation='lighter';
 const cb=g.createRadialGradient(bx,by,0,bx,by,(40+20*p)*k);cb.addColorStop(0,`rgba(255,236,190,${.35+.35*p})`);cb.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=cb;g.beginPath();g.arc(bx,by,(40+20*p)*k,0,6.28);g.fill();
 for(let i=0;i<5;i++){const a=t*1.6+i*1.256;g.fillStyle='rgba(255,230,170,.9)';g.beginPath();g.arc(bx+Math.cos(a)*36*k,by+Math.sin(a)*12*k-6*k,1.8*k,0,6.28);g.fill()}
 g.globalCompositeOperation='source-over';
 // Yochananof: the queue number ticks over
 const n=String(40+Math.floor(t/2.4)%60).padStart(3,'0');
 g.fillStyle='#1a0505';g.fillRect(1214*k,478*k,34*k,17*k);
 g.fillStyle='#FF2A2A';g.shadowColor='#FF2A2A';g.shadowBlur=6;g.font=`700 ${13*k}px "JetBrains Mono",monospace`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,1231*k,487*k);g.shadowBlur=0;g.textAlign='start';
 g.globalCompositeOperation='lighter';
}
const hx={};function hexa(h,a){let c=hx[h];if(!c){const n=parseInt(h.slice(1),16);c=hx[h]=[n>>16,(n>>8)&255,n&255]}return `rgba(${c[0]},${c[1]},${c[2]},${a})`}
// living video layer (whole park, loops)
const hv=document.getElementById('hv');
if(hv&&!reduce&&window.PARK_VIDEO){hv.src=innerWidth<760?'/park/walk/hero_m.mp4':'/park/walk/hero.mp4';hv.addEventListener('playing',()=>hv.classList.add('on'));hv.play().catch(()=>{});}

// one short looping film per ride, masked to the ride itself
if(!reduce)document.querySelectorAll('video.rv').forEach(v=>{v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('on'),{once:true});v.play().catch(()=>{})});
// boot
const bg=$('bg');
const startTw=()=>initTw();if(bg.complete)startTw();else bg.addEventListener('load',startTw);
initWalkers();
let lt=0,vis=true;
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(stage);
function loop(now){const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;
 if(vis){step(dt);applyCam(dt);drawFx(now)}
 requestAnimationFrame(loop)}
addEventListener('resize',()=>{vw=stage.clientWidth;vh=stage.clientHeight;mob=vw<760});
requestAnimationFrame(loop);
})();
