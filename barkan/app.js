(() => {
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  const form = document.getElementById('form'), msg = document.getElementById('fmsg');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.name.value.trim() && /^0\d{8,9}$/.test(form.phone.value.replace(/\D/g, ''));
    msg.textContent = ok ? 'תודה, נחזור אליכם בהקדם' : 'נא למלא שם וטלפון תקין';
    msg.classList.toggle('err', !ok);
  });
})();
