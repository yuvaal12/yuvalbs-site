(() => {
 const D = window.RIDES, byK = Object.fromEntries(D.map(r => [r.k, r]));
 const $ = id => document.getElementById(id), rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
 const stage = $('stage'), cv = $('fx');
 // ---- WebGL: every ride is a transparent video (colour left half, alpha right half), always alive ----
 const gl = cv.getContext('webgl', { premultipliedAlpha: false, alpha: true });
 const items = [];
 if (gl && !rm) {
  const vs = 'attribute vec2 p;uniform vec4 r;varying vec2 uv;void main(){uv=vec2(p.x,1.-p.y);vec2 q=r.xy+p*r.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}';
  const fs = 'precision mediump float;uniform sampler2D t;uniform float a;varying vec2 uv;void main(){vec3 c=texture2D(t,vec2(uv.x*.5,1.-uv.y)).rgb;float al=texture2D(t,vec2(.5+uv.x*.5,1.-uv.y)).r;al=smoothstep(.25,.7,al)*a;gl_FragColor=vec4(c,al);}';
  const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uA = gl.getUniformLocation(pr, 'a');
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  D.forEach(r => { if (!r.vid) return; const v = document.createElement('video'); v.src = r.vid; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.crossOrigin = 'anonymous';
   const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
   const it = { r, v, tx, ok: false, a: 0, el: document.querySelector(`.ride[data-k="${r.k}"]`) };
   v.addEventListener('playing', () => { it.ok = true; it.el.classList.add('vid'); });
   v.addEventListener('error', () => { it.dead = true; });
   items.push(it); });
  const io = new IntersectionObserver(es => es.forEach(e => items.forEach(it => { if (e.isIntersecting) it.v.play().catch(() => { }); else it.v.pause(); })), { threshold: .05 }); io.observe(stage);
  const size = () => { const b = stage.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d); gl.viewport(0, 0, cv.width, cv.height); };
  new ResizeObserver(size).observe(stage); size();
  const frame = () => { requestAnimationFrame(frame); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
   for (const it of items) { if (!it.ok || it.dead || it.v.readyState < 2) continue; it.a = Math.min(1, it.a + .05);
    gl.bindTexture(gl.TEXTURE_2D, it.tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, it.v);
    let { x, y, w, h } = it.r; if (it.r.k === 'ai') { const ar = (1008 / 2) / 1000, hh = h * .72, ww = hh * ar * (stage.clientHeight / stage.clientWidth); x = x + (w - ww) / 2; y = y + h * .14; w = ww; h = hh; }
    const sc = it.el.classList.contains('hov') ? 1.04 : 1; const cx = x + w / 2, by = y + h; w *= sc; h *= sc; x = cx - w / 2; y = by - h;
    gl.uniform4f(uR, x, y, w, h); gl.uniform1f(uA, it.a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } };
  frame();
 }
 // ---- hover and click ----
 document.querySelectorAll('.night .ride').forEach(el => { const hot = el.querySelector('.hot');
  hot.addEventListener('mouseenter', () => el.classList.add('hov')); hot.addEventListener('mouseleave', () => el.classList.remove('hov'));
  hot.addEventListener('focus', () => el.classList.add('hov')); hot.addEventListener('blur', () => el.classList.remove('hov'));
  hot.addEventListener('click', () => openCard(el.dataset.k)); });
 // ---- card ----
 const card = $('card'); let cur = 0;
 function openCard(k) { cur = D.findIndex(r => r.k === k); const r = D[cur];
  card.style.setProperty('--c', r.c); $('cImg').src = r.img; $('cImg').alt = r.title + ' product'; $('cNo').textContent = r.no; $('cKind').textContent = r.kind; $('cTitle').textContent = r.title; $('cBy').textContent = r.by; $('cText').textContent = r.text; $('cRole').textContent = r.role;
  $('cTags').innerHTML = r.tags.map(t => `<span>${t}</span>`).join(''); $('cLink').href = r.href; card.classList.add('on'); $('cClose').focus({ preventScroll: true }); }
 const close = () => card.classList.remove('on');
 $('cClose').addEventListener('click', close); card.addEventListener('click', e => { if (e.target === card) close(); });
 $('cPrev').addEventListener('click', () => openCard(D[(cur + D.length - 1) % D.length].k)); $('cNext').addEventListener('click', () => openCard(D[(cur + 1) % D.length].k));
 addEventListener('keydown', e => { if (!card.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') $('cNext').click(); if (e.key === 'ArrowLeft') $('cPrev').click(); });
 // header turns light after the dark hero
 const bar = $('bar'); new IntersectionObserver(([e]) => bar.classList.toggle('dark', e.isIntersecting), { rootMargin: '-60px 0px -90% 0px' }).observe($('park'));
 if (matchMedia('(max-width:900px)').matches) { const p = $('nscroll'); requestAnimationFrame(() => p.scrollLeft = (p.scrollWidth - p.clientWidth) / 2); }
})();
