const modeContent = {
  b2b: {
    title: 'B2B: Institution-to-distributor operating model',
    body:
      'Platform tenants include RMs, IFAs, brokers and affiliates. The platform governs product approval, economics and compliance while preserving tenant-level client ownership.',
  },
  b2b2c: {
    title: 'B2B2C: Partner-led customer engagement model',
    body:
      'Ecosystem partners acquire and service clients; the institutional backbone powers onboarding, analytics, product shelf access, payouts and suitability controls at scale.',
  },
  b2c: {
    title: 'B2C: Direct digital and advisor-assisted model',
    body:
      'Direct channels originate clients through lead engines and campaign journeys, while brokers/distributors are attached product-wise using one-channel-per-product ownership logic.',
  },
};

const panel = document.getElementById('mode-panel');
const tabs = document.querySelectorAll('.tab');

function renderMode(mode) {
  const item = modeContent[mode];
  panel.innerHTML = `<strong>${item.title}</strong><p>${item.body}</p>`;
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    for (const each of tabs) {
      each.classList.remove('active');
    }
    tab.classList.add('active');
    renderMode(tab.dataset.mode);
  });
}

renderMode('b2b');
