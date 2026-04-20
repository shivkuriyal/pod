// ===== WILDLIFE EXPERIENCE JS — Species Profiles (Past vs Present) =====

// ---- Endangered Species Data ----
const SPECIES_PROFILES = [
  {
    emoji: '🐅', name: 'Bengal Tiger', sci: 'Panthera tigris tigris',
    status: 'Endangered', statusClass: 'status-endangered',
    img: 'assets/images/hero-tiger.png',
    habitat: 'Dense tropical forests, mangrove swamps, and grasslands',
    regions: ['Sundarbans (India/Bangladesh)', 'Ranthambore, Rajasthan', 'Kanha, Madhya Pradesh', 'Kaziranga, Assam', 'Nepal\'s Terai Arc'],
    pastPop: '100,000+',  pastYear: '1900',
    presentPop: '~4,500', presentYear: '2024',
    decline: '96%',
    threats: ['Poaching for skin & bones', 'Habitat loss to agriculture', 'Human–wildlife conflict', 'Climate change (rising seas threatening Sundarbans)'],
    conservation: 'Project Tiger (1973) brought tigers back from 1,800 to 4,500. Protected reserves cover 80,000 km².',
    funFact: '🌙 Tigers are the only big cats with night vision 6× better than humans — they hunt in total darkness.',
    color: '#e63946'
  },
  {
    emoji: '🐘', name: 'Asian Elephant', sci: 'Elephas maximus',
    status: 'Endangered', statusClass: 'status-endangered',
    img: 'assets/images/elephant-wildlife.png',
    habitat: 'Tropical forests, grasslands, and scrublands of South & SE Asia',
    regions: ['Western Ghats, India', 'Sri Lanka\'s dry zone', 'Borneo, Malaysia', 'Sumatra, Indonesia', 'Myanmar\'s forests'],
    pastPop: '~1,000,000', pastYear: '1900',
    presentPop: '~40,000–50,000', presentYear: '2024',
    decline: '95%',
    threats: ['Deforestation (losing 5% forest/year)', 'Ivory poaching (Africa spills to Asia)', 'Railway & road fragmentation of corridors', 'Human conflict over crops'],
    conservation: 'Elephant corridors now connect 88 fragmented patches in India. GPS collars track 200+ elephants in real time.',
    funFact: '🧠 Elephants have the largest brain of any land animal and can recognise themselves in mirrors — a sign of self-awareness.',
    color: '#f4a261'
  },
  {
    emoji: '🦌', name: 'Spotted Deer (Chital)', sci: 'Axis axis',
    status: 'Locally Vulnerable', statusClass: 'status-vulnerable',
    img: 'assets/images/deer-wildlife.png',
    habitat: 'Deciduous forests and open grasslands across the Indian subcontinent',
    regions: ['Jim Corbett, Uttarakhand', 'Bandipur, Karnataka', 'Kanha, Madhya Pradesh', 'Nepal\'s Terai grasslands', 'Sri Lanka\'s national parks'],
    pastPop: '~500,000+', pastYear: '1970',
    presentPop: '~100,000–200,000', presentYear: '2024',
    decline: '60%+',
    threats: ['Forest fragmentation by highways', 'Hunting by local communities', 'Prey base decline = tiger collapse', 'Invasive plant species replacing grasslands'],
    conservation: 'Chital are a keystone prey species — Project Tiger indirectly protects them. Camera-trap census underway in 50 reserves.',
    funFact: '🦌 Spotted deer can smell a tiger up to 400 metres away — they\'re the ecosystem\'s early-warning system.',
    color: '#52b788'
  },
  {
    emoji: '🦊', name: 'Red Fox', sci: 'Vulpes vulpes',
    status: 'Near Threatened', statusClass: 'status-vulnerable',
    img: 'assets/images/fox-wildlife.png',
    habitat: 'Temperate forests, farmland edges, and increasingly urban fringes',
    regions: ['Himalayan foothills', 'European forests', 'Ladakh highlands', 'Canadian boreal forest', 'British countryside'],
    pastPop: '~1,000,000+', pastYear: '1980',
    presentPop: '~300,000–500,000', presentYear: '2024',
    decline: '50%+',
    threats: ['Urbanisation eating into forest edges', 'Hunting & fur trapping', 'Road kills (highest cause in Europe)', 'Climate change shifting prey availability'],
    conservation: 'Urban fox programmes in cities like London track adaptation. Rewilding corridors in Scotland aim to reconnect populations.',
    funFact: '🌍 Red foxes are the most widespread carnivore on Earth — found on every continent except Antarctica.',
    color: '#d4701a'
  },
  {
    emoji: '🦏', name: 'Indian One-Horned Rhino', sci: 'Rhinoceros unicornis',
    status: 'Vulnerable', statusClass: 'status-vulnerable',
    img: 'assets/images/safari-wildlife.png',
    habitat: 'Tall-grass floodplains and riverine forests in South Asia',
    regions: ['Kaziranga NP, Assam (70% of global pop.)', 'Manas NP, Assam', 'Chitwan NP, Nepal', 'Jaldapara, West Bengal', 'Orang, Assam'],
    pastPop: '~600', pastYear: '1900',
    presentPop: '~4,000', presentYear: '2024',
    decline: 'RECOVERY: +566%',
    threats: ['Poaching for horn (worth $60,000/kg)', 'Flooding from climate change', 'Habitat shrinkage outside protected zones', 'Disease transmission from livestock'],
    conservation: 'One of conservation\'s greatest success stories — from 600 to 4,000 due to Kaziranga\'s strict anti-poaching enforcement.',
    funFact: '⚔️ A rhino\'s horn is made of pure keratin — the same protein as your fingernails. There\'s no medicinal value.',
    color: '#a8dadc'
  }
];

