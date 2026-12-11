(() => {
 const D = window.RIDES, byK = Object.fromEntries(D.map(r => [r.k, r]));
 const coarse = matchMedia('(hover:none)').matches, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
 const $ = id => document.getElementById(id);
 // living rides: packed video (colour left, alpha right) drawn into a canvas over the still
 const live = {};
 function wake(btn) {
  if (rm) return; const k = btn.dataset.k, r = byK[k]; let L = live[k];
  if (!L) { const v = document.createElement('video'); v.src = '/park/v2/' + k + '.mp4'; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
   const cv = document.createElement('canvas'); const img = btn.querySelector('img');
   btn.insertBefore(cv, img.nextSibling);
   const ctx = cv.getContext('2d', { willReadFrequently: true }); const tmp = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
   L = live[k] = { v, cv, ctx, tmp, run: false, ok: false }; place();
   v.addEventListener('loadeddata', () => { L.ok = true; const W = Math.min(640, v.videoWidth / 2), H = Math.round(W * v.videoHeight / (v.videoWidth / 2)); cv.width = W; cv.height = H; tmp.canvas.width = W; tmp.canvas.height = H; });
   v.addEventListener('error', () => { L.dead = true; });
  }
  if (L.dead) return; L.run = true; btn.classList.add('live'); L.v.play().catch(() => { L.dead = true; btn.classList.remove('live'); });
  const draw = () => { if (!L.run) return; if (L.ok && L.v.readyState >= 2) { const W = L.cv.width, H = L.cv.height, vw = L.v.videoWidth / 2, vh = L.v.videoHeight;
    L.ctx.drawImage(L.v, 0, 0, vw, vh, 0, 0, W, H); L.tmp.drawImage(L.v, vw, 0, vw, vh, 0, 0, W, H);
    const c = L.ctx.getImageData(0, 0, W, H), a = L.tmp.getImageData(0, 0, W, H).data; for (let i = 3; i < c.data.length; i += 4) c.data[i] = a[i - 3]; L.ctx.putImageData(c, 0, 0); }
   requestAnimationFrame(draw); };
  draw();
 }
 function sleep(btn) { const L = live[btn.dataset.k]; btn.classList.remove('live'); if (L) { L.run = false; L.v.pause(); } }
 // position the video canvas: same box as the 1024 frame mapped onto the still
 document.querySelectorAll('.ride').forEach(btn => {
  const r = byK[btn.dataset.k];
  if (!coarse) { btn.addEventListener('mouseenter', () => wake(btn)); btn.addEventListener('mouseleave', () => sleep(btn)); btn.addEventListener('focus', () => wake(btn)); btn.addEventListener('blur', () => sleep(btn)); }
  btn.addEventListener('click', () => openCard(r.k));
 });
 // fix canvas offsets once images have size
 const place = () => document.querySelectorAll('.ride').forEach(btn => { const r = byK[btn.dataset.k], L = live[r.k]; if (!L) return; const img = btn.querySelector('img'); const w = img.clientWidth, h = img.clientHeight;
  L.cv.style.width = (w * r.vw) + 'px'; L.cv.style.left = (-w * r.vx) + 'px'; L.cv.style.top = (-h * r.vy) + 'px'; });
 const ro = new ResizeObserver(place); ro.observe(document.getElementById('stage'));
 // card
 const card = $('card'); let cur = 0;
 function openCard(k) { cur = D.findIndex(r => r.k === k); const r = D[cur];
  card.style.setProperty('--c', r.c); $('cImg').src = r.img; $('cImg').alt = r.title + ' product'; $('cNo').textContent = r.no; $('cKind').textContent = r.kind; $('cTitle').textContent = r.title; $('cBy').textContent = r.by; $('cText').textContent = r.text; $('cRole').textContent = r.role;
  $('cTags').innerHTML = r.tags.map(t => `<span>${t}</span>`).join(''); $('cLink').href = r.href; card.classList.add('on'); document.querySelectorAll('.ride').forEach(b => b.classList.toggle('on', b.dataset.k === k)); $('cClose').focus({ preventScroll: true }); }
 function close() { card.classList.remove('on'); document.querySelectorAll('.ride.on').forEach(b => b.classList.remove('on')); }
 $('cClose').addEventListener('click', close); card.addEventListener('click', e => { if (e.target === card) close(); });
 $('cPrev').addEventListener('click', () => openCard(D[(cur + D.length - 1) % D.length].k)); $('cNext').addEventListener('click', () => openCard(D[(cur + 1) % D.length].k));
 addEventListener('keydown', e => { if (!card.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') $('cNext').click(); if (e.key === 'ArrowLeft') $('cPrev').click(); });
 // phones: start with the park centred, rides gently alive in turn
 if (coarse) { const sc = document.querySelector('.scroller'); requestAnimationFrame(() => sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2); }
})();
