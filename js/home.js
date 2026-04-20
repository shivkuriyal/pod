// ===== HOME PAGE JS — Enhanced & Fun =====

const ANIMAL_FACTS = [
  { emoji: '🐘', fact: 'Elephants mourn their dead — they visit bones of deceased loved ones for years!' },
  { emoji: '🐺', fact: 'Wolves can run up to 56 km/h and travel 20 km a day.' },
  { emoji: '🐋', fact: 'Blue whales are the largest animals ever — their heart is the size of a car!' },
  { emoji: '🦁', fact: 'A pride of lions is actually matriarchal — females do most of the hunting.' },
  { emoji: '🦜', fact: 'Parrots can live 80+ years and can recognise themselves in mirrors.' },
  { emoji: '🐊', fact: 'Crocodiles have been around for 200 million years — older than dinosaurs!' },
  { emoji: '🦋', fact: 'A single butterfly species going extinct can wipe out an entire plant species.' },
  { emoji: '🦈', fact: 'Sharks are older than trees — they\'ve been swimming for 450 million years.' },
  { emoji: '🐸', fact: 'Frogs are bioindicators — if they\'re dying, the ecosystem is in danger.' },
  { emoji: '🐝', fact: 'One-third of all food humans eat depends on pollination by bees.' },
];

let factIdx = 0;
let factWidget = null;

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initExtinctionCounter();
  initStatsCounters();
  initDidYouKnowWidget();
  initAnimalCardsHover();
  initScrollCTA();
});

// ---- Floating particles ----
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const emojis = ['🌿','🍃','🌱','🐾','🌺','✨'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    if (Math.random() > 0.6) {
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.fontSize = (Math.random() * 14 + 8) + 'px';
      p.style.background = 'none';
      p.style.width = 'auto';
      p.style.height = 'auto';
    } else {
      p.style.width = (Math.random() * 4 + 1) + 'px';
      p.style.height = p.style.width;
    }
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 8 + 5) + 's';
    p.style.animationDelay = -(Math.random() * 8) + 's';
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}

// ---- Extinction counter ----
function initExtinctionCounter() {
  const extinctEl = document.getElementById('extinct-count');
  const endangeredEl = document.getElementById('endangered-count');
  const timerEl = document.getElementById('next-risk-timer');
  if (!extinctEl) return;
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const hoursPassed = (now - startOfDay) / 3600000;
  let speciesLost = Math.floor(hoursPassed * 6.25);
  extinctEl.textContent = speciesLost;
  endangeredEl.textContent = '41,415';
  setInterval(() => {
    speciesLost++;
    extinctEl.textContent = speciesLost;
    extinctEl.style.color = 'var(--coral-red)';
    extinctEl.style.transform = 'scale(1.2)';
    setTimeout(() => { extinctEl.style.transform = 'scale(1)'; }, 300);
  }, 576000);
  let countdown = Math.floor(Math.random() * 500) + 100;
  setInterval(() => {
    countdown--;
    if (countdown <= 0) {
      countdown = 576;
      // Flash red
      timerEl.style.color = 'var(--coral-red)';
      setTimeout(() => { timerEl.style.color = ''; }, 1000);
    }
    const m = Math.floor(countdown / 60);
    const s = countdown % 60;
    timerEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }, 1000);
}

// ---- Stat counters ----
function initStatsCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target, 2000);
        setTimeout(() => {
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          el.textContent = prefix + target.toLocaleString() + suffix;
        }, 2100);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => observer.observe(el));
}

// ---- Did You Know? floating widget ----
function initDidYouKnowWidget() {
  factWidget = document.getElementById('fact-widget');
  if (!factWidget) return;
  showNextFact();
  setInterval(showNextFact, 6000);
  document.getElementById('fact-close')?.addEventListener('click', () => {
    factWidget.style.display = 'none';
  });
  document.getElementById('fact-next')?.addEventListener('click', showNextFact);
}

function showNextFact() {
  if (!factWidget) return;
  const f = ANIMAL_FACTS[factIdx % ANIMAL_FACTS.length];
  const emojiEl = document.getElementById('fact-emoji');
  const textEl = document.getElementById('fact-text');
  if (emojiEl) emojiEl.textContent = f.emoji;
  if (textEl) textEl.textContent = f.fact;
  factWidget.classList.add('pop');
  setTimeout(() => factWidget?.classList.remove('pop'), 400);
  factIdx++;
}

// ---- Feature cards hover sounds (haptic-like visual feedback) ----
function initAnimalCardsHover() {
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.setProperty('--hover-glow', '1');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--hover-glow', '0');
    });
  });
}

// ---- Scroll CTA pop-in ----
function initScrollCTA() {
  const ctaBanner = document.getElementById('scroll-cta-banner');
  if (!ctaBanner) return;
  let shown = false;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500 && !shown) {
      shown = true;
      ctaBanner.classList.add('visible');
    }
  });
  document.getElementById('scroll-cta-close')?.addEventListener('click', () => {
    ctaBanner.classList.remove('visible');
  });
}
