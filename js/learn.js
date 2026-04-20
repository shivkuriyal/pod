// ===== LEARN JS =====
document.addEventListener('DOMContentLoaded', () => {
  renderSpecies();
  renderQuiz();
  renderDocumentaries();
  renderTimeline();
  initScrollAnimations();
});

// Species Data
const speciesData = [
  { name: 'Bengal Tiger', sci: 'Panthera tigris tigris', status: 'endangered', pop: '~4,500', habitat: 'Tropical forests', emoji: '🐅', region: 'South Asia' },
  { name: 'Snow Leopard', sci: 'Panthera uncia', status: 'vulnerable', pop: '~7,000', habitat: 'Mountain ranges', emoji: '🐆', region: 'Central Asia' },
  { name: 'Indian Rhinoceros', sci: 'Rhinoceros unicornis', status: 'vulnerable', pop: '~3,700', habitat: 'Grasslands', emoji: '🦏', region: 'South Asia' },
  { name: 'Asiatic Lion', sci: 'Panthera leo persica', status: 'endangered', pop: '~700', habitat: 'Dry forests', emoji: '🦁', region: 'Gujarat, India' },
  { name: 'Hawksbill Turtle', sci: 'Eretmochelys imbricata', status: 'critical', pop: '~23,000', habitat: 'Coral reefs', emoji: '🐢', region: 'Tropical Oceans' },
  { name: 'Red Panda', sci: 'Ailurus fulgens', status: 'endangered', pop: '~10,000', habitat: 'Temperate forests', emoji: '🐼', region: 'Himalayas' },
  { name: 'Pangolin', sci: 'Manis crassicaudata', status: 'critical', pop: 'Unknown', habitat: 'Forests & plains', emoji: '🦔', region: 'Asia & Africa' },
  { name: 'Asian Elephant', sci: 'Elephas maximus', status: 'endangered', pop: '~50,000', habitat: 'Forests & grasslands', emoji: '🐘', region: 'South & SE Asia' },
  { name: 'Great Indian Bustard', sci: 'Ardeotis nigriceps', status: 'critical', pop: '~150', habitat: 'Grasslands', emoji: '🦅', region: 'India' },
];

let currentFilter = 'all';

