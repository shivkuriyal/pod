// ===== EVENTS JS — Enhanced with event names on calendar =====
document.addEventListener('DOMContentLoaded', () => {
  renderCalendar();
  renderEvents();
  renderPassportStamps();
  renderBadges();
  populateQRSelect();
  initScrollAnimations();
});

// ---- Event data with calendar day mapping ----
const eventsData = [
  { title: 'Biodiversity Treasure Hunt Kickoff', type: 'hunt', date: { month: 'APR', day: '22' }, calDay: 22, time: '10:00 AM', location: 'Main Campus Green', spots: 50, desc: 'The grand launch of our campus-wide treasure hunt! Get your Wildlife Passport and start scanning QR codes hidden around campus.' },
  { title: 'Wildlife Photography Workshop', type: 'workshop', date: { month: 'APR', day: '25' }, calDay: 25, time: '2:00 PM', location: 'Media Lab', spots: 30, desc: 'Learn professional wildlife photography from a National Geographic contributor. Cameras provided.' },
  { title: 'Conservation Hackathon 2026', type: 'hackathon', date: { month: 'APR', day: '28' }, calDay: 28, time: '9:00 AM', location: 'Innovation Hub', spots: 100, desc: '24-hour hackathon to build tech solutions for real wildlife conservation challenges. ₹25,000 in prizes!' },
  { title: 'Expert Talk: Ocean Acidification', type: 'talk', date: { month: 'MAY', day: '02' }, calDay: null, time: '5:00 PM', location: 'Auditorium', spots: 200, desc: 'Dr. Meera Nair discusses how rising CO₂ is destroying coral reefs and marine biodiversity.' },
  { title: 'Campus Bird Walk', type: 'hunt', date: { month: 'MAY', day: '05' }, calDay: null, time: '6:30 AM', location: 'Nature Trail', spots: 25, desc: 'Early morning bird watching walk with campus ornithologist. Binoculars and field guide included.' },
  { title: 'Documentary Night: Our Planet', type: 'workshop', date: { month: 'MAY', day: '08' }, calDay: null, time: '7:00 PM', location: 'Open Air Theatre', spots: 150, desc: 'Screening of David Attenborough\'s "Our Planet" followed by a live panel discussion with conservationists.' },
];

// Map calendar day → short event name
const calendarEvents = {
  5:  { name: 'Campus Clean-up',      type: 'workshop' },
  8:  { name: 'Awareness Drive',       type: 'talk' },
  12: { name: 'Quiz Competition',      type: 'workshop' },
  15: { name: 'Tree Plantation',       type: 'hunt' },
  18: { name: 'Species Walk',          type: 'hunt' },
  20: { name: 'Hackathon Prep',        type: 'hackathon' },
  22: { name: 'Treasure Hunt 🗺️',     type: 'hunt' },
  25: { name: 'Photo Workshop 📸',     type: 'workshop' },
  28: { name: 'Hackathon 2026 💡',     type: 'hackathon' },
};

// ---- Calendar ----
let currentMonth = 3; // April
let currentYear = 2026;

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  const title = document.getElementById('cal-month-year');
  if (!grid) return;
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  title.textContent = `${monthNames[currentMonth]} ${currentYear}`;
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const today = new Date();
  const dayHeaders = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = dayHeaders.map(d => `<div class="cal-day-header">${d}</div>`).join('');
  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
    const evt = calendarEvents[d];
    const typeClass = evt ? `cal-event-${evt.type}` : '';
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${evt ? 'has-event' : ''}" onclick="${evt ? `showToast('📅 ${evt.name} on ${monthNames[currentMonth]} ${d}!','success','📅')` : ''}">
      <span class="day-number">${d}</span>
      ${evt ? `<div class="cal-event-label ${typeClass}">${evt.name}</div>` : ''}
    </div>`;
  }
  grid.innerHTML = html;
}

function changeMonth(dir) {
  currentMonth += dir;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  if (currentMonth < 0)  { currentMonth = 11; currentYear--; }
  renderCalendar();
}

// ---- Event Cards ----
function renderEvents() {
  const grid = document.getElementById('events-grid');
  if (!grid) return;
  grid.innerHTML = eventsData.map((e, i) => `
    <div class="event-card animate-on-scroll">
      <div class="event-date"><div class="month">${e.date.month}</div><div class="day">${e.date.day}</div></div>
      <span class="event-type type-${e.type}">${e.type}</span>
      <h3>${e.title}</h3>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:0.5rem;">${e.desc}</p>
      <div class="event-meta">
        <span>🕐 ${e.time}</span><span>📍 ${e.location}</span><span>👥 ${e.spots} spots</span>
      </div>
      <div class="event-actions">
        <button class="btn btn-primary" style="padding:0.5rem 1rem;font-size:0.85rem;" onclick="rsvpEvent(${i})">✅ RSVP Now</button>
        <button class="btn btn-secondary" style="padding:0.5rem 1rem;font-size:0.85rem;" onclick="generateQR('${e.title}')">📱 Get QR</button>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

