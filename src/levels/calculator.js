import { el } from '../lib/dom.js';

const APP_CATEGORIES = [
  { name: 'Social media', arpu: 48 },
  { name: 'Search engine', arpu: 55 },
  { name: 'Video streaming', arpu: 32 },
  { name: 'News / media', arpu: 18 },
  { name: 'Messaging', arpu: 12 },
  { name: 'Maps / navigation', arpu: 22 },
  { name: 'Email', arpu: 15 },
  { name: 'Games (free)', arpu: 28 },
];

// privacy levels: how much data you share
const PRIVACY_MULT = [
  { label: 'All defaults (share everything)', mult: 1.0 },
  { label: 'Some permissions off', mult: 0.65 },
  { label: 'Aggressive privacy settings', mult: 0.35 },
  { label: 'VPN + ad blocker + minimal permissions', mult: 0.12 },
];

export function mountCalculator(root) {
  // how many free apps do you use?
  const appsSlider = el('input', {
    type: 'range', min: '1', max: '20', value: '8',
    oninput: update,
  });
  const appsValue = el('span', { class: 'calc-val' }, '8');

  // daily usage minutes
  const timeSlider = el('input', {
    type: 'range', min: '10', max: '300', value: '120', step: '10',
    oninput: update,
  });
  const timeValue = el('span', { class: 'calc-val' }, '120 min');

  // privacy level
  const privacySlider = el('input', {
    type: 'range', min: '0', max: '3', value: '0', step: '1',
    oninput: update,
  });
  const privacyValue = el('span', { class: 'calc-val' }, PRIVACY_MULT[0].label);

  const resultBox = el('div', { class: 'calc-result' });
  const breakdownBox = el('div', { class: 'calc-breakdown' });

  function update() {
    const numApps = parseInt(appsSlider.value);
    const dailyMin = parseInt(timeSlider.value);
    const privIdx = parseInt(privacySlider.value);
    const priv = PRIVACY_MULT[privIdx];

    appsValue.textContent = numApps;
    timeValue.textContent = dailyMin + ' min';
    privacyValue.textContent = priv.label;

    // pick top N app categories by ARPU, estimate yearly value
    const usageScale = dailyMin / 120; // normalize to ~2h baseline
    const sorted = [...APP_CATEGORIES].sort((a, b) => b.arpu - a.arpu);
    const used = sorted.slice(0, Math.min(numApps, sorted.length));

    let total = 0;
    const rows = [];
    used.forEach((app) => {
      const val = app.arpu * usageScale * priv.mult;
      total += val;
      rows.push({ name: app.name, val });
    });

    // any extra apps beyond our categories, estimate at $15 avg
    const extra = numApps - used.length;
    if (extra > 0) {
      const extraVal = extra * 15 * usageScale * priv.mult;
      total += extraVal;
      rows.push({ name: `${extra} other app${extra > 1 ? 's' : ''}`, val: extraVal });
    }

    resultBox.innerHTML = '';
    resultBox.append(
      el('div', { class: 'calc-total' }, `≈ $${Math.round(total)}`),
      el('div', { class: 'calc-total-label' }, 'roughly what your data is worth per year'),
      el('div', { class: 'calc-monthly muted' }, `That's about $${(total / 12).toFixed(2)} a month`),
    );

    breakdownBox.innerHTML = '';
    rows.forEach((r) => {
      const pct = total > 0 ? (r.val / total * 100) : 0;
      breakdownBox.append(
        el('div', { class: 'calc-row' },
          el('span', { class: 'calc-row-name' }, r.name),
          el('span', { class: 'calc-row-val' }, `$${Math.round(r.val)}/yr`),
          el('div', { class: 'calc-row-bar' },
            el('div', { class: 'calc-row-fill', style: `width:${pct}%` }),
          ),
        ),
      );
    });
  }

  const controls = el('div', { class: 'calc-controls' },
    el('label', { class: 'calc-label' },
      el('span', {}, 'Free apps you use: ', appsValue),
      appsSlider,
      el('div', { class: 'slider-ends' }, el('span', {}, '1'), el('span', {}, '20')),
    ),
    el('label', { class: 'calc-label' },
      el('span', {}, 'Daily screen time: ', timeValue),
      timeSlider,
      el('div', { class: 'slider-ends' }, el('span', {}, '10 min'), el('span', {}, '300 min')),
    ),
    el('label', { class: 'calc-label' },
      el('span', {}, 'Privacy level: ', privacyValue),
      privacySlider,
      el('div', { class: 'slider-ends' }, el('span', {}, 'Share all'), el('span', {}, 'Locked down')),
    ),
  );

  const layout = el('div', { class: 'calc-layout' }, controls, el('div', {}, resultBox, breakdownBox));
  root.append(layout);
  update();
}
