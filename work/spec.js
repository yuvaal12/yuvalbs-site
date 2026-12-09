/* Design / Spec mode: reveals the grid, type specs, sizes and tokens of the page itself */
(function () {
  const root = document.documentElement;
  const btns = document.querySelectorAll('[data-mode]');
  const SEL = 'h1, .sec-h h2, .cs h2, .card-t h3, .lede, .btn, .card-img, .film video, .reel, .cover, .g-wide, .g-proc > div, .g-flow, .kit, .brand, .meta, .foot-h, .next b, .lead-g > div, .more-i, .tok, .ai-m, .lab-m, .gmarks';
  const fam = f => f.split(',')[0].replace(/["']/g, '');
  const px = v => Math.round(parseFloat(v));
  function label(el) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    const tag = el.tagName.toLowerCase();
    if (/^h[1-3]$/.test(tag) || el.matches('.lede, .foot-h, .next b, .brand')) {
      const lh = cs.lineHeight === 'normal' ? 'auto' : (parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)).toFixed(2);
      const kind = el.matches('.lede') ? 'Body L' : el.matches('.brand') ? 'Logo' : tag.toUpperCase();
      return `${kind} · ${fam(cs.fontFamily)} ${cs.fontWeight} · ${px(cs.fontSize)}px / ${lh}`;
    }
    if (el.matches('.btn')) return `Button · ${px(r.height)}h · pill · ${el.classList.contains('ghost') ? 'ghost' : 'solid'}`;
    if (el.matches('.lead-g > div, .more-i')) return `Block · ${px(r.width)}w`;
    if (el.matches('.meta, .tok, .gmarks')) return `Grid · ${cs.gridTemplateColumns.split(' ').length} col · gap ${px(cs.columnGap || 0)}`;
    if (el.matches('.g-flow')) return 'Flow · ordered list · last step = accent';
    if (el.matches('.kit')) return 'Live React · RTL';
    return `Media · ${px(r.width)}×${px(r.height)} · r${px(cs.borderTopLeftRadius) || 0}`;
  }
  function annotate() {
    document.querySelectorAll(SEL).forEach(el => { el.setAttribute('data-spec', label(el)); });
  }
  function clear() { document.querySelectorAll('[data-spec]').forEach(el => el.removeAttribute('data-spec')); }
  function set(mode, save) {
    const on = mode === 'spec';
    root.classList.toggle('spec', on);
    document.querySelectorAll('.spec-sw [data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    if (on) { document.querySelectorAll('.r').forEach(e => e.classList.add('in')); annotate(); } else clear();
    if (save) try { localStorage.setItem('yb-mode', mode); } catch (e) {}
  }
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.mode === 'spec' && root.classList.contains('spec') && b.classList.contains('spec-hint') ? 'design' : b.dataset.mode, true)));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 's' || e.key === 'S') set(root.classList.contains('spec') ? 'design' : 'spec', true);
  });
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => root.classList.contains('spec') && annotate(), 150); });
  let saved = 'design'; try { saved = localStorage.getItem('yb-mode') || 'design'; } catch (e) {}
  if (saved === 'spec') set('spec', false);
})();
