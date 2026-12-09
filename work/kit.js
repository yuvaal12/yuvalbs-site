/* TORO UI kit — live components (React 18, no build step) */
(function () {
  if (!window.React || !window.ReactDOM) return;
  const h = React.createElement, { useState, useId } = React;

  function Spinner({ label }) {
    return h('span', { className: 'k-spin', role: 'status' }, h('i'), h('span', { className: 'k-sr' }, label));
  }
  function Button({ variant = 'primary', loading, disabled, children, ...rest }) {
    return h('button', { className: 'k-btn k-btn--' + variant, disabled: disabled || loading, 'aria-busy': loading || undefined, ...rest },
      loading ? h(Spinner, { label: 'שומר…' }) : children);
  }
  function PhoneInput() {
    const id = useId();
    const [v, setV] = useState('');
    const [touched, setT] = useState(false);
    const clean = v.replace(/[^0-9]/g, '');
    const ok = /^05\d{8}$/.test(clean);
    const err = touched && v && !ok;
    return h('div', { className: 'k-field' },
      h('label', { htmlFor: id }, 'מספר טלפון'),
      h('input', { id, inputMode: 'tel', dir: 'ltr', placeholder: '050-1234567', value: v, 'aria-invalid': err || undefined, 'aria-describedby': id + '-h',
        className: 'k-input' + (err ? ' is-err' : ok ? ' is-ok' : ''), onChange: e => setV(e.target.value), onBlur: () => setT(true) }),
      h('span', { id: id + '-h', className: 'k-help' + (err ? ' is-err' : '') }, err ? 'מספר נייד צריך להתחיל ב-05 ולהכיל 10 ספרות' : ok ? 'נשלח אליך קוד אימות ב-SMS' : 'נשתמש בו רק לתזכורות'));
  }
  function Toggle({ checked, onChange, label }) {
    return h('button', { type: 'button', role: 'switch', 'aria-checked': checked, className: 'k-tg' + (checked ? ' on' : ''), onClick: () => onChange(!checked) },
      h('span', { className: 'k-tg-t' }, h('i')), h('span', null, label));
  }
  const DAYS = [['א׳', '14'], ['ב׳', '15'], ['ג׳', '16'], ['ד׳', '17'], ['ה׳', '18']];
  const TIMES = ['09:00', '09:45', '10:30', '11:15', '12:00', '13:30', '14:15', '15:00'];
  const TAKEN = { 0: ['09:45', '12:00'], 1: ['09:00', '10:30', '11:15'], 2: ['13:30'], 3: [], 4: ['09:00', '09:45', '14:15'] };

  function Booking() {
    const [day, setDay] = useState(0);
    const [time, setTime] = useState(null);
    const [sms, setSms] = useState(true);
    const [state, setState] = useState('idle');
    const confirm = () => { setState('saving'); setTimeout(() => setState('done'), 900); };
    if (state === 'done') {
      return h('div', { className: 'k-card k-done', role: 'status' },
        h('div', { className: 'k-check', 'aria-hidden': true }, '✓'),
        h('h4', null, 'התור נקבע'),
        h('p', null, `יום ${DAYS[day][0]} ${DAYS[day][1]}.12 בשעה ${time} · תספורת גבר`),
        sms ? h('p', { className: 'k-muted' }, 'תזכורת SMS תצא יום לפני') : null,
        h(Button, { variant: 'ghost', onClick: () => { setState('idle'); setTime(null); } }, 'לקבוע תור נוסף'));
    }
    return h('div', { className: 'k-card' },
      h('div', { className: 'k-head' }, h('b', null, 'תספורת גבר'), h('span', { className: 'k-muted' }, '45 דק׳ · 80 ₪')),
      h('div', { className: 'k-days', role: 'tablist', 'aria-label': 'בחירת יום' },
        DAYS.map((d, i) => h('button', { key: i, role: 'tab', 'aria-selected': day === i, className: 'k-day' + (day === i ? ' sel' : ''), onClick: () => { setDay(i); setTime(null); } },
          h('span', null, d[0]), h('b', null, d[1])))),
      h('div', { className: 'k-slots', role: 'group', 'aria-label': 'שעות פנויות' },
        TIMES.map(t => {
          const taken = TAKEN[day].includes(t);
          return h('button', { key: t, className: 'k-slot' + (time === t ? ' sel' : ''), disabled: taken, 'aria-pressed': time === t, onClick: () => setTime(t) },
            taken ? h('s', null, t) : t);
        })),
      h(Toggle, { checked: sms, onChange: setSms, label: 'תזכורת SMS יום לפני' }),
      h(Button, { onClick: confirm, disabled: !time, loading: state === 'saving' }, time ? `לקבוע ל-${time}` : 'בחרו שעה'));
  }
  function Stat({ label, value, delta }) {
    return h('div', { className: 'k-stat' }, h('span', { className: 'k-muted' }, label), h('b', null, value),
      h('span', { className: 'k-delta', dir: 'ltr' }, delta));
  }
  function Kit() {
    const [load, setLoad] = useState(false);
    return h('div', { className: 'k-wrap' },
      h('div', { className: 'k-col' },
        h('span', { className: 'k-lab' }, 'Buttons'),
        h('div', { className: 'k-row' },
          h(Button, null, 'התחילו 14 יום חינם'),
          h(Button, { variant: 'secondary' }, 'דברו איתנו'),
          h(Button, { variant: 'ghost' }, 'ביטול')),
        h('div', { className: 'k-row' },
          h(Button, { disabled: true }, 'לא זמין'),
          h(Button, { loading: load, onClick: () => { setLoad(true); setTimeout(() => setLoad(false), 1200); } }, 'שמירה')),
        h('span', { className: 'k-lab' }, 'Input'),
        h(PhoneInput),
        h('span', { className: 'k-lab' }, 'Stats'),
        h('div', { className: 'k-row' }, h(Stat, { label: 'תורים השבוע', value: '42', delta: '+6' }), h(Stat, { label: 'הכנסה החודש', value: '9,840 ₪', delta: '+12%' }))),
      h('div', { className: 'k-col' }, h('span', { className: 'k-lab' }, 'Self-booking'), h(Booking)));
  }
  ReactDOM.createRoot(document.getElementById('kit')).render(h(Kit));
})();
