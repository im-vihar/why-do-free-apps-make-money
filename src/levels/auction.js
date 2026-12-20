import { el } from '../lib/dom.js';

// Stone tones plus the site red, so the bidders sit in the page theme.
const ADVERTISERS = [
  { name: 'SneakerCo', color: '#ef4444', base: 0.40 },
  { name: 'FitTrack', color: '#a8a29e', base: 0.55 },
  { name: 'CloudBank', color: '#d6d3d1', base: 0.70 },
  { name: 'PetMart', color: '#fbbf24', base: 0.30 },
  { name: 'GameVault', color: '#78716c', base: 0.60 },
];

export function mountAuction(root) {
  // fake phone screen
  const phone = el('div', { class: 'phone' });
  const phoneHeader = el('div', { class: 'phone-header' }, 'FreeChat');
  const phoneBody = el('div', { class: 'phone-body' });
  const msg1 = el('div', { class: 'phone-msg' }, 'hey, did you see the game last night?');
  const msg2 = el('div', { class: 'phone-msg phone-msg-right' }, 'yeah it was wild 🏀');
  const adSlot = el('div', { class: 'ad-slot' }, 'Ad space');
  const msg3 = el('div', { class: 'phone-msg' }, 'we should go to one sometime');
  phoneBody.append(msg1, msg2, adSlot, msg3);
  phone.append(phoneHeader, phoneBody);

  // bidding log
  const logBox = el('div', { class: 'auction-log' });
  const logTitle = el('div', { class: 'auction-log-title' }, 'Real-time auction');
  const logList = el('div', { class: 'auction-bids' });
  const timer = el('div', { class: 'auction-timer' });
  const result = el('div', { class: 'auction-result' });
  logBox.append(logTitle, logList, timer, result);

  const btn = el('button', {}, 'Load the page');
  const revenueLine = el('div', { class: 'auction-revenue muted small' });

  let running = false;
  let totalRevenue = 0;
  let auctionCount = 0;

  function runAuction() {
    if (running) return;
    running = true;
    btn.disabled = true;
    logList.innerHTML = '';
    result.textContent = '';
    timer.textContent = '';
    adSlot.textContent = 'Loading...';
    adSlot.className = 'ad-slot loading';
    adSlot.style.borderColor = '';
    adSlot.style.background = '';

    // generate bids with some randomness
    const bids = ADVERTISERS.map((a) => ({
      ...a,
      bid: +(a.base + Math.random() * 0.80).toFixed(2),
    }));

    let shown = 0;
    const startTime = performance.now();

    function showNext() {
      if (shown >= bids.length) {
        finishAuction(bids, startTime);
        return;
      }
      const b = bids[shown];
      const row = el('div', { class: 'bid-row' },
        el('span', { class: 'bid-name', style: `color:${b.color}` }, b.name),
        el('span', { class: 'bid-amount' }, `$${b.bid.toFixed(2)} CPM`),
      );
      logList.append(row);
      shown++;
      setTimeout(showNext, 40 + Math.random() * 30);
    }

    setTimeout(showNext, 60);
  }

  function finishAuction(bids, startTime) {
    const elapsed = Math.round(performance.now() - startTime);
    const sorted = [...bids].sort((a, b) => b.bid - a.bid);
    const winner = sorted[0];
    // second-price auction: winner pays second-highest + $0.01
    const price = sorted.length > 1 ? sorted[1].bid + 0.01 : winner.bid;

    timer.textContent = `Done in ${elapsed}ms. That's the whole auction.`;

    // highlight winner
    const rows = logList.querySelectorAll('.bid-row');
    bids.forEach((b, i) => {
      if (b.name === winner.name) rows[i].classList.add('winner');
    });

    result.innerHTML = '';
    result.append(
      el('span', { class: 'bid-winner', style: `color:${winner.color}` }, winner.name),
      ` wins. It pays $${price.toFixed(2)} CPM, the second-highest bid plus a cent.`,
    );

    // update phone ad slot
    adSlot.textContent = `Ad: ${winner.name}`;
    adSlot.className = 'ad-slot filled';
    adSlot.style.borderColor = winner.color;
    adSlot.style.background = winner.color + '18';

    auctionCount++;
    totalRevenue += price / 1000; // CPM to per-impression
    revenueLine.textContent =
      `${auctionCount} auction${auctionCount > 1 ? 's' : ''} run. ` +
      `The app's earned about $${totalRevenue.toFixed(4)} from your views so far.`;

    running = false;
    btn.disabled = false;
    btn.textContent = 'Run another auction';
  }

  btn.addEventListener('click', runAuction);

  const layout = el('div', { class: 'auction-layout' }, phone, logBox);
  root.append(
    layout,
    el('div', { style: 'margin-top:16px' }, btn,
      el('p', { class: 'toy-hint' }, 'Hit it a few times. The app earns a tiny cut on every load.'),
      revenueLine),
  );
}
