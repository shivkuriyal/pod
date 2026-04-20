// ===== CHALLENGE HUB JS =====
document.addEventListener('DOMContentLoaded', () => {
  renderLeaderboard();
  renderPodium();
  renderMissions();
  renderPassport();
  renderProblems();
  renderStreakTracker();
  renderPrizes();
  initTreasureMap();
  initCountdown();
  renderDashboard();
  initScrollAnimations();
});

// LEADERBOARD DATA
const leaderboardData = [
  { name: 'Aarav Sharma', xp: 1850, level: 18, badges: ['🌿','🔭','🦁','🏆','🌊'], avatar: 'AS' },
  { name: 'Priya Patel', xp: 1720, level: 17, badges: ['🌿','🔭','🦁','🏆'], avatar: 'PP' },
  { name: 'Rohan Gupta', xp: 1580, level: 15, badges: ['🌿','🔭','🦁'], avatar: 'RG' },
  { name: 'Ananya Singh', xp: 1450, level: 14, badges: ['🌿','🔭','🦁','🌊'], avatar: 'AS' },
  { name: 'Vikram Reddy', xp: 1320, level: 13, badges: ['🌿','🔭'], avatar: 'VR' },
  { name: 'Sneha Das', xp: 1100, level: 11, badges: ['🌿','🔭','🦁'], avatar: 'SD' },
  { name: 'Karthik Nair', xp: 980, level: 9, badges: ['🌿','🔭'], avatar: 'KN' },
  { name: 'Meera Joshi', xp: 850, level: 8, badges: ['🌿'], avatar: 'MJ' },
  { name: 'Arjun Kumar', xp: 720, level: 7, badges: ['🌿','🔭'], avatar: 'AK' },
  { name: 'Diya Menon', xp: 650, level: 6, badges: ['🌿'], avatar: 'DM' },
];

function renderLeaderboard() {
  const tbody = document.getElementById('leaderboard-body');
  if (!tbody) return;
  tbody.innerHTML = leaderboardData.map((s, i) => {
    const rankClass = i < 3 ? `rank-${i+1}` : 'rank-other';
    const pct = Math.min((s.xp / 2000) * 100, 100);
    return `<tr>
      <td><span class="rank-badge ${rankClass}">${i+1}</span></td>
      <td><div class="user-cell"><div class="user-avatar">${s.avatar}</div><span>${s.name}</span></div></td>
      <td><strong style="color:var(--amber-gold)">${s.xp.toLocaleString()}</strong></td>
      <td>Lv.${s.level}</td>
      <td><div class="badge-list">${s.badges.map(b=>`<span class="mini-badge">${b}</span>`).join('')}</div></td>
      <td><div class="xp-bar-mini"><div class="xp-bar-fill" style="width:${pct}%"></div></div></td>
    </tr>`;
  }).join('');
}

// MISSIONS
const missions = [
  { icon: '📸', title: 'Photo Safari', desc: 'Upload 3 wildlife photos from campus', xp: 50, progress: 2, total: 3 },
  { icon: '📚', title: 'Knowledge Seeker', desc: 'Read 5 species profiles in the Learn hub', xp: 30, progress: 5, total: 5, completed: true },
  { icon: '🌱', title: 'Green Pledge', desc: 'Make a conservation pledge on the wall', xp: 20, progress: 0, total: 1 },
  { icon: '🗺️', title: 'Explorer', desc: 'Find 3 QR codes in the treasure hunt', xp: 75, progress: 3, total: 3, completed: true },
  { icon: '🤝', title: 'Team Player', desc: 'Join or create a conservation squad', xp: 40, progress: 0, total: 1 },
  { icon: '🎬', title: 'Watchdog', desc: 'Watch 2 conservation documentaries', xp: 35, progress: 1, total: 2 },
];

function renderMissions() {
  const grid = document.getElementById('missions-grid');
  if (!grid) return;
  grid.innerHTML = missions.map((m, i) => {
    const pct = (m.progress / m.total) * 100;
    return `<div class="mission-card ${m.completed ? 'completed' : ''} animate-on-scroll">
      <div class="mission-header"><span class="mission-icon">${m.icon}</span><div><h4>${m.title}</h4></div><span class="mission-xp">+${m.xp} XP</span></div>
      <p>${m.desc}</p>
      <div class="mission-progress"><div class="progress-bar" style="flex:1"><div class="progress-fill" style="width:${pct}%"></div></div><span>${m.progress}/${m.total}</span></div>
      ${!m.completed ? `<button class="btn btn-primary" style="margin-top:1rem;width:100%;padding:0.6rem" onclick="completeMission(${i})">Complete Task</button>` : '<p style="color:var(--forest-green-light);font-size:0.85rem;margin-top:0.8rem;font-weight:600;">✓ Completed!</p>'}
    </div>`;
  }).join('');
  initScrollAnimations();
}

function completeMission(i) {
  missions[i].completed = true;
  missions[i].progress = missions[i].total;
  AppState.addXP(missions[i].xp);
  renderMissions();
}

