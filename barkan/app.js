(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BK = (window.BK = window.BK || { depth: 0 });
  const G = window.gsap, ST = window.ScrollTrigger;

  /* split headings into words (no letter splitting: Hebrew ligatures stay intact) */
  $$('.split').forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w"><span>${w}</span></span>`).join(' ');
  });

  /* scroll → depth (piecewise linear between section tops) */
  const secs = $$('.ch[data-depth]');
  const hudD = $('#hudD'), hudL = $('#hudL'), bar = $('#hudBar'), top = $('.top'), hud = $('.hud');
  const MAX = 44;
  const stratum = dd => { const S = BK.strata; if (!S) return ''; if (dd < 0.3) return 'פני הקרקע'; for (const s of S) if (-dd > s.bot) return s.name; return S[S.length - 1].name; };
  function onScroll() {
    const line = scrollY + innerHeight * 0.55;
    let dd = 0;
    for (let i = 0; i < secs.length; i++) {
      const a = secs[i], b = secs[i + 1];
      const ta = a.offsetTop, da = +a.dataset.depth;
      if (!b) { dd = da; break; }
      const tb = b.offsetTop, db = +b.dataset.depth;
      if (line < tb) { dd = da + (db - da) * Math.max(0, Math.min(1, (line - ta) / (tb - ta))); break; }
    }
    if (scrollY < innerHeight * 0.35) dd = Math.max(0, (scrollY / (innerHeight * 0.35)) * 0.6);
    BK.depth = dd;
    hudD.textContent = dd.toFixed(1);
    bar.style.transform = `scaleY(${Math.min(1, dd / MAX).toFixed(4)})`;
    const nm = stratum(dd); if (hudL.textContent !== nm) hudL.textContent = nm;
    top.classList.toggle('solid', scrollY > 40);
    const inSolid = $$('.solid').some(s => { const r = s.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; });
    hud.classList.toggle('on', scrollY > innerHeight * 0.3 && !inSolid);
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  /* motion */
  if (G && ST && !RM) {
    G.registerPlugin(ST);
    const tl = G.timeline({ defaults: { ease: 'expo.out' }, delay: 0.25 });
    tl.from('.h1b .ln > span', { yPercent: 105, duration: 1.6, stagger: 0.12 })
      .from('.h1s, .hero-f > *, .cue', { opacity: 0, y: 18, duration: 1.2, stagger: 0.08 }, 0.5)
      .from('.top', { opacity: 0, y: -12, duration: 1 }, 0.6);
    G.to('.hero .wrap', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });
    $$('.split').forEach(h => G.from(h.querySelectorAll('.w > span'), { yPercent: 110, duration: 1.2, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    $$('.idx, .body, .stats li, .vals li, .mlist li, .links, .pj li, .logos li, .ct li, .form, .all').forEach(el =>
      G.from(el, { opacity: 0, y: 26, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    $$('.pj figure img').forEach(im => G.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: im.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: 0 };
      G.to(o, { v: n, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) }); });
  }

  /* form: front-end only in this prototype */
  const form = $('#form'), msg = $('#fmsg');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.name.value.trim() && /^0\d{8,9}$/.test(form.phone.value.replace(/\D/g, ''));
    msg.textContent = ok ? 'תודה, נחזור אליכם בהקדם' : 'נא למלא שם וטלפון תקין';
    msg.classList.toggle('err', !ok);
  });
})();
