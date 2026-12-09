/* Barkan · motion layer: word reveals, depth gauge, strata, 3D auger (three.js) */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* split headings into words for the reveal */
  $$('.sw').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'); w.className = 'w';
          const c = document.createElement('span'); c.className = 'c'; c.style.setProperty('--i', i++); c.textContent = t;
          w.appendChild(c); f.appendChild(w);
        });
        n.replaceWith(f);
      }
    });
    walk(el);
  });
  $$('.card,.values>div,.pj figure,.photo,.facts li,.form').forEach(e => e.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.sw,.rv').forEach(e => io.observe(e));
  requestAnimationFrame(() => $('.hero .sw') && $('.hero .sw').classList.add('in'));

  /* header, gauge, hero parallax */
  const top = $('.top'), gauge = $('.gauge'), fill = $('.g-fill'), dep = $('#depth'), lay = $('#layer'), heroImg = $('.hero-bg img');
  const secs = $$('[data-layer]');
  const MAXD = 30; // gauge metres over the whole page (visual metaphor)
  let sy = scrollY;
  function onScroll() {
    sy = scrollY;
    const H = document.documentElement.scrollHeight - innerHeight, p = H > 0 ? Math.min(1, sy / H) : 0;
    top.classList.toggle('solid', sy > 40);
    gauge.classList.toggle('on', sy > innerHeight * .5);
    fill.style.top = (p * 100).toFixed(1) + '%';
    dep.textContent = (p * MAXD).toFixed(1);
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .5) cur = s;
    if (lay.textContent !== cur.dataset.layer) lay.textContent = cur.dataset.layer;
    gauge.classList.toggle('dark', cur.matches('.projects,.clients'));
    if (heroImg && !RM && sy < innerHeight * 1.2) heroImg.style.transform = `scale(1.08) translate3d(0,${(sy * .18).toFixed(1)}px,0)`;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* form: front-end only in this prototype */
  const form = $('#form'), msg = $('#fmsg');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.name.value.trim() && /^0\d{8,9}$/.test(form.phone.value.replace(/\D/g, ''));
    msg.textContent = ok ? 'תודה, נחזור אליכם בהקדם.' : 'נא למלא שם ומספר טלפון תקין.';
  });

  /* lazy videos (hero dust/haze, groundwater) fade in over their still */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: '200px' });
  if (!RM) $$('video[data-src]').forEach(v => vio.observe(v));

  /* depth: plates drift slower than the page, the drill string turns with the scroll */
  const plates = $$('.plate'), shaft = $('.shaft i');
  let ticking = false;
  function depth() {
    ticking = false;
    if (RM) return;
    const vh = innerHeight;
    for (const p of plates) {
      const r = p.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const k = (r.top + r.height / 2 - vh / 2) / vh;
      p.firstElementChild.style.transform = `translate3d(0,${(k * -9).toFixed(2)}%,0) scale(1.06)`;
      const v = p.querySelector('video'); if (v) v.style.transform = p.firstElementChild.style.transform;
    }
    if (shaft) shaft.style.setProperty('--spin', (scrollY * .9).toFixed(1) + 'px');
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(depth); } }, { passive: true });
  depth();

  /* v3 depth stage (GSAP) */
  const G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST && !RM && $('.stage')) {
    G.registerPlugin(ST);
    const mob = matchMedia('(max-width:760px)').matches;
    G.set('.st-rig', { xPercent: mob ? -62 : -58 });
    const intro = G.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.st-sky', { scale: 1.18, duration: 2.2, ease: 'power2.out' }, 0)
         .from('.st-title span', { yPercent: 40, opacity: 0, duration: 1.4, stagger: .12 }, .2)
         .from('.st-rig', { yPercent: 14, opacity: 0, duration: 1.6 }, .35)
         .from('.st-ground', { y: 120, duration: 1.6 }, .3)
         .from('.st-copy > *, .st-meta', { y: 24, opacity: 0, duration: 1, stagger: .08 }, .9);
    /* rig turntable: 45 keyed frames scrubbed by scroll */
    const rig = $('.st-rig'), cv = rig.querySelector('canvas'), cx = cv.getContext('2d'), N = 45, fr = [];
    let cur = -1, want = 0;
    const draw = i => { const im = fr[i]; if (!im || !im.complete || !im.naturalWidth) return false; cx.clearRect(0, 0, 437, 900); cx.drawImage(im, 0, 0, 437, 900); cur = i; return true; };
    const load = () => { for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = 'async'; im.src = `i/rig/${String(i).padStart(2, '0')}.webp`; im.onload = () => { if (i === want && draw(i)) rig.classList.add('seq'); }; fr[i] = im; } };
    if (document.readyState === 'complete') setTimeout(load, 300); else addEventListener('load', () => setTimeout(load, 300));
    const seek = p => { want = Math.min(N - 1, Math.round(p * 1.6 * (N - 1))); if (want !== cur && draw(want)) rig.classList.add('seq'); };
    const tl = G.timeline({ scrollTrigger: { trigger: '.stage', start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: s => seek(s.progress) } });
    tl.to('.st-sky', { scale: 1.12, yPercent: -4, ease: 'none' }, 0)
      .to('.st-title', { yPercent: -28, scale: .92, opacity: .25, ease: 'none' }, 0)
      .to('.st-rig', { scale: mob ? 1.25 : 1.4, yPercent: 10, ease: 'none' }, 0)
      .to('.st-ground', { y: () => -innerHeight * (mob ? .72 : .92), ease: 'none' }, 0)
      .to('.st-copy, .st-meta', { opacity: 0, y: -30, ease: 'none', duration: .18 }, 0)
      .from('.st-under', { opacity: 0, y: 80, ease: 'none', duration: .35 }, .3);
    document.querySelectorAll('[data-count]').forEach(el => {
      const n = +el.dataset.count, o = { v: 0 };
      G.to(o, { v: n, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => { el.textContent = Math.round(o.v); } });
    });
  }
})();
