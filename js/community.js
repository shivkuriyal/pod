// ===== COMMUNITY JS =====
document.addEventListener('DOMContentLoaded', () => {
  renderSquads();
  renderPledgeWall();
  renderVolunteerMap();
  renderVolunteerList();
  renderMentors();
  renderSightingMap();
  renderSightingsLog();
  initScrollAnimations();
  animateEcoScore();
});

// ===== SQUADS =====
const defaultSquads = [
  { name: 'Forest Guardians', focus: '🌳 Forest Conservation', members: 7, max: 8, xp: 1240, icon: '🌳' },
  { name: 'Ocean Warriors', focus: '🌊 Marine Protection', members: 5, max: 8, xp: 980, icon: '🌊' },
  { name: 'Tiger Watch', focus: '🦁 Predator Preservation', members: 6, max: 8, xp: 1150, icon: '🐅' },
  { name: 'Feather & Lens', focus: '📸 Wildlife Photography', members: 4, max: 6, xp: 720, icon: '📸' },
];

function renderSquads() {
  const list = document.getElementById('squads-list');
  if (!list) return;
  const squads = JSON.parse(localStorage.getItem('squads') || 'null') || defaultSquads;
  list.innerHTML = squads.map((s, i) => `
    <div class="squad-card animate-on-scroll">
      <div class="squad-header">
        <h4><span>${s.icon}</span> ${s.name}</h4>
        <span class="badge badge-green" style="font-size:0.7rem">${s.focus}</span>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:0.8rem;">${s.members}/${s.max} members · ${s.xp.toLocaleString()} squad XP</p>
      <div class="squad-members">
        ${Array(Math.min(s.members,4)).fill(0).map((_,j) => `<div class="squad-member-avatar av${(j%4)+1}">${String.fromCharCode(65+j)}</div>`).join('')}
        ${s.members > 4 ? `<div class="squad-member-count">+${s.members-4}</div>` : ''}
      </div>
      <div style="display:flex;gap:0.5rem;margin-top:1rem;">
        <button class="btn btn-primary" style="flex:1;padding:0.5rem;font-size:0.85rem;" onclick="joinSquad(${i})">Join Squad</button>
        <button class="btn btn-secondary" style="padding:0.5rem 0.8rem;font-size:0.85rem;" onclick="viewSquad('${s.name}')">View</button>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

function joinSquad(i) {
  const squads = JSON.parse(localStorage.getItem('squads') || 'null') || defaultSquads;
  if (squads[i].members >= squads[i].max) { showToast('Squad is full!', 'success', '⚠️'); return; }
  squads[i].members++;
  localStorage.setItem('squads', JSON.stringify(squads));
  AppState.addXP(40);
  showToast(`Joined ${squads[i].name}! +40 XP`, 'success', '🛡️');
  renderSquads();
}

function viewSquad(name) { showToast(`Viewing squad: ${name}`, 'success', '👁️'); }

function createSquad() {
  const name = document.getElementById('squad-name').value.trim();
  const focus = document.getElementById('squad-focus').value;
  const max = parseInt(document.getElementById('squad-max').value) || 8;
  if (!name) { showToast('Please enter a squad name!', 'success', '⚠️'); return; }
  const squads = JSON.parse(localStorage.getItem('squads') || 'null') || defaultSquads;
  const icon = focus.split(' ')[0];
  squads.unshift({ name, focus, members: 1, max, xp: 0, icon });
  localStorage.setItem('squads', JSON.stringify(squads));
  AppState.addXP(50);
  showToast(`Squad "${name}" created! +50 XP`, 'success', '🚀');
  document.getElementById('squad-name').value = '';
  document.getElementById('squad-desc').value = '';
  renderSquads();
}

// ===== PLEDGE WALL =====
const defaultPledges = [
  { text: 'I pledge to go plastic-free for 30 days and spread awareness on campus.', author: 'Aarav S.' },
  { text: 'I pledge to volunteer 2 hours every weekend for habitat restoration.', author: 'Priya M.' },
  { text: 'I pledge to adopt a plant-based diet to reduce my environmental footprint.', author: 'Rohan K.' },
  { text: 'I pledge to document and report every wildlife sighting I observe on campus.', author: 'Sneha P.' },
  { text: 'I pledge to educate 10 people about endangered species every month.', author: 'Vikram R.' },
  { text: 'I pledge to never purchase products linked to habitat destruction.', author: 'Ananya B.' },
];

function renderPledgeWall() {
  const wall = document.getElementById('pledge-wall');
  const countEl = document.getElementById('pledge-count');
  if (!wall) return;
  const pledges = JSON.parse(localStorage.getItem('pledges') || 'null') || defaultPledges;
  if (countEl) countEl.textContent = pledges.length;
  wall.innerHTML = pledges.slice(0, 6).map(p => `
    <div class="pledge-card animate-on-scroll">
      <p class="pledge-text">${p.text}</p>
      <div class="pledge-author"><span>✋</span><span>${p.author}</span></div>
    </div>
  `).join('');
  initScrollAnimations();
}

function addPledge() {
  const input = document.getElementById('pledge-input');
  const text = input.value.trim();
  if (!text || text.length < 15) { showToast('Write a meaningful pledge (at least 15 chars)!', 'success', '⚠️'); return; }
  const pledges = JSON.parse(localStorage.getItem('pledges') || 'null') || defaultPledges;
  pledges.unshift({ text, author: 'You 🌿' });
  localStorage.setItem('pledges', JSON.stringify(pledges));
  AppState.addXP(20);
  input.value = '';
  showToast('Pledge made! +20 XP 🌿', 'success', '✋');
  renderPledgeWall();
}

// ===== VOLUNTEER MAP =====
function renderVolunteerMap() {
  const mapEl = document.getElementById('volunteer-map');
  if (!mapEl || typeof L === 'undefined') return;
  const map = L.map('volunteer-map').setView([28.6139, 77.2090], 15);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '© CARTO', maxZoom: 19 }).addTo(map);
  const spots = [
    { lat: 28.6145, lng: 77.2080, name: 'Campus Nature Trail', icon: '🌿' },
    { lat: 28.6130, lng: 77.2100, name: 'Library Pond Cleanup', icon: '🦆' },
    { lat: 28.6152, lng: 77.2065, name: 'Tree Planting Zone', icon: '🌳' },
    { lat: 28.6122, lng: 77.2115, name: 'Bird Watching Station', icon: '🐦' },
  ];
  spots.forEach(s => {
    const icon = L.divIcon({ html: `<div style="font-size:1.5rem">${s.icon}</div>`, iconSize: [28, 28], className: '' });
    L.marker([s.lat, s.lng], { icon }).addTo(map)
      .bindPopup(`<strong>${s.icon} ${s.name}</strong><br><button onclick="showToast('Signed up for ${s.name}!','success','✅');AppState.addXP(15)" style="margin-top:5px;padding:4px 10px;background:#2D6A4F;color:white;border:none;border-radius:6px;cursor:pointer">Sign Up</button>`);
  });
}

function renderVolunteerList() {
  const list = document.getElementById('volunteer-list');
  if (!list) return;
  const opps = [
    { title: 'Campus Trail Cleanup', icon: '🌿', date: 'Every Saturday', spots: '12 spots left' },
    { title: 'Library Pond Monitoring', icon: '🦆', date: 'Sun 7:00 AM', spots: '5 spots left' },
    { title: 'Tree Planting Drive', icon: '🌳', date: 'Apr 28', spots: '20 spots left' },
    { title: 'Bird Count Survey', icon: '🐦', date: 'May 5, 6:30 AM', spots: '8 spots left' },
  ];
  list.innerHTML = opps.map(o => `
    <div class="volunteer-item animate-on-scroll" onclick="showToast('Signed up for ${o.title}!','success','✅');AppState.addXP(15)">
      <h4>${o.icon} ${o.title}</h4>
      <div class="vol-meta"><span>📅 ${o.date}</span></div>
      <span class="vol-spots">👥 ${o.spots}</span>
    </div>
  `).join('');
  initScrollAnimations();
}

// ===== MENTORS =====
function renderMentors() {
  const grid = document.getElementById('mentors-grid');
  if (!grid) return;
  const mentors = [
    { name: 'Dr. Meera Nair', role: 'Marine Biologist', expertise: 'Ocean ecosystems & coral reef conservation', avatar: '🌊', grad: '135deg,#A8DADC,#457b9d' },
    { name: 'Prof. Arjun Reddy', role: 'Wildlife Ecologist', expertise: 'Tiger corridors & predator-prey dynamics', avatar: '🐅', grad: '135deg,#2D6A4F,#40916C' },
    { name: 'Dr. Sunita Patel', role: 'Ornithologist', expertise: 'Migratory bird patterns & habitat mapping', avatar: '🦅', grad: '135deg,#F4A261,#e76f51' },
    { name: 'Rajesh Kumar', role: 'Conservation Activist', expertise: 'Community-based conservation & policy', avatar: '🌱', grad: '135deg,#6B4226,#a0522d' },
  ];
  grid.innerHTML = mentors.map(m => `
    <div class="mentor-card animate-on-scroll">
      <div class="mentor-avatar" style="background:linear-gradient(${m.grad});">${m.avatar}</div>
      <h4>${m.name}</h4>
      <div class="mentor-role">${m.role}</div>
      <p>${m.expertise}</p>
      <button class="btn btn-secondary" style="width:100%;padding:0.5rem;font-size:0.85rem;" onclick="showToast('Message sent to ${m.name}!','success','💬')">💬 Connect</button>
    </div>
  `).join('');
  initScrollAnimations();
}

// ===== SIGHTING MAP =====
function renderSightingMap() {
  const mapEl = document.getElementById('sighting-map');
  if (!mapEl || typeof L === 'undefined') return;
  const map = L.map('sighting-map').setView([28.6139, 77.2090], 15);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '© CARTO', maxZoom: 19 }).addTo(map);
  const sightings = JSON.parse(localStorage.getItem('sightings') || '[]');
  const defaults = [
    { lat: 28.6148, lng: 77.2085, species: 'Common Kingfisher', icon: '🐦' },
    { lat: 28.6128, lng: 77.2098, species: 'Monitor Lizard', icon: '🦎' },
    { lat: 28.6155, lng: 77.2072, species: 'Red-wattled Lapwing', icon: '🦅' },
  ];
  [...defaults, ...sightings].forEach(s => {
    if (!s.lat) return;
    const icon = L.divIcon({ html: `<div style="font-size:1.4rem">${s.icon||'📍'}</div>`, iconSize: [24, 24], className: '' });
    L.marker([s.lat, s.lng], { icon }).addTo(map).bindPopup(`<strong>${s.species}</strong>`);
  });
}

function submitSighting() {
  const species = document.getElementById('sight-species').value.trim();
  const location = document.getElementById('sight-location').value.trim();
  const time = document.getElementById('sight-time').value;
  if (!species || !location) { showToast('Fill in species and location!', 'success', '⚠️'); return; }
  const sightings = JSON.parse(localStorage.getItem('sightings') || '[]');
  const newSighting = {
    species, location, time, notes: document.getElementById('sight-notes').value,
    icon: '📍', submittedBy: 'You', timeAgo: 'Just now',
    lat: 28.614 + (Math.random() - 0.5) * 0.01,
    lng: 77.209 + (Math.random() - 0.5) * 0.01,
  };
  sightings.unshift(newSighting);
  localStorage.setItem('sightings', JSON.stringify(sightings));
  AppState.addXP(35);
  showToast(`Sighting reported: ${species}! +35 XP`, 'success', '📍');
  document.getElementById('sight-species').value = '';
  document.getElementById('sight-location').value = '';
  document.getElementById('sight-time').value = '';
  document.getElementById('sight-notes').value = '';
  renderSightingsLog();
}

function previewPhoto(input) {
  if (input.files && input.files[0]) {
    const zone = document.getElementById('upload-zone');
    zone.style.borderColor = 'var(--forest-green-light)';
    zone.querySelector('p').textContent = `📎 ${input.files[0].name}`;
    showToast('Photo attached!', 'success', '📸');
  }
}

// ===== SIGHTINGS LOG =====
function renderSightingsLog() {
  const log = document.getElementById('sightings-log');
  if (!log) return;
  const stored = JSON.parse(localStorage.getItem('sightings') || '[]');
  const defaults = [
    { icon: '🐦', species: 'Common Kingfisher', location: 'Library Pond', submittedBy: 'Aarav S.', timeAgo: '2 hours ago' },
    { icon: '🦎', species: 'Monitor Lizard', location: 'Nature Trail', submittedBy: 'Priya M.', timeAgo: '5 hours ago' },
    { icon: '🦅', species: 'Red-wattled Lapwing', location: 'Sports Ground', submittedBy: 'Rohan K.', timeAgo: 'Yesterday' },
    { icon: '🐝', species: 'Rock Bee Colony', location: 'Admin Building', submittedBy: 'Sneha P.', timeAgo: '2 days ago' },
    { icon: '🦋', species: 'Common Jezebel Butterfly', location: 'Botanical Garden', submittedBy: 'Ananya B.', timeAgo: '3 days ago' },
  ];
  const all = [...stored, ...defaults].slice(0, 8);
  log.innerHTML = all.map(s => `
    <div class="sighting-item animate-on-scroll">
      <span class="sighting-icon">${s.icon || '📍'}</span>
      <div class="sighting-info">
        <h4>${s.species}</h4>
        <div class="sight-meta"><span>📍 ${s.location}</span><span>👤 ${s.submittedBy}</span></div>
      </div>
      <div class="sighting-time">${s.timeAgo}</div>
    </div>
  `).join('');
  initScrollAnimations();
}

// ===== ECO SCORE ANIMATION =====
function animateEcoScore() {
  const el = document.getElementById('eco-score');
  if (!el) return;
  let val = 0;
  const target = 69;
  const interval = setInterval(() => {
    val += 2;
    el.textContent = val;
    if (val >= target) { el.textContent = target; clearInterval(interval); }
  }, 40);
}
