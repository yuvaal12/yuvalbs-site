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
    fill.style.height = (p * 100).toFixed(1) + '%';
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
})();
