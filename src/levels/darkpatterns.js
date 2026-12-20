import { el } from '../lib/dom.js';

export function mountDarkpatterns(root) {
  let step = 0;
  const screen = el('div', { class: 'dp-screen' });
  const counter = el('div', { class: 'dp-counter muted small' });

  function render() {
    screen.innerHTML = '';
    counter.textContent = step > 0 ? `Steps taken: ${step}` : '';

    switch (step) {
      case 0: showTrialOffer(); break;
      case 1: showTrialActive(); break;
      case 2: showSettings(); break;
      case 3: showAccountPage(); break;
      case 4: showCancelPage(); break;
      case 5: showGuiltrip(); break;
      case 6: showSurvey(); break;
      case 7: showFinalCancel(); break;
      case 8: showSuccess(); break;
      default: showSuccess();
    }
  }

  function showTrialOffer() {
    screen.append(
      el('div', { class: 'dp-title' }, '✨ PremiumApp'),
      el('p', { class: 'dp-text' }, 'Start your FREE 7-day trial! Cancel anytime.'),
      el('button', { class: 'dp-btn-primary', onclick: () => { step = 1; render(); } },
        'Start free trial'),
      el('button', { class: 'dp-btn-ghost', onclick: () => { step = 1; render(); } },
        'Maybe later'),
    );
  }

  function showTrialActive() {
    screen.append(
      el('div', { class: 'dp-title' }, 'PremiumApp'),
      el('p', { class: 'dp-text' }, 'Trial active, 5 days left. Try to cancel before it charges you $14.99/month.'),
      el('div', { class: 'dp-nav' },
        el('button', { class: 'dp-nav-btn', onclick: () => { step = 2; render(); } }, '⚙ Settings'),
        el('button', { class: 'dp-nav-btn', onclick: () => { step = 2; render(); } }, '👤 Profile'),
        el('button', { class: 'dp-nav-btn', onclick: () => { step = 2; render(); } }, '🏠 Home'),
      ),
      el('p', { class: 'dp-hint muted small' }, 'Hint: cancelling lives somewhere in Settings. Of course it does.'),
    );
  }

  function showSettings() {
    step = 2;
    screen.append(
      el('div', { class: 'dp-title' }, '⚙ Settings'),
      el('div', { class: 'dp-menu' },
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Notifications'),
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Privacy'),
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Appearance'),
        el('button', { class: 'dp-menu-item', onclick: () => { step = 3; render(); } }, 'Account'),
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Help & Support'),
      ),
      el('p', { class: 'dp-hint muted small' }, 'The cancel button isn\'t where you\'d expect...'),
    );
  }

  function showAccountPage() {
    screen.append(
      el('div', { class: 'dp-title' }, '👤 Account'),
      el('div', { class: 'dp-menu' },
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Edit profile'),
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Change password'),
        el('button', { class: 'dp-menu-item', onclick: () => { render(); } }, 'Payment methods'),
        el('button', { class: 'dp-menu-item', onclick: () => { step = 4; render(); } },
          'Manage subscription'),
      ),
    );
  }

  function showCancelPage() {
    screen.append(
      el('div', { class: 'dp-title' }, 'Your Subscription'),
      el('p', { class: 'dp-text' }, 'PremiumApp Pro, $14.99/month'),
      el('p', { class: 'dp-text' }, 'Trial ends in 5 days'),
      el('button', { class: 'dp-btn-primary', onclick: () => { render(); } },
        'Upgrade to annual ($99.99/year, save 44%!)'),
      el('button', { class: 'dp-btn-secondary', onclick: () => { render(); } },
        'Pause subscription'),
      el('button', { class: 'dp-btn-ghost dp-btn-tiny', onclick: () => { step = 5; render(); } },
        'I don\'t want my subscription'),
    );
  }

  function showGuiltrip() {
    screen.append(
      el('div', { class: 'dp-title' }, 'Are you sure?'),
      el('p', { class: 'dp-text' },
        'You\'ll lose all your premium features, 847 saved items, and your personalized recommendations.'),
      el('button', { class: 'dp-btn-primary', onclick: () => { step = 4; render(); } },
        'Keep my subscription'),
      el('button', { class: 'dp-btn-ghost dp-btn-tiny', onclick: () => { step = 6; render(); } },
        'Continue cancelling'),
    );
  }

  function showSurvey() {
    screen.append(
      el('div', { class: 'dp-title' }, 'Help us improve'),
      el('p', { class: 'dp-text' }, 'Tell us why you\'re leaving (required):'),
      el('div', { class: 'dp-menu' },
        el('button', { class: 'dp-menu-item', onclick: () => { step = 7; render(); } }, 'Too expensive'),
        el('button', { class: 'dp-menu-item', onclick: () => { step = 7; render(); } }, 'Don\'t use it enough'),
        el('button', { class: 'dp-menu-item', onclick: () => { step = 7; render(); } }, 'Found an alternative'),
        el('button', { class: 'dp-menu-item', onclick: () => { step = 7; render(); } }, 'Other'),
      ),
    );
  }

  function showFinalCancel() {
    screen.append(
      el('div', { class: 'dp-title' }, 'Last chance!'),
      el('p', { class: 'dp-text' },
        'We\'d hate to see you go. Here\'s 50% off your next 3 months!'),
      el('button', { class: 'dp-btn-primary', onclick: () => { step = 4; render(); } },
        'Claim 50% off, keep subscription'),
      el('button', { class: 'dp-btn-ghost dp-btn-tiny', onclick: () => { step = 8; render(); } },
        'No thanks, cancel'),
    );
  }

  function showSuccess() {
    const clicks = step;
    screen.append(
      el('div', { class: 'dp-title' }, 'Subscription cancelled'),
      el('p', { class: 'dp-text' },
        `It took you ${clicks} steps to cancel. Signing up was 1 click.`),
      el('p', { class: 'dp-text dp-callout' },
        'What you just hit: buried settings, guilt-tripping, a forced survey, discount bait, tiny cancel buttons, and confirmshaming ("I don\'t want my subscription").'),
      el('button', { class: 'dp-btn-secondary', onclick: () => { step = 0; render(); } },
        'Try again'),
    );
  }

  root.append(screen, counter);
  render();
}