let currentProfileIdx = 0;

function showSpeciesProfile(btn, idx) {
  currentProfileIdx = idx;
  document.querySelectorAll('.sp-nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProfile(idx);
}

function renderProfile(idx) {
  const s = SPECIES_PROFILES[idx];
  const panel = document.getElementById('species-profile-panel');
  if (!panel) return;

  const isRecovery = s.decline.includes('RECOVERY');
  const declineColor = isRecovery ? 'var(--forest-green-light)' : 'var(--coral-red)';

  panel.innerHTML = `
    <div class="profile-layout">
      <!-- Left: Photo + quick stats -->
      <div class="profile-left">
        <div class="profile-img-wrap">
          <img src="${s.img}" alt="${s.name}">
          <div class="profile-status-pill ${s.statusClass}">${s.status}</div>
        </div>
        <div class="profile-quick-stats">
          <div class="pqs-item">
            <div class="pqs-label">Scientific Name</div>
            <div class="pqs-val italic">${s.sci}</div>
          </div>
          <div class="pqs-item">
            <div class="pqs-label">Habitat</div>
            <div class="pqs-val">${s.habitat}</div>
          </div>
          <div class="pqs-item">
            <div class="pqs-label">Regions Found</div>
            <div class="pqs-regions">${s.regions.map(r => `<span class="region-tag">📍 ${r}</span>`).join('')}</div>
          </div>
        </div>
      </div>

      <!-- Right: Deep info -->
      <div class="profile-right">
        <h2>${s.emoji} ${s.name}</h2>

        <!-- Past vs Present CONTRAST -->
        <div class="contrast-block">
          <h4>📊 Population: Past vs Present</h4>
          <div class="contrast-row">
            <div class="contrast-card past">
              <div class="cc-label">🕰️ Then (${s.pastYear})</div>
              <div class="cc-number">${s.pastPop}</div>
              <div class="cc-sublabel">Estimated population</div>
            </div>
            <div class="contrast-arrow">→</div>
            <div class="contrast-card present">
              <div class="cc-label">📅 Now (${s.presentYear})</div>
              <div class="cc-number" style="color:${declineColor}">${s.presentPop}</div>
              <div class="cc-sublabel">${isRecovery ? '🎉 Recovery success!' : '⚠️ Critically reduced'}</div>
            </div>
            <div class="contrast-decline" style="color:${declineColor}">
              <div class="cd-num">${s.decline}</div>
              <div class="cd-label">${isRecovery ? 'population increase' : 'population lost'}</div>
            </div>
          </div>
        </div>

        <!-- Threats -->
        <div class="threats-block">
          <h4>⚠️ What's Killing Them</h4>
          <div class="threats-list">
            ${s.threats.map(t => `<div class="threat-item">🔴 ${t}</div>`).join('')}
          </div>
        </div>

        <!-- Conservation -->
        <div class="conservation-block">
          <h4>🌿 Conservation Efforts</h4>
          <p>${s.conservation}</p>
        </div>

        <!-- Fun fact -->
        <div class="fun-fact-box" style="margin-top:1rem;">
          <strong>Fun Fact:</strong> ${s.funFact}
        </div>

        <a href="learn.html" class="btn btn-primary" style="margin-top:1.5rem;">
          📚 Learn More in Species Database
        </a>
      </div>
    </div>
  `;
}

// ---- Habitat Viewer ----
const HABITATS = {
  rainforest: {
    emoji: '🌴', name: 'Amazon Rainforest',
    animals: ['🦜 Macaw Parrot','🐍 Anaconda','🐸 Poison Dart Frog','🦥 Sloth','🐆 Jaguar'],
    threat: '⚠️ Deforestation rate: 4.5 million acres/year. 20% of Amazon already gone.',
    status: '🔴 Critical',
    facts: ['Produces 20% of Earth\'s oxygen','Home to 10% of all known species','Losing 135 species every single day'],
    gradient: 'linear-gradient(135deg, #0d3b1e, #1b6b3a, #2d8c47)'
  },
  savanna: {
    emoji: '🌾', name: 'African Savanna',
    animals: ['🦁 African Lion','🐘 Bush Elephant','🦒 Giraffe','🦓 Zebra','🦏 White Rhino'],
    threat: '⚠️ Poaching kills 96 elephants every single day. Trophy hunting continues legally.',
    status: '🟠 Vulnerable',
    facts: ['Covers 20% of Africa\'s land area','Hosts the Great Migration of 2M wildebeest','Over 1,000 plant species — all at risk'],
    gradient: 'linear-gradient(135deg, #2a1a0a, #8b5e2b, #c97d2e)'
  },
  ocean: {
    emoji: '🌊', name: 'Deep Ocean',
    animals: ['🐋 Blue Whale','🦈 Great White Shark','🐢 Sea Turtle','🐬 Dolphin','🐠 Coral Fish'],
    threat: '⚠️ 8 million tonnes of plastic dumped yearly. 50% of coral reefs dead since 1950.',
    status: '🔴 Critical',
    facts: ['80% of Earth\'s life is in the ocean','Less than 20% of oceans are explored','Oceans absorb 30% of all CO₂ emitted'],
    gradient: 'linear-gradient(135deg, #03045e, #0077b6, #00b4d8)'
  },
  arctic: {
    emoji: '🧊', name: 'Arctic Tundra',
    animals: ['🐻‍❄️ Polar Bear','🦊 Arctic Fox','🦭 Walrus','🦌 Reindeer','🦅 Snowy Owl'],
    threat: '⚠️ Arctic sea ice shrinking 13% per decade. Polar bears could vanish by 2100.',
    status: '🔴 Critical',
    facts: ['Permafrost stores 1.7 trillion tonnes of carbon','Arctic warms 4× faster than the global average','Polar bears need sea ice to hunt seals'],
    gradient: 'linear-gradient(135deg, #023e8a, #0096c7, #caf0f8)'
  },
  wetland: {
    emoji: '🏞️', name: 'Wetland Ecosystem',
    animals: ['🐊 Saltwater Croc','🦩 Flamingo','🦦 River Otter','🐸 Bullfrog','🦢 Swan'],
    threat: '⚠️ 35% of world\'s wetlands lost since 1970. Draining for agriculture still happening.',
    status: '🟠 Vulnerable',
    facts: ['Wetlands filter water naturally for free','Critical superhighways for migratory birds','Store more carbon per acre than tropical forests'],
    gradient: 'linear-gradient(135deg, #074c2e, #1a6b42, #52b788)'
  }
};

function selectHabitat(btn, id) {
  document.querySelectorAll('.habitat-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderHabitatViewer(id);
}

function renderHabitatViewer(id) {
  const h = HABITATS[id];
  const container = document.getElementById('viewer-container');
  if (!container) return;
  container.style.background = h.gradient;
  container.innerHTML = `
    <div class="hv-content">
      <div class="hv-header">
        <div class="hv-emoji">${h.emoji}</div>
        <div><h3>${h.name}</h3><span class="hv-status">${h.status}</span></div>
      </div>
      <div class="hv-body">
        <div class="hv-animals">
          <h4>🐾 Animals Here</h4>
          ${h.animals.map(a => `<div class="hv-animal">${a}</div>`).join('')}
        </div>
        <div class="hv-right">
          <div class="hv-threat">${h.threat}</div>
          <div class="hv-facts">
            ${h.facts.map(f => `<div class="hv-fact">✓ ${f}</div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---- Safari Booking ----
let selectedSafari = 'Jim Corbett — Tiger Safari';
function pickSafari(el, name) {
  document.querySelectorAll('.safari-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
  selectedSafari = name;
}

function bookSafari() {
  const name = document.getElementById('book-name').value.trim();
  const date = document.getElementById('book-date').value;
  if (!name || !date) { showToast('Please fill in your name and date!', 'error', '⚠️'); return; }
  document.getElementById('booking-form').style.display = 'none';
  const conf = document.getElementById('booking-confirmed');
  conf.style.display = 'block';
  document.getElementById('booking-details').textContent = `${name} • ${selectedSafari} • ${new Date(date).toDateString()}`;
  AppState.addXP(50);
  spawnConfetti();
}

function resetBooking() {
  document.getElementById('booking-form').style.display = 'block';
  document.getElementById('booking-confirmed').style.display = 'none';
}

// ---- Confetti ----
function spawnConfetti() {
  const burst = document.getElementById('confetti-burst');
  if (!burst) return;
  const colors = ['#f4a261','#40916c','#e63946','#a8dadc','#fff'];
  for (let i = 0; i < 30; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-delay:${Math.random()*0.5}s;animation-duration:${0.8+Math.random()*0.8}s`;
    burst.appendChild(c);
    setTimeout(() => c.remove(), 2000);
  }
}

// ---- Lightbox ----
function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  renderProfile(0);
  renderHabitatViewer('rainforest');
});
