(() => {
  const root = document.getElementById('hs');
  if (!root) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const blue = $('.hs-blue'), pink = $('.hs-pink'), out = $('.hs-out');
  const mark = $('.hs-mark'), me = $('.hs-me'), toro = $('.hs-toro');
  const wt = $('.hs-wt'), wg = $('.hs-wg'), blueSay = $('.hs-blue .hs-say'), pinkSay = $('.hs-pink .hs-say');
  let W = innerWidth, H = innerHeight, fs = 0;
  const layout = () => { W = innerWidth; H = innerHeight; fs = Math.min(W * (W < 761 ? .34 : .27), H * .5); wt.setAttribute('font-size', fs); wt.setAttribute('y', H * .9); };
  layout(); addEventListener('resize', layout);
  const cast = $$('.hs-c'); const castWrap = $('.hs-cast'), info = $('.hs-info');
  const INFO = [
    ['TORO','Booking SaaS for small businesses','Brand, mascot, product UX and the code behind it','/work/toro/'],
    ['Bernie','AI nutrition coach in WhatsApp','Character, conversation design and the product','/work/bernie/'],
    ['Richard','Household budget butler','Fintech product, brand and app, end to end','/work/richard/'],
    ['LEGA6','My software studio','Identity, 3D world and the website','/work/lega6/'],
    ['Me','Design lead, Haifa','I design it, then I build it. That is the whole trick','#about']];
  let act = -1; const fg1 = $('.hs-fg1'), fg2 = $('.hs-fg2'), codeWin = $('.hs-code'); const yW = $('.hs-y'), eW = $('.hs-mark em'); const scene = matchMedia('(min-width:761px)').matches ? $('.hs-scene') : null;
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
    if (fg1) fg1.style.transform = `translate3d(${sx * -70}px,${sy * -30 - a1 * 30}vh,0)`;
    if (fg2) fg2.style.transform = `translate3d(${sx * -90}px,${sy * -40 - a1 * 40}vh,0)`;
    if (codeWin) codeWin.style.translate = `${sx * -40}px ${sy * -24 - a1 * 25}vh`;
    mark.style.transform = `translate3d(${sx * -14}px,${-a1 * 10}vh,0)`;
    if (yW) yW.style.transform = `translateX(${-a1 * 30}vw)`; if (eW) eW.style.transform = `translateX(${a1 * 30}vw)`;
    me.style.transform = `translate3d(${sx * 18}px,${sy * 6}px,0) scale(${1 + a1 * .06})`;
    toro.style.translate = `${sx * 30}px ${sy * 10}px`;
    if (scene) scene.style.transform = `translate(-50%,-50%) translate3d(0,${a1 * 6}%,0) scale(${1 + a1 * .08})`;
    // 2 · blue rises, sentence writes itself
    const b = io(seg(p, .14, .26)); blue.style.clipPath = `inset(${(1 - b) * 100}% 0 0 0)`;
    // 3 · the word is a window into the pink room; then we fly through it
    pink.style.visibility = p > .14 ? 'visible' : 'hidden';
    const g = ease(seg(p, .38, .5));                       // word rises into place
    const z = Math.pow(seg(p, .52, .64), 2);              // then grows until it is the whole screen
    const sc = 1 + z * 38, ox = W * .5 - fs * .62, oy = H * .9 - fs * .32;
    wg.setAttribute('transform', `translate(${ox} ${oy + (1 - g) * fs}) scale(${sc}) translate(${-ox} ${-oy})`);
    wt.style.opacity = g > 0 ? 1 : 0;
    blueSay.style.opacity = 1 - seg(p, .5, .56);
    if (blue) blue.style.visibility = z >= 1 ? 'hidden' : 'visible';
    cast.forEach((el, i) => { const k = ease(seg(p, .36 + i * .02, .5 + i * .02)); el.style.transform = `translate3d(0,${(1 - k) * 60}%,0)`; el.classList.toggle('on', p > .7); });
    pinkSay.style.opacity = act >= 0 ? 0 : seg(p, .6, .66);
    const ai = p < .74 ? -1 : Math.min(4, Math.floor(seg(p, .74, .97) * 5));
    if (ai !== act) {
      act = ai; castWrap.classList.toggle('focus', ai >= 0); pink.classList.toggle('sel', ai >= 0); info.classList.toggle('on', ai >= 0);
      cast.forEach((el, i) => el.classList.toggle('act', i === ai));
      if (ai >= 0) { const d = INFO[ai]; info.querySelector('.hs-in-n').textContent = `0${ai + 1} / 05`; info.querySelector('.hs-in-t').textContent = d[0]; info.querySelector('.hs-in-k').textContent = d[1]; info.querySelector('.hs-in-d').textContent = d[2]; info.querySelector('.hs-in-a').href = d[3]; }
    }
    cast.forEach((el, i) => { if (p < .52) return; const on = i === act; el.style.transform = `translate3d(0,${on ? -4 : 0}%,0) scale(${act < 0 ? 1 : on ? 1.22 : .9})`; });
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

  /* the code window types itself */
  const codeEl = root.querySelector('.hs-code code');
  const lines = [
    ['c','// design it, then ship it'],
    ['k','export const ','t','Hero','',' = () => ('],
    ['','  <','t','Stage','',' brand=','s','"yuval"','','>'],
    ['','    <','t','Character','',' name=','s','"TORO"','',' />'],
    ['','    <','t','Headline','','>','s','design & code','','</','t','Headline','','>'],
    ['','  </','t','Stage','','>'],
    ['',')'],
  ];
  const esc = t => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const flat = lines.map(l => { const parts = []; for (let i = 0; i < l.length; i += 2) parts.push([l[i], l[i + 1]]); return parts; });
  let li = 0, ci = 0;
  function render(full) {
    let html = '';
    flat.forEach((parts, i) => {
      if (i > li) return;
      let budget = i < li ? Infinity : ci;
      parts.forEach(([cls, txt]) => { if (budget <= 0) return; const t = txt.slice(0, budget); budget -= txt.length; html += cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t); });
      html += i < li ? '\n' : '<span class="cur"></span>';
    });
    if (codeEl) codeEl.innerHTML = html;
  }
  function typeTick() {
    const len = flat[li].reduce((n, [, t]) => n + t.length, 0);
    ci += 2;
    if (ci >= len) { if (li === flat.length - 1) { ci = 999; render(); setTimeout(() => { li = 0; ci = 0; typeTick(); }, 4200); return; } li++; ci = 0; }
    render(); setTimeout(typeTick, ci === 0 ? 260 : 45);
  }
  if (codeEl) { if (rm) { li = flat.length - 1; ci = 999; render(); } else setTimeout(typeTick, 2300); }

  /* design <-> code */
  const sw = root.querySelector('.hs-swap');
  if (sw && !rm) setInterval(() => { sw.style.opacity = 0; setTimeout(() => { const c = !sw.classList.contains('code'); sw.classList.toggle('code', c); sw.textContent = c ? 'code' : 'design'; sw.style.opacity = 1; }, 220); }, 3200);
  read(); tick();
})();
