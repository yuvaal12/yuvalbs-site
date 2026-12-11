/* Transparent character loops (packed alpha: colour left half, alpha right half) + depth parallax */
(function () {
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2((p.x+1.)*.5,(1.-p.y)*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float x=clamp(v.x,.004,.996)*.5;vec3 c=texture2D(t,vec2(x,v.y)).rgb;float a=texture2D(t,vec2(x+.5,v.y)).r;a=smoothstep(.06,.94,a);gl_FragColor=vec4(c*a,a);}';

  function alphaVideo(el) {
    const src = el.dataset.alpha, cv = el.querySelector('canvas'), img = el.querySelector('img');
    if (rm || !cv || matchMedia('(pointer:coarse)').matches) return;
    const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (type, s) => { const o = gl.createShader(type); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const vid = document.createElement('video');
    Object.assign(vid, { muted: true, loop: true, playsInline: true, preload: 'auto', crossOrigin: 'anonymous' });
    vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
    let ready = false, on = false;
    const draw = () => {
      if (vid.readyState >= 2) {
        if (cv.width !== vid.videoWidth / 2) { cv.width = vid.videoWidth / 2; cv.height = vid.videoHeight; gl.viewport(0, 0, cv.width, cv.height); }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!ready) { ready = true; el.classList.add('live'); }
      }
      if (on) (vid.requestVideoFrameCallback ? vid.requestVideoFrameCallback(draw) : requestAnimationFrame(draw));
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (!vid.src) vid.src = src; on = true; vid.play().then(draw).catch(() => {}); }
      else { on = false; vid.pause(); }
    }), { rootMargin: '120px' });
    io.observe(el);
  }
  document.querySelectorAll('[data-alpha]').forEach(alphaVideo);
  if (matchMedia('(pointer:coarse)').matches) { const rv = document.getElementById('roomv'); if (rv) { rv.pause(); rv.removeAttribute('autoplay'); rv.querySelectorAll('source').forEach(x => x.remove()); rv.load(); } }

  /* depth parallax: pointer (fine pointers) + scroll */
  const layers = [...document.querySelectorAll('[data-depth]')];
  if (!layers.length || rm) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  let mx = 0, my = 0, tx = 0, ty = 0, sy = scrollY;
  if (fine) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  addEventListener('scroll', () => { sy = scrollY; }, { passive: true });
  (function loop() {
    tx += (mx - tx) * .06; ty += (my - ty) * .06;
    for (const l of layers) {
      const d = parseFloat(l.dataset.depth);
      const x = tx * d * 60, y = ty * d * 40 - sy * d * .35;
      l.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    }
    requestAnimationFrame(loop);
  })();
})();