function renderSpecies() {
  const grid = document.getElementById('species-grid');
  if (!grid) return;
  const search = (document.getElementById('species-search')?.value || '').toLowerCase();
  const filtered = speciesData.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search) || s.sci.toLowerCase().includes(search);
    const matchFilter = currentFilter === 'all' || s.status === currentFilter;
    return matchSearch && matchFilter;
  });
  const statusColors = { critical: 'status-critical', endangered: 'status-endangered', vulnerable: 'status-vulnerable' };
  const statusBgs = { critical: 'rgba(230,57,70,0.2)', endangered: 'rgba(244,162,97,0.2)', vulnerable: 'rgba(168,218,220,0.2)' };
  grid.innerHTML = filtered.map(s => `
    <div class="species-card animate-on-scroll">
      <div class="card-image" style="background:linear-gradient(135deg,${statusBgs[s.status]},var(--card-bg));display:flex;align-items:center;justify-content:center;">
        <span style="font-size:4rem;">${s.emoji}</span>
        <span class="status-tag ${statusColors[s.status]}">${s.status}</span>
      </div>
      <div class="card-body">
        <h3>${s.name}</h3>
        <p class="sci-name">${s.sci}</p>
        <div class="card-stats">
          <span>📊 ${s.pop}</span><span>🌍 ${s.region}</span>
        </div>
        <button class="adopt-btn ${AppState.get().adoptedSpecies.includes(s.name) ? 'adopted' : ''}" onclick="adoptFromLearn('${s.name}', this)">
          ${AppState.get().adoptedSpecies.includes(s.name) ? '💚 Adopted' : '❤️ Adopt Species'}
        </button>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

function filterSpecies() { renderSpecies(); }
function filterByStatus(btn, status) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = status;
  renderSpecies();
}

function adoptFromLearn(name, btn) {
  const state = AppState.get();
  if (state.adoptedSpecies.includes(name)) { showToast(`Already adopted ${name}!`, 'success', '💚'); return; }
  state.adoptedSpecies.push(name);
  AppState.set('adoptedSpecies', state.adoptedSpecies);
  AppState.addXP(50);
  btn.textContent = '💚 Adopted';
  btn.classList.add('adopted');
  showToast(`You adopted ${name}! +50 XP`, 'badge', '❤️');
}

// Quiz
const quizQuestions = [
  { q: 'Which animal is responsible for pollinating 75% of the food crops you eat?', options: ['🐝 Bees', '🦋 Butterflies', '🐦 Birds', '🦇 Bats'], correct: 0, fact: 'Bees pollinate 75% of global food crops. Without them, your diet would lose apples, almonds, coffee, and much more.' },
  { q: 'Your leather shoes likely contribute to the decline of which ecosystem?', options: ['🌊 Coral Reefs', '🌴 Rainforests', '🏔️ Mountains', '🌾 Grasslands'], correct: 1, fact: 'Cattle ranching for leather is the #1 driver of Amazon deforestation, destroying habitats for millions of species.' },
  { q: 'Which endangered animal is hunted for scales used in traditional medicine?', options: ['🐘 Elephant', '🦔 Pangolin', '🦏 Rhinoceros', '🐅 Tiger'], correct: 1, fact: 'Pangolins are the most trafficked mammals on Earth. Their scales are used in traditional medicine despite having no proven benefits.' },
  { q: 'If all sharks disappeared, what would happen to the ocean?', options: ['Nothing changes', 'Coral reefs die', 'Fish populations explode then crash', 'Ocean becomes cleaner'], correct: 2, fact: 'Sharks regulate fish populations. Without them, mid-level predators explode, eating all the herbivorous fish, causing algae to overtake coral reefs.' },
  { q: 'Which everyday product is linked to orangutan habitat destruction?', options: ['🧴 Palm oil products', '🍞 Wheat bread', '🥛 Dairy milk', '🍚 Rice'], correct: 0, fact: 'Palm oil is in ~50% of supermarket products. Its production has destroyed 80% of orangutan habitat in Borneo and Sumatra.' },
];

let currentQ = 0;
let score = 0;
let answered = false;

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  if (currentQ >= quizQuestions.length) {
    const pct = Math.round((score / quizQuestions.length) * 100);
    container.innerHTML = `
      <div class="quiz-result" style="display:block;">
        <div class="result-icon">${pct >= 80 ? '🏆' : pct >= 60 ? '🎯' : '📚'}</div>
        <h3>You scored ${score}/${quizQuestions.length} (${pct}%)</h3>
        <p style="color:var(--text-secondary);margin-bottom:1.5rem;">${pct >= 80 ? 'Amazing! You truly understand wildlife connections!' : pct >= 60 ? 'Good effort! Keep learning about wildlife.' : 'There\'s so much to discover — keep exploring!'}</p>
        <div class="quiz-actions"><button class="btn btn-primary" onclick="resetQuiz()">🔄 Try Again</button><button class="btn btn-secondary" onclick="location.href='#species-db'">📚 Explore Species</button></div>
      </div>`;
    AppState.addXP(score * 20);
    return;
  }
  const q = quizQuestions[currentQ];
  answered = false;
  container.innerHTML = `
    <div class="quiz-progress"><span class="q-num">Q${currentQ + 1}/${quizQuestions.length}</span><div class="progress-bar" style="flex:1"><div class="progress-fill" style="width:${(currentQ / quizQuestions.length) * 100}%"></div></div></div>
    <div class="quiz-question"><h3>${q.q}</h3></div>
    <div class="quiz-options">${q.options.map((o, i) => `
      <div class="quiz-option" onclick="answerQuiz(${i})" id="opt-${i}">
        <span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${o}</span>
      </div>`).join('')}</div>
    <div id="quiz-feedback" style="display:none;padding:1rem;border-radius:var(--radius-md);margin-bottom:1rem;"></div>
    <button class="btn btn-primary" id="quiz-next" style="display:none;width:100%;" onclick="nextQuestion()">Next Question →</button>`;
}

function answerQuiz(i) {
  if (answered) return;
  answered = true;
  const q = quizQuestions[currentQ];
  const opts = document.querySelectorAll('.quiz-option');
  opts[q.correct].classList.add('correct');
  if (i !== q.correct) { opts[i].classList.add('wrong'); }
  else { score++; }
  const feedback = document.getElementById('quiz-feedback');
  feedback.style.display = 'block';
  feedback.style.background = i === q.correct ? 'rgba(45,106,79,0.2)' : 'rgba(230,57,70,0.1)';
  feedback.style.border = `1px solid ${i === q.correct ? 'var(--forest-green)' : 'var(--coral-red)'}`;
  feedback.innerHTML = `<strong>${i === q.correct ? '✅ Correct!' : '❌ Not quite.'}</strong><p style="font-size:0.85rem;margin-top:0.5rem;">${q.fact}</p>`;
  document.getElementById('quiz-next').style.display = 'block';
}

function nextQuestion() { currentQ++; renderQuiz(); }
function resetQuiz() { currentQ = 0; score = 0; renderQuiz(); }

// Documentaries
const DOCUMENTARIES = [
  {
    title: 'Our Planet',
    year: '2019', duration: '8 episodes × 50 min',
    platform: 'Netflix', platformColor: '#E50914',
    narrator: 'Sir David Attenborough',
    rating: '9.3/10',
    tags: ['Ocean', 'Forests', 'Grasslands', 'Climate'],
    desc: 'A landmark series showing the breathtaking beauty of the natural world — and the urgent need to protect it. Each episode focuses on a different ecosystem and the animals fighting to survive there.',
    episodes: ['Coastal Seas', 'Frozen Worlds', 'Jungles', 'Freshwater', 'Deserts', 'High Seas', 'Forests', 'One Planet'],
    link: 'https://www.netflix.com/title/80049832',
    emoji: '🌍', bgColor: 'linear-gradient(135deg,#0a3d2e,#1b6b3a)'
  },
  {
    title: 'Racing Extinction',
    year: '2015', duration: '1h 35 min',
    platform: 'Discovery+', platformColor: '#0074d9',
    narrator: 'Louie Psihoyos',
    rating: '8.1/10',
    tags: ['Extinction', 'Undercover', 'Activism', 'Ocean'],
    desc: 'Filmmakers risk their lives to expose illegal wildlife markets and reveal how human activity is driving species to extinction at 1,000× the natural rate.',
    episodes: ['Feature Film'],
    link: 'https://www.youtube.com/watch?v=4Oc96ezdcL4',
    emoji: '🚨', bgColor: 'linear-gradient(135deg,#3d0a0a,#8b1a1a)'
  },
  {
    title: 'Planet Earth III',
    year: '2023', duration: '8 episodes × 50 min',
    platform: 'BBC One / Max', platformColor: '#7B61FF',
    narrator: 'Sir David Attenborough',
    rating: '9.0/10',
    tags: ['Wildlife', 'Habitats', 'BBC', 'Photography'],
    desc: 'The most ambitious wildlife documentary ever made. Shows how animals are adapting — or failing to — in a world shaped by humans.',
    episodes: ['Coasts', 'Deserts', 'Freshwater', 'Jungles', 'Oceans', 'Mountains', 'Humans', 'One Final Chance'],
    link: 'https://www.bbc.co.uk/programmes/m001drmk',
    emoji: '🌏', bgColor: 'linear-gradient(135deg,#0a1f3d,#1a3a7a)'
  },
  {
    title: 'The Ivory Game',
    year: '2016', duration: '1h 52 min',
    platform: 'Netflix', platformColor: '#E50914',
    narrator: 'Richard Ladkani & Kief Davidson',
    rating: '8.2/10',
    tags: ['Elephants', 'Ivory', 'Crime', 'Africa'],
    desc: 'Undercover investigation revealing the brutal global ivory trade — from African savannas to Chinese black markets. 96 elephants die every single day.',
    episodes: ['Feature Film'],
    link: 'https://www.netflix.com/title/80128695',
    emoji: '🐘', bgColor: 'linear-gradient(135deg,#1a0f00,#5c3a00)'
  },
  {
    title: 'Seaspiracy',
    year: '2021', duration: '1h 29 min',
    platform: 'Netflix', platformColor: '#E50914',
    narrator: 'Ali Tabrizi',
    rating: '7.9/10',
    tags: ['Ocean', 'Fishing', 'Plastic', 'Marine'],
    desc: 'A shocking exposé of how industrial fishing is the greatest threat to marine ecosystems — more damaging than plastic straws combined.',
    episodes: ['Feature Film'],
    link: 'https://www.netflix.com/title/81014008',
    emoji: '🌊', bgColor: 'linear-gradient(135deg,#00144d,#003366)'
  },
  {
    title: 'David Attenborough: A Life on Our Planet',
    year: '2020', duration: '1h 23 min',
    platform: 'Netflix', platformColor: '#E50914',
    narrator: 'Sir David Attenborough',
    rating: '9.0/10',
    tags: ['Climate', 'Biodiversity', 'Vision', 'Hope'],
    desc: 'Attenborough\'s personal witness statement about the collapse of nature over his 93-year life — and his vision for how to restore it.',
    episodes: ['Feature Film'],
    link: 'https://www.netflix.com/title/80216393',
    emoji: '📖', bgColor: 'linear-gradient(135deg,#1a2a0a,#3a5a1a)'
  },
  {
    title: 'Blackfish',
    year: '2013', duration: '1h 23 min',
    platform: 'YouTube (Free)', platformColor: '#FF0000',
    narrator: 'Gabriela Cowperthwaite',
    rating: '8.1/10',
    tags: ['Orcas', 'Captivity', 'Animal Rights', 'SeaWorld'],
    desc: 'The story of Tilikum — a captive orca that killed three people — and an exposé of the psychological damage caused by keeping intelligent animals in small tanks.',
    episodes: ['Feature Film'],
    link: 'https://www.youtube.com/watch?v=_EzOH-BrE1w',
    emoji: '🐋', bgColor: 'linear-gradient(135deg,#001a33,#003366)'
  },
  {
    title: 'Tiger 24',
    year: '2024', duration: '55 min',
    platform: 'National Geographic', platformColor: '#FFCC00',
    narrator: 'NatGeo Documentary',
    rating: '8.5/10',
    tags: ['Tiger', 'India', 'Conservation', 'Success Story'],
    desc: 'The incredible comeback story of the Bengal Tiger — how India went from 1,800 tigers in 1973 to 3,700+ today through one of the world\'s most successful conservation programs.',
    episodes: ['Feature Film'],
    link: 'https://www.nationalgeographic.com/tv/shows/tiger-24',
    emoji: '🐅', bgColor: 'linear-gradient(135deg,#2a0a0a,#6b2020)'
  }
];

function renderDocumentaries() {
  const grid = document.getElementById('docu-grid');
  if (!grid) return;
  grid.innerHTML = DOCUMENTARIES.map((d, i) => `
    <div class="docu-card animate-on-scroll" style="--docu-bg:${d.bgColor}">
      <div class="docu-header" style="background:${d.bgColor}">
        <div class="docu-emoji">${d.emoji}</div>
        <div class="docu-platform-badge" style="background:${d.platformColor}20;border-color:${d.platformColor}40;color:${d.platformColor}">
          ${d.platform}
        </div>
        <div class="docu-rating">⭐ ${d.rating}</div>
        <a href="${d.link}" target="_blank" rel="noopener" class="docu-play-btn" onclick="AppState.addXP(10);showToast('Opening documentary! +10 XP 🎬','success','🎬')">
          ▶ Watch Now
        </a>
      </div>
      <div class="docu-body">
        <div class="docu-meta-row">
          <span class="docu-year">${d.year}</span>
          <span class="docu-duration">🕐 ${d.duration}</span>
        </div>
        <h4>${d.title}</h4>
        <p class="docu-narrator">By ${d.narrator}</p>
        <p class="docu-desc">${d.desc}</p>
        <div class="docu-tags">${d.tags.map(t => `<span class="docu-tag">${t}</span>`).join('')}</div>
        ${d.episodes.length > 1 ? `
          <div class="docu-episodes">
            <div class="ep-label">Episodes:</div>
            <div class="ep-list">${d.episodes.map((ep, i) => `<span class="ep-item">E${i+1}: ${ep}</span>`).join('')}</div>
          </div>` : ''}
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}


