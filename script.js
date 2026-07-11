// ---------- DADOS DE EXEMPLO ----------
// Edite os arrays abaixo para colocar os negócios, posts e eventos reais do seu bairro.

const BUSINESSES = [
  { name: "Padaria Sol Nascente", cat: "alimentacao", catLabel: "Alimentação", desc: "Pão na hora, café fresco e o melhor bolo de fubá do bairro.", rating: 4.9, initials: "PS" },
  { name: "Oficina do Zé", cat: "servicos", catLabel: "Serviços", desc: "Mecânico de confiança há 20 anos cuidando do carro da vizinhança.", rating: 4.8, initials: "OZ" },
  { name: "Espaço Respira", cat: "saude", catLabel: "Saúde & bem-estar", desc: "Yoga, massagem e terapias integrativas a poucos passos de casa.", rating: 5.0, initials: "ER" },
  { name: "Marcenaria Raiz", cat: "casa", catLabel: "Casa & reforma", desc: "Móveis sob medida e pequenos reparos com hora marcada.", rating: 4.7, initials: "MR" },
  { name: "Salão da Bia", cat: "moda", catLabel: "Moda & beleza", desc: "Corte, coloração e cuidado capilar com atendimento personalizado.", rating: 4.9, initials: "SB" },
  { name: "Mercadinho Vizinhança", cat: "alimentacao", catLabel: "Alimentação", desc: "Hortifruti fresco direto de produtores da região.", rating: 4.6, initials: "MV" },
  { name: "Clínica Bem Cuidar", cat: "saude", catLabel: "Saúde & bem-estar", desc: "Consultas e exames de rotina sem sair do bairro.", rating: 4.8, initials: "CB" },
  { name: "Chaveiro 24h Lima", cat: "servicos", catLabel: "Serviços", desc: "Atendimento rápido para emergências a qualquer hora.", rating: 4.7, initials: "CL" },
  { name: "Ateliê Costurar", cat: "moda", catLabel: "Moda & beleza", desc: "Ajustes, consertos e roupas sob medida com carinho.", rating: 4.9, initials: "AC" },
];

const POSTS = [
  { tag: "Memória do bairro", title: "Como era a Rua das Palmeiras nos anos 80", excerpt: "Moradores antigos contam como o bairro se transformou nas últimas décadas.", date: "8 de julho", emoji: "🏘️" },
  { tag: "Gente do bairro", title: "Dona Marta e 30 anos de padaria", excerpt: "A história de quem acorda às 4h para alimentar a vizinhança todos os dias.", date: "5 de julho", emoji: "🥖" },
  { tag: "Novidade", title: "Nova praça vai ganhar horta comunitária", excerpt: "Projeto aprovado pela associação de moradores começa em agosto.", date: "2 de julho", emoji: "🌱" },
  { tag: "Dica local", title: "5 negócios pouco conhecidos que valem a visita", excerpt: "Uma seleção de pequenos comércios escondidos que merecem seu apoio.", date: "28 de junho", emoji: "⭐" },
];

const EVENTS = {
  "Seg": [
    { time: "18:00", period: "seg", title: "Roda de conversa da associação de moradores", loc: "Salão comunitário", badge: "Comunidade" },
  ],
  "Ter": [],
  "Qua": [
    { time: "19:30", period: "qua", title: "Aula aberta de yoga no Espaço Respira", loc: "Espaço Respira", badge: "Bem-estar" },
  ],
  "Qui": [
    { time: "17:00", period: "qui", title: "Feira de produtores locais", loc: "Praça Central", badge: "Feira" },
    { time: "20:00", period: "qui", title: "Noite de jazz no Café da Esquina", loc: "Café da Esquina", badge: "Cultura" },
  ],
  "Sex": [
    { time: "16:00", period: "sex", title: "Contação de histórias infantil", loc: "Biblioteca do bairro", badge: "Família" },
  ],
  "Sáb": [
    { time: "09:00", period: "sáb", title: "Mutirão de limpeza da praça", loc: "Praça Central", badge: "Voluntariado" },
    { time: "15:00", period: "sáb", title: "Torneio de futebol da vizinhança", loc: "Quadra do bairro", badge: "Esporte" },
  ],
  "Dom": [
    { time: "10:00", period: "dom", title: "Feira de artesanato local", loc: "Rua das Palmeiras", badge: "Feira" },
  ],
};

// ---------- RENDER: NEGÓCIOS ----------
const businessGrid = document.getElementById("businessGrid");

function renderBusinesses(filter) {
  const list = filter === "todos" ? BUSINESSES : BUSINESSES.filter(b => b.cat === filter);
  businessGrid.innerHTML = list.map(b => `
    <div class="card">
      <div class="biz-top">
        <div class="biz-avatar">${b.initials}</div>
        <div>
          <p class="biz-name">${b.name}</p>
          <p class="biz-cat">${b.catLabel}</p>
        </div>
      </div>
      <p class="biz-desc">${b.desc}</p>
      <div class="biz-meta">
        <span class="biz-rating">★ ${b.rating.toFixed(1)}</span>
        <span>No bairro</span>
      </div>
    </div>
  `).join("");
}

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#filters .chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderBusinesses(btn.dataset.filter);
});

renderBusinesses("todos");

// ---------- RENDER: BLOG ----------
const blogGrid = document.getElementById("blogGrid");
blogGrid.innerHTML = POSTS.map(p => `
  <div class="card blog-card">
    <div class="blog-cover">${p.emoji}</div>
    <div class="blog-body">
      <span class="blog-tag">${p.tag}</span>
      <h3 class="blog-title">${p.title}</h3>
      <p class="blog-excerpt">${p.excerpt}</p>
      <span class="blog-date">${p.date}</span>
    </div>
  </div>
`).join("");

// ---------- RENDER: AGENDA ----------
const dayTabs = document.getElementById("dayTabs");
const agendaList = document.getElementById("agendaList");
const days = Object.keys(EVENTS);

dayTabs.innerHTML = days.map((d, i) => `
  <button class="day-tab ${i === 0 ? "active" : ""}" data-day="${d}">${d}</button>
`).join("");

function renderAgenda(day) {
  const items = EVENTS[day] || [];
  if (items.length === 0) {
    agendaList.innerHTML = `<p class="empty-state">Nenhum evento programado para ${day} ainda.</p>`;
    return;
  }
  agendaList.innerHTML = items.map(ev => `
    <div class="event-row">
      <div class="event-time">
        <strong>${ev.time}</strong>
        <span>${ev.period}</span>
      </div>
      <div class="event-divider"></div>
      <div class="event-info">
        <p class="event-title">${ev.title}</p>
        <p class="event-loc">${ev.loc}</p>
      </div>
      <span class="event-badge">${ev.badge}</span>
    </div>
  `).join("");
}

dayTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".day-tab");
  if (!btn) return;
  document.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  renderAgenda(btn.dataset.day);
});

renderAgenda(days[0]);

// ---------- NAV MOBILE ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- FORM ----------
const signupForm = document.getElementById("signupForm");
const formNote = document.getElementById("formNote");

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formNote.textContent = "Recebemos seu cadastro! Em breve entraremos em contato.";
  signupForm.reset();
});

// ---------- SCROLL REVEAL ----------
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Cards entram com leve atraso escalonado ao carregar as seções
document.querySelectorAll(".business-grid .card, .blog-grid .card").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 40}ms`;
});
