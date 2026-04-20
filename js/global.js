// ===== GLOBAL JS — Shared State & Nav =====

// State Management
const AppState = {
  _data: null,
  _defaults: {
    xp: 450, level: 5, badges: ['🌿','🔭','🦁'],
    completedMissions: [0, 2], completedDays: [0, 1, 2],
    passportStamps: [0, 2, 5], pledges: [],
    adoptedSpecies: [], bookings: [], sightings: [],
    quizScore: 0, quizCompleted: false
  },
  get() {
    if (!this._data) {
      const stored = localStorage.getItem('wildlifeAppState');
      this._data = stored ? JSON.parse(stored) : { ...this._defaults };
    }
    return this._data;
  },
  set(key, value) {
    const data = this.get();
    data[key] = value;
    this._data = data;
    localStorage.setItem('wildlifeAppState', JSON.stringify(data));
    document.dispatchEvent(new CustomEvent('stateChange', { detail: { key, value } }));
  },
  addXP(amount) {
    const data = this.get();
    data.xp += amount;
    data.level = Math.floor(data.xp / 100) + 1;
    this._data = data;
    localStorage.setItem('wildlifeAppState', JSON.stringify(data));
    document.dispatchEvent(new CustomEvent('stateChange', { detail: { key: 'xp', value: data.xp } }));
    showToast(`+${amount} XP earned!`, 'xp', '⚡');
    updateNavXP();
  }
};

// Nav
function initNav() {
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
  if (toggle) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      if (links.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }
  // Highlight current page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
  updateNavXP();
}

function updateNavXP() {
  const xpEl = document.querySelector('.nav-xp .xp-val');
  if (xpEl) xpEl.textContent = AppState.get().xp;
}

// Toast System
function showToast(message, type = 'success', icon = '✓') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Scroll Animations
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// Counter Animation
function animateCounter(el, target, duration = 2000) {
  const start = 0;
  const startTime = performance.now();
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Tabs
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const btns = tabGroup.querySelectorAll('.tab-btn');
    const contents = tabGroup.parentElement.querySelectorAll('.tab-content');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  });
}

// Modal
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}

// Render Nav HTML
function renderNav() {
  return `
  <nav class="main-nav" id="main-nav">
    <a href="index.html" class="nav-logo">
      <span class="logo-icon">🌍</span>
      Animal Population <span>Crisis</span>
    </a>
    <div class="nav-links" id="nav-links">
      <a href="index.html">Home</a>
      <a href="challenge-hub.html">Challenge Hub</a>
      <a href="wildlife-experience.html">Wildlife</a>
      <a href="events.html">Events</a>
      <a href="learn.html">Learn</a>
      <a href="community.html">Community</a>
    </div>
    <div class="nav-xp"><span>⚡</span> <span class="xp-val">${AppState.get().xp}</span> XP</div>
    <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>`;
}

// Render Footer HTML
function renderFooter() {
  return `
  <footer class="main-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>🌍 Animal Population Crisis</h3>
          <p>A student-led campaign to protect endangered wildlife and restore biodiversity across our campus and beyond.</p>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <a href="challenge-hub.html">Challenge Hub</a>
          <a href="wildlife-experience.html">Wildlife Experience</a>
          <a href="events.html">Events</a>
          <a href="learn.html">Learn</a>
        </div>
        <div class="footer-col">
          <h4>Get Involved</h4>
          <a href="community.html">Join a Squad</a>
          <a href="community.html">Make a Pledge</a>
          <a href="community.html">Volunteer</a>
          <a href="community.html">Report Sighting</a>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">Discord</a>
          <a href="#">Email Us</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Animal Population Crisis. All rights reserved.</span>
        <span>Made with 💚 for wildlife</span>
      </div>
    </div>
  </footer>`;
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollAnimations();
  initTabs();
  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m.id);
    });
  });
});
