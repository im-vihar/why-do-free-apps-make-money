import { el } from '../lib/dom.js';

const DATA_POINTS = [
  { id: 'location', label: 'Location', value: 0.35, desc: 'GPS / city-level' },
  { id: 'age', label: 'Age & gender', value: 0.25, desc: 'demographic targeting' },
  { id: 'interests', label: 'Interests', value: 0.30, desc: 'browsing & app usage' },
  { id: 'income', label: 'Income bracket', value: 0.45, desc: 'spending power signal' },
  { id: 'device', label: 'Device model', value: 0.15, desc: 'iPhone vs budget Android' },
  { id: 'search', label: 'Search history', value: 0.40, desc: 'intent signals' },
  { id: 'purchase', label: 'Purchase history', value: 0.55, desc: 'proven buyer' },
  { id: 'social', label: 'Social graph', value: 0.20, desc: 'friends & contacts' },
];

const BASE_CPM = 0.30; // anonymous user baseline

export function mountDatapoints(root) {
  const toggles = el('div', { class: 'dp-toggles' });
  const meter = el('div', { class: 'dp-meter' });
  const priceNum = el('span', { class: 'dp-price' }, `$${BASE_CPM.toFixed(2)}`);
  const priceLabel = el('div', { class: 'dp-price-label' },
    'Ad price (CPM): ', priceNum,
  );
  const bar = el('div', { class: 'dp-bar' });
  const barFill = el('div', { class: 'dp-bar-fill' });
  bar.append(barFill);

  const breakdown = el('div', { class: 'dp-breakdown muted small' });
  const profileBox = el('div', { class: 'dp-profile' });
  const profileTitle = el('div', { class: 'dp-profile-title' }, 'Your ad profile');
  const profileList = el('div', { class: 'dp-profile-list' }, el('span', { class: 'muted' }, 'Anonymous user, no data'));
  profileBox.append(profileTitle, profileList);

  const state = {};
  DATA_POINTS.forEach((d) => { state[d.id] = false; });

  function update() {
    let total = BASE_CPM;
    const active = [];
    DATA_POINTS.forEach((d) => {
      if (state[d.id]) {
        total += d.value;
        active.push(d);
      }
    });

    priceNum.textContent = `$${total.toFixed(2)}`;
    const pct = Math.min(total / 3.5 * 100, 100);
    barFill.style.width = pct + '%';

    if (total > 2.0) {
      barFill.style.background = 'var(--accent)';
    } else if (total > 1.0) {
      barFill.style.background = 'var(--warn)';
    } else {
      barFill.style.background = 'var(--muted)';
    }

    const multiplier = (total / BASE_CPM).toFixed(1);
    breakdown.textContent = active.length
      ? `${active.length} data point${active.length > 1 ? 's' : ''}, so ${multiplier}× the price of an anonymous impression`
      : 'No data shared, so advertisers are basically guessing';

    // update profile
    if (active.length === 0) {
      profileList.innerHTML = '';
      profileList.append(el('span', { class: 'muted' }, 'Anonymous user, no data'));
    } else {
      profileList.innerHTML = '';
      active.forEach((d) => {
        profileList.append(
          el('div', { class: 'dp-profile-item' },
            el('strong', {}, d.label),
            el('span', { class: 'muted' }, ` +$${d.value.toFixed(2)}`),
          ),
        );
      });
    }
  }

  DATA_POINTS.forEach((d) => {
    const checkbox = el('input', {
      type: 'checkbox',
      id: `dp-${d.id}`,
      onchange: () => {
        state[d.id] = checkbox.checked;
        update();
      },
    });
    const label = el('label', { class: 'dp-toggle', for: `dp-${d.id}` },
      checkbox,
      el('span', { class: 'dp-toggle-name' }, d.label),
      el('span', { class: 'dp-toggle-desc muted small' }, d.desc),
    );
    toggles.append(label);
  });

  meter.append(priceLabel, bar, breakdown);

  const layout = el('div', { class: 'dp-layout' }, toggles, el('div', {}, meter, profileBox));
  root.append(layout);
}