function rsvpEvent(i) {
  const e = eventsData[i];
  if (e.spots <= 0) { showToast('Sorry, this event is full!', 'error', '😔'); return; }
  e.spots--;
  AppState.addXP(15);
  showToast(`RSVP confirmed for "${e.title}"! +15 XP 🎉`, 'success', '📅');
  renderEvents();
}

// ---- QR Code ----
function populateQRSelect() {
  const select = document.getElementById('qr-event-select');
  if (!select) return;
  select.innerHTML = '<option value="">Choose an event...</option>' +
    eventsData.map(e => `<option value="${e.title}">${e.title} — ${e.date.month} ${e.date.day}</option>`).join('');
}

function generateQR(eventName) {
  if (!eventName) return;
  const box = document.getElementById('qr-code-box');
  const nameEl = document.getElementById('qr-event-name');
  if (!box) return;
  const canvas = document.createElement('canvas');
  canvas.width = 180; canvas.height = 180;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white'; ctx.fillRect(0, 0, 180, 180);
  ctx.fillStyle = '#1B4332';
  const size = 6;
  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < 30; x++) {
      if ((x < 7 && y < 7) || (x > 22 && y < 7) || (x < 7 && y > 22)) {
        if ((x < 7 && y < 7 && (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4))) ||
            (x > 22 && y < 7 && (x === 23 || x === 29 || y === 0 || y === 6 || (x >= 25 && x <= 27 && y >= 2 && y <= 4))) ||
            (x < 7 && y > 22 && (x === 0 || x === 6 || y === 23 || y === 29 || (x >= 2 && x <= 4 && y >= 25 && y <= 27)))) {
          ctx.fillRect(x * size, y * size, size, size);
        }
      } else {
        const hash = eventName.charCodeAt(x % eventName.length) + y * 31 + x * 17;
        if (hash % 3 === 0) ctx.fillRect(x * size, y * size, size, size);
      }
    }
  }
  box.innerHTML = ''; box.appendChild(canvas);
  if (nameEl) nameEl.textContent = eventName;
  showToast('QR code generated! Show this at the event entrance.', 'success', '📱');
}

function simulateCheckin() {
  AppState.addXP(30);
  showToast('✅ Checked in! +30 XP & passport stamp earned!', 'xp', '🎖️');
  const stamps = document.querySelectorAll('.passport-stamp:not(.earned)');
  if (stamps.length > 0) stamps[0].classList.add('earned');
}

// ---- Passport Stamps ----
const passportStamps = [
  { emoji: '🌿', name: 'First Event',    earned: true },
  { emoji: '📸', name: 'Photo Walk',     earned: true },
  { emoji: '🎤', name: 'Expert Talk',    earned: false },
  { emoji: '💡', name: 'Hackathon',      earned: false },
  { emoji: '🗺️', name: 'Treasure Hunt', earned: true },
  { emoji: '🎬', name: 'Doc Night',      earned: false },
  { emoji: '🦁', name: 'Safari Trip',    earned: false },
  { emoji: '🏆', name: 'Challenge Win',  earned: false },
  { emoji: '🤝', name: 'Volunteer',      earned: false },
  { emoji: '🌍', name: 'Earth Day',      earned: true },
];

function renderPassportStamps() {
  const container = document.getElementById('event-passport-stamps');
  if (!container) return;
  container.innerHTML = passportStamps.map(s => `
    <div class="passport-stamp ${s.earned ? 'earned' : ''}">
      <span class="stamp-emoji">${s.earned ? s.emoji : '🔒'}</span>
      <span class="stamp-name">${s.name}</span>
    </div>
  `).join('');
}

// ---- Attendance Badges ----
function renderBadges() {
  const container = document.getElementById('badges-grid');
  if (!container) return;
  const badges = [
    { icon: '🌱', name: 'First Steps',    desc: 'Attend your first event',            unlocked: true },
    { icon: '🔥', name: 'On Fire',        desc: 'Attend 3 events in a week',          unlocked: true },
    { icon: '📸', name: 'Shutterbug',     desc: 'Attend a photography workshop',      unlocked: false },
    { icon: '💡', name: 'Innovator',      desc: 'Participate in the hackathon',       unlocked: false },
    { icon: '🏆', name: 'Champion',       desc: 'Win a challenge or competition',     unlocked: false },
    { icon: '🌍', name: 'Globe Trotter',  desc: 'Attend events in 5 categories',      unlocked: false },
    { icon: '🦁', name: 'Safari Veteran', desc: 'Complete a wildlife safari',         unlocked: false },
    { icon: '⭐', name: 'All-Star',       desc: 'Collect all passport stamps',        unlocked: false },
  ];
  container.innerHTML = badges.map(b => `
    <div class="attendance-badge ${b.unlocked ? '' : 'locked'} animate-on-scroll">
      <div class="badge-icon">${b.icon}</div>
      <h4>${b.name}</h4>
      <p>${b.desc}</p>
      ${b.unlocked ? '<div class="badge-unlock-text">✓ Unlocked</div>' : '<div class="badge-unlock-text" style="color:var(--text-muted);">🔒 Locked</div>'}
    </div>
  `).join('');
  initScrollAnimations();
}