// PASSPORT
const stamps = [
  { icon: '🐅', name: 'Bengal Tiger', collected: true },
  { icon: '🦚', name: 'Peacock', collected: false },
  { icon: '🐘', name: 'Asian Elephant', collected: true },
  { icon: '🦎', name: 'Monitor Lizard', collected: false },
  { icon: '🦜', name: 'Indian Parrot', collected: true },
  { icon: '🐍', name: 'King Cobra', collected: false },
  { icon: '🦋', name: 'Monarch Butterfly', collected: false },
  { icon: '🐢', name: 'Star Tortoise', collected: false },
];

function renderPassport() {
  const container = document.getElementById('passport-stamps');
  if (!container) return;
  const collected = stamps.filter(s => s.collected).length;
  container.innerHTML = stamps.map((s, i) => `
    <div class="stamp ${s.collected ? 'collected' : ''}" onclick="collectStamp(${i})">
      <span class="stamp-icon">${s.collected ? s.icon : '❓'}</span>
      <span>${s.collected ? s.name : '???'}</span>
    </div>
  `).join('');
  const pEl = document.getElementById('passport-progress');
  const cEl = document.getElementById('stamps-count');
  if (pEl) pEl.style.width = (collected / stamps.length * 100) + '%';
  if (cEl) cEl.textContent = collected;
}

function collectStamp(i) {
  if (!stamps[i].collected) {
    stamps[i].collected = true;
    AppState.addXP(25);
    showToast(`🎉 Discovered ${stamps[i].name}!`, 'badge', stamps[i].icon);
    renderPassport();
  }
}

// TREASURE MAP
function initTreasureMap() {
  const mapEl = document.getElementById('treasure-map');
  if (!mapEl || typeof L === 'undefined') return;
  const map = L.map('treasure-map').setView([28.6139, 77.2090], 15);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CARTO', maxZoom: 19
  }).addTo(map);
  const markers = [
    { lat: 28.6145, lng: 77.2080, species: 'Bengal Tiger', icon: '🐅' },
    { lat: 28.6130, lng: 77.2100, species: 'Asian Elephant', icon: '🐘' },
    { lat: 28.6150, lng: 77.2110, species: 'Indian Parrot', icon: '🦜' },
    { lat: 28.6125, lng: 77.2070, species: 'Peacock', icon: '🦚' },
    { lat: 28.6155, lng: 77.2065, species: 'Monitor Lizard', icon: '🦎' },
  ];
  markers.forEach(m => {
    const icon = L.divIcon({ html: `<div style="font-size:1.8rem;text-align:center;">${m.icon}</div>`, iconSize: [32, 32], className: '' });
    L.marker([m.lat, m.lng], { icon }).addTo(map)
      .bindPopup(`<div style="text-align:center;padding:0.5rem;"><strong>${m.icon} ${m.species}</strong><br><em>Scan QR at this location!</em><br><button onclick="collectStamp(${stamps.findIndex(s=>s.name===m.species)})" style="margin-top:0.5rem;padding:0.3rem 0.8rem;background:#2D6A4F;color:white;border:none;border-radius:6px;cursor:pointer;">Collect Stamp</button></div>`);
  });
}

// HACKATHON PROBLEMS
const problems = [
  { id: 1, title: 'Urban Wildlife Corridors', desc: 'Design a solution to create safe passages for animals through urban areas.', difficulty: 'medium' },
  { id: 2, title: 'Poaching Detection AI', desc: 'Build an AI-based system to detect and alert authorities about poaching activities.', difficulty: 'hard' },
  { id: 3, title: 'Community-based Conservation', desc: 'Create a platform that involves local communities in wildlife protection efforts.', difficulty: 'easy' },
  { id: 4, title: 'Marine Plastic Impact Tracker', desc: 'Develop a tool to track plastic pollution impact on marine wildlife.', difficulty: 'medium' },
];

function renderProblems() {
  const container = document.getElementById('problem-cards');
  const select = document.getElementById('hack-problem');
  if (!container) return;
  container.innerHTML = problems.map(p => `
    <div class="problem-card" onclick="this.classList.toggle('selected')">
      <span class="problem-difficulty diff-${p.difficulty}">${p.difficulty}</span>
      <h4>${p.title}</h4>
      <p style="font-size:0.85rem;color:var(--text-secondary);">${p.desc}</p>
    </div>
  `).join('');
  if (select) {
    select.innerHTML = '<option value="">Select a problem...</option>' + problems.map(p => `<option value="${p.id}">${p.title}</option>`).join('');
  }
}

function registerHackTeam() {
  const team = document.getElementById('hack-team').value;
  const members = document.getElementById('hack-members').value;
  const problem = document.getElementById('hack-problem').value;
  if (!team || !members || !problem) { showToast('Please fill all fields!', 'success', '⚠️'); return; }
  document.getElementById('hack-confirm').style.display = 'block';
  AppState.addXP(100);
  showToast('Team registered for hackathon!', 'success', '🎉');
}

