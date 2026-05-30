/* ============================================================
   Gibbs & Story Realty Group — Main JS
   ============================================================ */

// ── Mobile Nav ──
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();

// ── Active Nav Link ──
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });
})();

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── Contact Form ──
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successEl = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  const submitBtn = form.querySelector('button[type="submit"]');
  const ENDPOINT = form.dataset.endpoint || '';

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (!ENDPOINT || ENDPOINT === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
      if (errorEl) {
        errorEl.textContent = 'Form endpoint not configured. See README for setup instructions.';
        errorEl.style.display = 'block';
      }
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    data.submitted_at = new Date().toISOString();

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      await fetch(ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      form.reset();
      if (successEl) { successEl.style.display = 'block'; }
      if (errorEl) { errorEl.style.display = 'none'; }
      submitBtn.textContent = 'Sent!';
    } catch (err) {
      if (errorEl) { errorEl.style.display = 'block'; }
      if (successEl) { successEl.style.display = 'none'; }
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
})();

// ── VA Loan Calculator ──
(function () {
  const form = document.getElementById('vaCalcForm');
  if (!form) return;

  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');

  function calculate () {
    const price  = parseFloat(document.getElementById('homePrice')?.value.replace(/,/g,'')) || 0;
    const rateY  = parseFloat(document.getElementById('interestRate')?.value) || 6.5;
    const years  = parseInt(document.getElementById('loanTerm')?.value) || 30;
    const rateM  = rateY / 100 / 12;
    const n      = years * 12;

    if (price <= 0) return;

    const payment     = price * (rateM * Math.pow(1 + rateM, n)) / (Math.pow(1 + rateM, n) - 1);
    const totalPaid   = payment * n;
    const totalInterest = totalPaid - price;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('calcPayment',  fmt(payment));
    set('calcTotal',    fmt(totalPaid));
    set('calcInterest', fmt(totalInterest));

    const resultEl = document.getElementById('calcResult');
    if (resultEl) resultEl.style.display = 'block';
  }

  form.querySelectorAll('input, select').forEach(el => el.addEventListener('input', calculate));
  calculate();
})();

// ── Home price formatter ──
(function () {
  const input = document.getElementById('homePrice');
  if (!input) return;
  input.addEventListener('blur', function () {
    const n = parseFloat(this.value.replace(/,/g, ''));
    if (!isNaN(n)) this.value = n.toLocaleString('en-US');
  });
  input.addEventListener('focus', function () {
    this.value = this.value.replace(/,/g, '');
  });
})();

// ── Listings search redirect (placeholder) ──
(function () {
  const searchForms = document.querySelectorAll('.search-form');
  searchForms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.location.href = 'listings.html';
    });
  });
})();
