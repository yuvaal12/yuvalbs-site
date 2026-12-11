(() => {
  const root = document.getElementById('hs');
  if (!root) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const blue = $('.hs-blue'), pink = $('.hs-pink'), out = $('.hs-out');
  const mark = $('.hs-mark'), me = $('.hs-me'), toro = $('.hs-toro'), big = $('.hs-big');
  const peeks = $$('.hs-peek'), cast = $$('.hs-c'); const yW = $('.hs-y'), eW = $('.hs-mark em'); const scene = matchMedia('(min-width:761px)').matches ? $('.hs-scene') : null;
  const says = $$('.hs-say').map(el => ({ el, w: [...el.querySelectorAll('w')], a: +el.dataset.a, b: +el.dataset.b }));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const nav = document.querySelector('.nav'), de = document.documentElement;
  let inView = true;
  let target = 0, p = 0, raf = 0, mx = 0, my = 0, sx = 0, sy = 0;
  const read = () => { const r = root.getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight)); inView = r.bottom > 70; if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !rm) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  function tick() {
    raf = 0;
    p += (target - p) * (rm ? 1 : .18); if (Math.abs(target - p) < .0004) p = target;
    sx += (mx - sx) * .08; sy += (my - sy) * .08;
    // 1 · the set
    const a1 = seg(p, 0, .2);
    mark.style.transform = `translate3d(${sx * -14}px,${-a1 * 10}vh,0)`;
    if (yW) yW.style.transform = `translateX(${-a1 * 30}vw)`; if (eW) eW.style.transform = `translateX(${a1 * 30}vw)`;
    me.style.transform = `translate3d(${sx * 18}px,${sy * 6}px,0) scale(${1 + a1 * .06})`;
    toro.style.translate = `${sx * 30}px ${sy * 10}px`;
    if (scene) scene.style.transform = `translate(-50%,-50%) translate3d(0,${a1 * 6}%,0) scale(${1 + a1 * .08})`;
    // 2 · blue rises, sentence writes itself
    const b = io(seg(p, .14, .26)); blue.style.clipPath = `inset(${(1 - b) * 100}% 0 0 0)`;
    // 3 · giant word with the cast peeking
    const g = ease(seg(p, .4, .56)); big.style.transform = `translate3d(0,${(1 - g) * 60}%,0)`;
    peeks.forEach((el, i) => { const k = ease(seg(p, .44 + i * .025, .6 + i * .02)); el.style.transform = `translate3d(0,${(1 - k) * 110 + Math.sin(performance.now() / 600 + i) * 2}%,0) rotate(${(i % 2 ? 1 : -1) * (1 - k) * 8}deg)`; });
    // 4 · pink, the cast behind the table
    const c = io(seg(p, .62, .72)); pink.style.clipPath = `inset(${(1 - c) * 100}% 0 0 0)`;
    cast.forEach((el, i) => { const k = ease(seg(p, .68 + i * .03, .8 + i * .025)); el.style.transform = `translate3d(0,${(1 - k) * 70}%,0)`; el.classList.toggle('on', k > .95); });
    // sentences
    says.forEach(s => { const t = seg(p, s.a, s.b), n = Math.round(t * s.w.length); s.w.forEach((w, i) => w.classList.toggle('on', i < n)); });
    out.style.opacity = seg(p, .94, 1);
    if (nav) nav.classList.toggle('on-room', inView && target < .64);
    de.classList.toggle('in-hero', inView && target < .97);
    if (Math.abs(target - p) > .0004 || Math.abs(mx - sx) > .001) raf = requestAnimationFrame(tick);
  }
  setTimeout(() => root.classList.add('go'), document.documentElement.classList.contains('ld-quick') ? 250 : 1500);
  const plate = root.querySelector('video.hs-plate');
  if (plate && !rm && matchMedia('(min-width:761px)').matches) { plate.src = '/work/room_bg.mp4'; plate.play().catch(() => {}); new IntersectionObserver(e => e[0].isIntersecting ? plate.play().catch(() => {}) : plate.pause()).observe(root); }
  read(); tick();
})();