// Policy Timeline
function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;
  const policies = [
    { year: '2022', title: 'Kunming-Montreal Global Biodiversity Framework', desc: 'Historic agreement to protect 30% of land and sea by 2030.' },
    { year: '2020', title: 'India Wildlife Protection Amendment', desc: 'Strengthened penalties for wildlife trafficking and added new protected species.' },
    { year: '2015', title: 'Paris Climate Agreement', desc: 'Global commitment to limit warming to 1.5°C, protecting habitats worldwide.' },
    { year: '2010', title: 'Aichi Biodiversity Targets', desc: '20 targets to slow biodiversity loss, including protected areas and sustainable use.' },
    { year: '1992', title: 'Convention on Biological Diversity', desc: 'First global agreement on conservation and sustainable use of biological diversity.' },
    { year: '1973', title: 'CITES — Endangered Species Trade Ban', desc: 'International treaty regulating trade in endangered plant and animal species.' },
    { year: '1972', title: 'India Wildlife Protection Act', desc: 'Landmark legislation establishing protected areas and banning hunting of endangered species.' },
  ];
  container.innerHTML = policies.map(p => `
    <div class="timeline-item animate-on-scroll"><div class="year">${p.year}</div><h4>${p.title}</h4><p>${p.desc}</p></div>
  `).join('');
  initScrollAnimations();
}