// STREAK TRACKER
const days = [
  { day: 1, label: 'Mon', task: 'Identify 3 campus birds', icon: '🐦', completed: true },
  { day: 2, label: 'Tue', task: 'Share a wildlife fact', icon: '📢', completed: true },
  { day: 3, label: 'Wed', task: 'Plant a seed', icon: '🌱', completed: true },
  { day: 4, label: 'Thu', task: 'Watch a documentary', icon: '🎬', active: true },
  { day: 5, label: 'Fri', task: 'Report a sighting', icon: '📍' },
  { day: 6, label: 'Sat', task: 'Clean a trail', icon: '🧹' },
  { day: 7, label: 'Sun', task: 'Write a pledge', icon: '✍️' },
];

function renderStreakTracker() {
  const container = document.getElementById('streak-tracker');
  if (!container) return;
  container.innerHTML = days.map(d => `
    <div class="day-card ${d.completed ? 'completed' : ''} ${d.active ? 'active' : ''}" onclick="completeDay(${d.day-1})">
      <div class="day-label">${d.label}</div>
      <div class="day-icon">${d.icon}</div>
      <div class="day-num">Day ${d.day}</div>
      <div class="day-task">${d.task}</div>
      ${d.completed ? '<span style="color:var(--forest-green-light);font-size:1.2rem;">✓</span>' : ''}
    </div>
  `).join('');
}

function completeDay(i) {
  if (!days[i].completed) {
    days[i].completed = true;
    days[i].active = false;
    if (days[i + 1]) days[i + 1].active = true;
    AppState.addXP(30);
    renderStreakTracker();
  }
}

// PRIZES
function renderPrizes() {
  const container = document.getElementById('prizes-grid');
  if (!container) return;
  const prizes = [
    { icon: '🥉', tier: 'Bronze', name: 'Campus Merch Pack', req: '3-day streak' },
    { icon: '🥈', tier: 'Silver', name: 'Wildlife Book Set', req: '5-day streak' },
    { icon: '🥇', tier: 'Gold', name: 'Safari Trip for 2', req: '7-day streak' },
    { icon: '💎', tier: 'Platinum', name: 'Conservation Grant', req: 'Top 3 + 7-day' },
  ];
  container.innerHTML = prizes.map(p => `
    <div class="prize-card animate-on-scroll">
      <div class="prize-icon">${p.icon}</div>
      <div class="prize-tier">${p.tier}</div>
      <h4>${p.name}</h4>
      <div class="prize-req">${p.req}</div>
    </div>
  `).join('');
  initScrollAnimations();
}

// COUNTDOWN
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(target.getHours() + 14);
  setInterval(() => {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const dE = document.getElementById('cd-days'), hE = document.getElementById('cd-hours');
    const mE = document.getElementById('cd-mins'), sE = document.getElementById('cd-secs');
    if (dE) dE.textContent = String(d).padStart(2,'0');
    if (hE) hE.textContent = String(h).padStart(2,'0');
    if (mE) mE.textContent = String(m).padStart(2,'0');
    if (sE) sE.textContent = String(s).padStart(2,'0');
  }, 1000);
}

// PODIUM — top 3 with visual stand
function renderPodium() {
  const container = document.getElementById('podium');
  if (!container) return;
  const top3 = leaderboardData.slice(0, 3);
  const order = [top3[1], top3[0], top3[2]]; // 2nd, 1st, 3rd visual order
  const classes = ['second', 'first', 'third'];
  const crowns = ['🥈', '🥇', '🥉'];
  const ranks = ['#2', '#1', '#3'];
  container.innerHTML = order.map((s, i) => `
    <div class="podium-slot ${classes[i]}">
      <div class="podium-crown">${crowns[i]}</div>
      <div class="podium-avatar">${s.avatar}</div>
      <div class="podium-name">${s.name.split(' ')[0]}</div>
      <div class="podium-xp">${s.xp.toLocaleString()} XP</div>
      <div class="podium-rank-label">${ranks[i]}</div>
    </div>
  `).join('');
}

// DASHBOARD — live XP from AppState
function renderDashboard() {
  const state = AppState.get();
  const xp = state.xp || 0;
  const level = Math.floor(xp / 100) + 1;
  const nextLevelXP = level * 100;
  const toNextLevel = nextLevelXP - xp;
  const pct = Math.min(((xp % 100) / 100) * 100, 100);

  const levelEl = document.getElementById('dash-level-display');
  const xpEl    = document.getElementById('dash-xp-num');
  const nextEl  = document.getElementById('dash-xp-next');
  const barEl   = document.getElementById('dash-xp-bar');

  if (levelEl) levelEl.textContent = `Level ${level}`;
  if (xpEl)    xpEl.textContent = `${xp.toLocaleString()} XP`;
  if (nextEl)  nextEl.textContent = `${toNextLevel} XP to next level`;
  if (barEl)   barEl.style.width = pct + '%';

  // Update impact stats
  const missions = (state.completedMissions || []).length;
  const stamps   = (state.passportStamps || []).length;
  const events   = Math.max(1, Math.floor(xp / 200));

  document.querySelectorAll('.di-item').forEach((item, i) => {
    const nums = [stamps, missions, events, xp];
    const numEl = item.querySelector('.di-num');
    if (numEl) numEl.textContent = i === 3 ? nums[i].toLocaleString() : nums[i];
  });
}

