(function () {
  const D = window.SHIELDA_DATA;
  const STORE_KEY = "shielda_v1";

  const defaultState = () => ({
    user: { name: "Guest", guest: true },
    theme: "dark",
    progress: {}, // moduleId: { completed: bool, lastScore: number }
    quizHistory: [], // { date, topic, score, total, percent, level }
    bookmarks: [], // module ids
    scenarioAnswers: {}, // scenarioId: optionIndex
    dailyTipIndex: Math.floor(Math.random() * D.dailyTips.length),
    streak: { count: 1, lastDate: new Date().toDateString() }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const s = { ...defaultState(), ...JSON.parse(raw) };
      // streak update
      const today = new Date().toDateString();
      if (s.streak.lastDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        s.streak.count = s.streak.lastDate === yesterday ? (s.streak.count || 0) + 1 : 1;
        s.streak.lastDate = today;
        s.dailyTipIndex = Math.floor(Math.random() * D.dailyTips.length);
      }
      return s;
    } catch { return defaultState(); }
  }

  let state = loadState();
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }

  // ---------- helpers ----------
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const esc = (str) => String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => Math.random().toString(36).slice(2,9);
  function pct(n,d){ return d? Math.round((n/d)*100):0; }
  function fmtDate(iso){ try { return new Date(iso).toLocaleDateString(); } catch { return iso; } }

  function getProgressStats() {
    const completed = D.modules.filter(m => state.progress[m.id]?.completed).length;
    const total = D.modules.length;
    const scores = state.quizHistory.map(h => h.percent);
    const avg = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
    const best = scores.length ? Math.max(...scores) : 0;
    return { completed, total, avg, best, percent: pct(completed,total) };
  }

  function badgeFor(percent) {
    if (percent >= 85) return { name: "Cyber Guardian", color: "#22d3ee" };
    if (percent >= 65) return { name: "Cyber Smart", color: "#a78bfa" };
    if (percent >= 40) return { name: "Cyber Aware", color: "#60a5fa" };
    return { name: "Cyber Beginner", color: "#94a3b8" };
  }

  function awarenessScore() {
    const s = getProgressStats();
    const quizPart = s.avg * 0.6;
    const learnPart = s.percent * 0.4;
    return Math.round(quizPart + learnPart);
  }

  // ---------- routing ----------
  const pages = ["home","dashboard","learn","topic","quiz","scenarios","reference","bookmarks","profile","admin"];
  let currentPage = "home";
  let currentTopicId = D.modules[0].id;
  let quizState = null; // { topicId, questions, index, score, answers, done, level }

  function navigate(page, opts={}) {
    currentPage = page;
    if (opts.topicId) currentTopicId = opts.topicId;
    if (opts.quizTopic) startQuiz(opts.quizTopic, opts.level || "Beginner");
    $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.page === page));
    $$(".page").forEach(p => p.classList.toggle("active", p.id === `page-${page}`));
    $("#sidebar").classList.remove("open");
    render();
    window.scrollTo({top:0, behavior:"smooth"});
  }

  // ---------- theme ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = $("#themeToggle");
    if (btn) btn.innerHTML = state.theme === "dark" ? "☀️ <span class='nav-label'>Light Mode</span>" : "🌙 <span class='nav-label'>Dark Mode</span>";
  }
  function toggleTheme() { state.theme = state.theme === "dark" ? "light" : "dark"; save(); applyTheme(); }

  // ---------- renderers ----------
  function render() {
    renderTopbar();
    const fn = {
      home: renderHome, dashboard: renderDashboard, learn: renderLearn, topic: renderTopic,
      quiz: renderQuiz, scenarios: renderScenarios, reference: renderReference,
      bookmarks: renderBookmarks, profile: renderProfile, admin: renderAdmin
    }[currentPage];
    if (fn) fn();
  }

  function renderTopbar() {
    $("#globalSearch").value = $("#globalSearch").value || "";
  }

  function renderHome() {
    const s = getProgressStats();
    $("#page-home").innerHTML = `
      <section class="hero">
        <div class="hero-inner">
          <p class="eyebrow">Your Personal Cyber Safety Guide</p>
          <h1>Stay Aware. <span class="grad">Stay Secure.</span><br/>Stay Shielda.</h1>
          <p class="hero-lead">Learn how to spot online threats, protect your data, and make safer digital choices — through simple lessons, real-world scenarios, and interactive quizzes.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="heroStart">Explore Dashboard</button>
            <button class="btn btn-ghost" id="heroLearn">Start Learning</button>
          </div>
          <div class="hero-stats">
            <div class="hstat"><span class="hstat-num">${D.modules.length}</span><span class="hstat-label">Learning Modules</span></div>
            <div class="hstat"><span class="hstat-num">${D.scenarios.length}</span><span class="hstat-label">Real Scenarios</span></div>
            <div class="hstat"><span class="hstat-num">${Object.values(D.quizzes).flat().length + D.finalQuiz.length}</span><span class="hstat-label">Quiz Questions</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="shield-orb">
            <div class="shield-icon">🛡️</div>
            <div class="orbit orbit-a"></div>
            <div class="orbit orbit-b"></div>
            <div class="float-pill fp1">🔒 Passwords</div>
            <div class="float-pill fp2">🎣 Phishing</div>
            <div class="float-pill fp3">📶 Wi-Fi Safety</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div><p class="eyebrow">What you'll learn</p><h2>Cyber safety, made simple</h2></div>
        </div>
        <div class="feature-grid">
          ${[
            {icon:"📚", t:"Bite-sized Lessons", d:"Beginner-friendly modules on real cyber threats."},
            {icon:"🎯", t:"Interactive Quizzes", d:"Test your knowledge and earn badges."},
            {icon:"🧠", t:"Real-World Scenarios", d:"Practice safe decisions before it matters."},
            {icon:"⚡", t:"Quick Reference", d:"Checklists and steps when you need help fast."}
          ].map(f=>`<div class="feature-card"><div class="ficon">${f.icon}</div><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div><p class="eyebrow">Learning modules</p><h2>Explore topics</h2></div>
          <button class="btn btn-ghost btn-sm" id="homeSeeAll">See all →</button>
        </div>
        <div class="modules-grid">
          ${D.modules.slice(0,4).map(m=>moduleCard(m)).join("")}
        </div>
      </section>

      <section class="section banner-cta">
        <div>
          <h2>Not sure where to start?</h2>
          <p>Take the "Think Before You Click" challenge and see how cyber-safe your instincts are.</p>
        </div>
        <button class="btn btn-primary" id="homeScenario">Try a Scenario</button>
      </section>
    `;
    $("#heroStart").onclick = () => navigate("dashboard");
    $("#heroLearn").onclick = () => navigate("learn");
    $("#homeSeeAll").onclick = () => navigate("learn");
    $("#homeScenario").onclick = () => navigate("scenarios");
    bindModuleCards($("#page-home"));
  }

  function moduleCard(m) {
    const done = state.progress[m.id]?.completed;
    const bookmarked = state.bookmarks.includes(m.id);
    return `
      <div class="module-card" data-topic="${m.id}">
        <div class="mc-top">
          <span class="mc-icon">${m.icon}</span>
          <div class="mc-badges">
            ${done ? '<span class="pill pill-green">Completed</span>' : '<span class="pill pill-muted">Not started</span>'}
            <button class="icon-btn bookmark-btn ${bookmarked?'active':''}" data-bookmark="${m.id}" title="Bookmark">${bookmarked?'★':'☆'}</button>
          </div>
        </div>
        <p class="mc-cat">${esc(m.category)}</p>
        <h3>${esc(m.title)}</h3>
        <p class="mc-desc">${esc(m.summary)}</p>
        <div class="mc-footer">
          <button class="btn btn-sm btn-primary" data-open-topic="${m.id}">Learn</button>
          <button class="btn btn-sm btn-ghost" data-quiz-topic="${m.id}">Quiz</button>
        </div>
      </div>`;
  }

  function bindModuleCards(root) {
    $$("[data-open-topic]", root).forEach(b => b.onclick = (e) => { e.stopPropagation(); navigate("topic", {topicId: b.dataset.openTopic}); });
    $$("[data-quiz-topic]", root).forEach(b => b.onclick = (e) => { e.stopPropagation(); navigate("quiz", {quizTopic: b.dataset.quizTopic, level: "Beginner"}); });
    $$("[data-bookmark]", root).forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const id = b.dataset.bookmark;
      state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(x=>x!==id) : [...state.bookmarks, id];
      save(); render();
    });
    $$(".module-card[data-topic]", root).forEach(card => {
      card.onclick = (e) => { if (e.target.closest("button")) return; navigate("topic", {topicId: card.dataset.topic}); };
    });
  }

  function renderDashboard() {
    const sStats = getProgressStats();
    const score = awarenessScore();
    const badge = badgeFor(sStats.avg || score);
    const recent = state.quizHistory.slice(-3).reverse();
    const recentTopics = D.modules.filter(m => state.progress[m.id]?.lastVisited).sort((a,b)=>(state.progress[b.id].lastVisited||0)-(state.progress[a.id].lastVisited||0)).slice(0,4);
    const tip = D.dailyTips[state.dailyTipIndex % D.dailyTips.length];

    $("#page-dashboard").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Dashboard</p>
          <h1>${esc(D.brand.welcome)}</h1>
          <p class="muted">Your personal guide to understanding cyber threats, protecting your data, and building safer online habits.</p>
        </div>
        <div class="streak-pill" title="Daily learning streak">🔥 ${state.streak.count}-day streak</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card accent">
          <div class="stat-label">Cyber Awareness Score</div>
          <div class="stat-value">${score}<span class="stat-suffix">/100</span></div>
          <div class="bar"><div class="bar-fill" style="width:${score}%"></div></div>
          <div class="stat-note">${esc(badge.name)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Learning Progress</div>
          <div class="stat-value">${sStats.completed}<span class="stat-suffix">/${sStats.total}</span></div>
          <div class="bar"><div class="bar-fill" style="width:${sStats.percent}%"></div></div>
          <div class="stat-note">${sStats.percent}% modules completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Quiz Performance</div>
          <div class="stat-value">${sStats.avg}<span class="stat-suffix">%</span></div>
          <div class="bar"><div class="bar-fill purple" style="width:${sStats.avg}%"></div></div>
          <div class="stat-note">Best score: ${sStats.best}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Topics Available</div>
          <div class="stat-value">${D.modules.length}</div>
          <div class="stat-note muted" style="margin-top:10px">Across ${new Set(D.modules.map(m=>m.category)).size} categories</div>
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <div class="panel-head"><h3>💡 Daily Cyber Safety Tip</h3></div>
          <p class="tip-text">${esc(tip)}</p>
          <button class="btn btn-sm btn-ghost" id="newTip">New tip</button>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>🏅 Your Badge</h3></div>
          <div class="badge-display">
            <div class="badge-ring" style="--bc:${badge.color}"><span>🛡️</span></div>
            <div>
              <div class="badge-name" style="color:${badge.color}">${esc(badge.name)}</div>
              <p class="muted small">Based on your quiz performance. Keep learning to level up!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <div class="panel-head"><h3>📈 Learning by Module</h3></div>
          <div class="progress-list">
            ${D.modules.map(m=>{
              const done = state.progress[m.id]?.completed;
              const sc = state.progress[m.id]?.lastScore;
              return `<div class="prog-row">
                <span class="prog-icon">${m.icon}</span>
                <span class="prog-name">${esc(m.title)}</span>
                <div class="bar small"><div class="bar-fill ${done?'green':''}" style="width:${done?100:(sc||0)}%"></div></div>
                <span class="prog-val">${done?'Done':(sc!=null?sc+'%':'—')}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>🕘 Recent Quiz Activity</h3></div>
          ${recent.length ? `<div class="recent-list">${recent.map(r=>`
            <div class="recent-item">
              <div><div class="recent-title">${esc(r.topic)}</div><div class="muted small">${fmtDate(r.date)} · ${esc(r.level||'')}</div></div>
              <span class="pill ${r.percent>=60?'pill-green':'pill-warn'}">${r.percent}%</span>
            </div>`).join("")}</div>` : `<p class="muted">No quizzes taken yet. <button class="link-btn" id="dashTakeQuiz">Take one now</button></p>`}
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <div class="panel-head"><h3>🚀 Quick Access</h3><span class="muted small">Jump back in</span></div>
          <div class="quick-grid">
            ${D.modules.slice(0,4).map(m=>`
              <button class="quick-card" data-open-topic="${m.id}">
                <span class="qc-icon">${m.icon}</span>
                <span class="qc-title">${esc(m.title)}</span>
                <span class="qc-arrow">→</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>🕘 Recently Viewed Topics</h3></div>
          ${recentTopics.length ? `<div class="recent-list">${recentTopics.map(m=>`
            <button class="recent-item recent-link" data-open-topic="${m.id}">
              <div style="display:flex;align-items:center;gap:10px"><span class="prog-icon">${m.icon}</span><div><div class="recent-title">${esc(m.title)}</div><div class="muted small">${esc(m.category)}</div></div></div>
              <span class="qc-arrow">→</span>
            </button>`).join("")}</div>` : `<p class="muted">No topics viewed yet. <button class="link-btn" id="dashStartLearn">Start learning</button></p>`}
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <div class="panel-head"><h3>🧩 Cyber Safety Myth vs Fact</h3></div>
          <div class="myth-list">
            ${D.myths.map(x=>`<div class="myth-item"><div class="myth"><span class="myth-label">Myth</span>${esc(x.myth)}</div><div class="fact"><span class="fact-label">Fact</span>${esc(x.fact)}</div></div>`).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>📘 Cyber Glossary</h3></div>
          <div class="glossary-list">
            ${D.glossary.map(g=>`<div class="glossary-item"><span class="gloss-term">${esc(g.term)}</span><span class="gloss-def">${esc(g.def)}</span></div>`).join("")}
          </div>
        </div>
      </div>

      <div class="panel emergency-panel">
        <div class="panel-head"><h3>🆘 Emergency Cyber Safety Reference</h3></div>
        <p class="muted">If you suspect financial cyber fraud in India, act fast:</p>
        <div class="emergency-actions">
          <a class="btn btn-danger" href="https://cybercrime.gov.in/" target="_blank" rel="noopener">Report at cybercrime.gov.in</a>
          <div class="helpline"><span class="helpline-label">Helpline</span><span class="helpline-num">1930</span></div>
          <button class="btn btn-ghost" id="dashRef">Open Quick Reference</button>
        </div>
        <p class="small muted" style="margin-top:10px">Also contact your bank/payment provider immediately. Shielda provides educational guidance, not official legal or emergency advice.</p>
      </div>
    `;
    $("#newTip").onclick = () => { state.dailyTipIndex = (state.dailyTipIndex + 1) % D.dailyTips.length; save(); renderDashboard(); };
    const tq = $("#dashTakeQuiz"); if (tq) tq.onclick = () => navigate("quiz");
    const sl = $("#dashStartLearn"); if (sl) sl.onclick = () => navigate("learn");
    $("#dashRef").onclick = () => navigate("reference");
    bindModuleCards($("#page-dashboard"));
  }

  function renderLearn() {
    const q = ($("#learnSearch")?.value || "").toLowerCase().trim();
    const cat = window._learnCat || "All";
    const cats = ["All", ...new Set(D.modules.map(m=>m.category))];
    const filtered = D.modules.filter(m => {
      const matchCat = cat === "All" || m.category === cat;
      const hay = (m.title+" "+m.summary+" "+m.category).toLowerCase();
      return matchCat && (!q || hay.includes(q));
    });
    $("#page-learn").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Learn Cyber Safety</p>
          <h1>Learning Modules</h1>
          <p class="muted">Simple, practical lessons to help you stay safe online.</p>
        </div>
      </div>
      <div class="filter-bar">
        <div class="search-wrap">
          <span class="search-ico">🔎</span>
          <input id="learnSearch" class="input" placeholder="Search topics..." value="${esc(q)}" />
        </div>
        <div class="chip-row">
          ${cats.map(c=>`<button class="chip ${c===cat?'active':''}" data-lcat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
      </div>
      <div class="modules-grid">
        ${filtered.map(m=>moduleCard(m)).join("") || `<div class="empty">No topics match your search.</div>`}
      </div>
    `;
    $("#learnSearch").oninput = (e) => { window._learnSearch = e.target.value; renderLearn(); $("#learnSearch").focus(); $("#learnSearch").setSelectionRange(e.target.value.length, e.target.value.length); };
    $$("#page-learn [data-lcat]").forEach(b => b.onclick = () => { window._learnCat = b.dataset.lcat; renderLearn(); });
    bindModuleCards($("#page-learn"));
  }

  function renderTopic() {
    const m = D.modules.find(x=>x.id===currentTopicId) || D.modules[0];
    currentTopicId = m.id;
    state.progress[m.id] = { ...(state.progress[m.id]||{}), lastVisited: Date.now() };
    save();
    const done = state.progress[m.id]?.completed;
    const bookmarked = state.bookmarks.includes(m.id);
    const related = D.modules.filter(x=>x.id!==m.id && x.category===m.category).slice(0,3);
    const related2 = related.length<3 ? [...related, ...D.modules.filter(x=>x.id!==m.id && !related.includes(x)).slice(0,3-related.length)] : related;

    $("#page-topic").innerHTML = `
      <div class="breadcrumb"><button class="link-btn" id="backLearn">← Back to modules</button></div>
      <div class="topic-hero">
        <div class="topic-hero-top">
          <span class="topic-icon">${m.icon}</span>
          <div class="topic-badges">
            <span class="pill pill-muted">${esc(m.category)}</span>
            ${done ? '<span class="pill pill-green">Completed</span>' : ''}
            <button class="icon-btn bookmark-btn ${bookmarked?'active':''}" id="topicBookmark" title="Bookmark">${bookmarked?'★ Bookmarked':'☆ Bookmark'}</button>
          </div>
        </div>
        <h1>${esc(m.title)}</h1>
        <p class="topic-lead">${esc(m.definition)}</p>
        <div class="topic-actions">
          <button class="btn btn-primary" id="topicQuiz">Take Topic Quiz</button>
          <button class="btn ${done?'btn-ghost':'btn-success'}" id="topicComplete">${done?'Mark as Incomplete':'Mark as Completed'}</button>
        </div>
      </div>

      <div class="topic-layout">
        <div class="topic-main">
          <div class="panel">
            <h3>📖 What is this?</h3>
            <p>${esc(m.explanation)}</p>
          </div>
          <div class="panel">
            <h3>🌍 Real-World Scenario</h3>
            <p class="scenario-box">${esc(m.scenario)}</p>
          </div>
          <div class="panel two-col">
            <div>
              <h3>⚠️ Warning Signs</h3>
              <ul class="checklist warn">${m.warningSigns.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <h3>🛡️ Prevention Techniques</h3>
              <ul class="checklist good">${m.prevention.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="panel two-col">
            <div>
              <h3>✅ Do's</h3>
              <ul class="checklist good">${m.dos.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <h3>🚫 Don'ts</h3>
              <ul class="checklist bad">${m.donts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>
          <details class="panel details">
            <summary><h3 style="display:inline">🆘 What to do if affected</h3></summary>
            <ul class="checklist info" style="margin-top:12px">${m.ifAffected.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
          </details>
          <div class="panel takeaway">
            <h3>🔑 Key Takeaways</h3>
            <ul class="takeaways">${m.takeaways.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
          </div>
        </div>
        <aside class="topic-aside">
          <div class="panel">
            <h3>Related Topics</h3>
            <div class="related-list">
              ${related2.map(r=>`<button class="related-item" data-open-topic="${r.id}"><span>${r.icon}</span><span>${esc(r.title)}</span></button>`).join("")}
            </div>
          </div>
          <div class="panel">
            <h3>Quick Tip</h3>
            <p class="muted small">${esc(D.dailyTips[state.dailyTipIndex % D.dailyTips.length])}</p>
          </div>
        </aside>
      </div>
    `;
    $("#backLearn").onclick = () => navigate("learn");
    $("#topicQuiz").onclick = () => navigate("quiz", {quizTopic: m.id, level:"Beginner"});
    $("#topicBookmark").onclick = () => {
      state.bookmarks = state.bookmarks.includes(m.id) ? state.bookmarks.filter(x=>x!==m.id) : [...state.bookmarks, m.id];
      save(); renderTopic();
    };
    $("#topicComplete").onclick = () => {
      const cur = state.progress[m.id] || {};
      state.progress[m.id] = { ...cur, completed: !cur.completed };
      save(); renderTopic();
    };
    bindModuleCards($("#page-topic"));
  }
  // ---------- Quiz ----------
  function getQuizQuestions(topicId, level) {
    let pool;
    if (topicId === "final") pool = [...D.finalQuiz];
    else pool = [...(D.quizzes[topicId] || [])];
    // simulate difficulty by picking/ordering (our pools are small; we tag by level for UX)
    // Beginner: as-is; Intermediate: shuffle; Advanced: shuffle + add cross questions if final
    const shuffled = pool.sort(() => Math.random() - 0.5);
    if (level === "Beginner") return pool.slice(0, Math.min(5, pool.length));
    if (level === "Intermediate") return shuffled.slice(0, Math.min(6, pool.length));
    // Advanced: mix in a few from other pools for topic quizzes
    if (topicId !== "final") {
      const others = Object.entries(D.quizzes).filter(([k])=>k!==topicId).flatMap(([,v])=>v).sort(()=>Math.random()-0.5).slice(0,2);
      return [...shuffled, ...others].sort(()=>Math.random()-0.5).slice(0, Math.min(6, shuffled.length+others.length));
    }
    return shuffled.slice(0, Math.min(10, shuffled.length));
  }

  function startQuiz(topicId, level) {
    const questions = getQuizQuestions(topicId, level);
    quizState = { topicId, level, questions, index: 0, score: 0, answers: [], done: false, startedAt: Date.now() };
  }

  function renderQuiz() {
    const topics = [{id:"final", title:"Comprehensive Final Assessment", icon:"🏆"}, ...D.modules.map(m=>({id:m.id,title:m.title,icon:m.icon}))];
    const selectedTopic = quizState?.topicId || "final";
    const level = quizState?.level || "Beginner";

    if (!quizState) startQuiz("final","Beginner");
    const qs = quizState;

    $("#page-quiz").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Interactive Quiz</p>
          <h1>Test Your Cyber Safety Knowledge</h1>
          <p class="muted">Pick a topic and difficulty, then see how cyber-smart you are.</p>
        </div>
      </div>

      <div class="panel quiz-setup">
        <div class="setup-row">
          <label class="field"><span>Topic</span>
            <select id="quizTopic" class="input">
              ${topics.map(t=>`<option value="${t.id}" ${t.id===qs.topicId?'selected':''}>${t.icon} ${esc(t.title)}</option>`).join("")}
            </select>
          </label>
          <label class="field"><span>Difficulty</span>
            <select id="quizLevel" class="input">
              ${["Beginner","Intermediate","Advanced"].map(l=>`<option ${l===qs.level?'selected':''}>${l}</option>`).join("")}
            </select>
          </label>
          <div class="field field-action">
            <span>&nbsp;</span>
            <button class="btn btn-primary" id="quizStart">Start / Restart</button>
          </div>
        </div>
      </div>

      <div class="panel quiz-panel" id="quizPanel">
        ${renderQuizBody()}
      </div>
    `;

    $("#quizStart").onclick = () => {
      const t = $("#quizTopic").value;
      const l = $("#quizLevel").value;
      startQuiz(t,l);
      renderQuiz();
    };
    bindQuizBody();
  }

  function renderQuizBody() {
    const qs = quizState;
    if (!qs.questions.length) return `<p class="muted">No questions available for this topic.</p>`;
    if (qs.done) return renderQuizResult();

    const q = qs.questions[qs.index];
    const answered = qs.answers[qs.index];
    const progress = pct(qs.index, qs.questions.length);
    return `
      <div class="quiz-top">
        <div class="muted small">Question ${qs.index+1} of ${qs.questions.length}</div>
        <div class="pill pill-muted">${esc(qs.level)}</div>
      </div>
      <div class="bar" style="margin:10px 0 18px"><div class="bar-fill" style="width:${progress}%"></div></div>
      <h2 class="q-text">${esc(q.q)}</h2>
      <div class="options">
        ${q.options.map((opt,i)=>{
          let cls = "option";
          if (answered !== undefined) {
            if (i === q.answer) cls += " correct";
            else if (i === answered) cls += " wrong";
            else cls += " dim";
          }
          return `<button class="${cls}" data-opt="${i}" ${answered!==undefined?'disabled':''}>
            <span class="opt-letter">${String.fromCharCode(65+i)}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join("")}
      </div>
      ${answered !== undefined ? `
        <div class="feedback ${answered===q.answer?'good':'bad'}">
          <strong>${answered===q.answer?'Correct!':'Not quite.'}</strong> ${esc(q.why)}
        </div>
        <div class="quiz-actions">
          <button class="btn btn-primary" id="quizNext">${qs.index === qs.questions.length-1 ? 'See Results' : 'Next Question'}</button>
        </div>
      ` : `<p class="muted small" style="margin-top:14px">Select an answer to see feedback.</p>`}
    `;
  }

  function bindQuizBody() {
    $$("#quizPanel [data-opt]").forEach(btn => btn.onclick = () => {
      const qs = quizState;
      if (qs.answers[qs.index] !== undefined) return;
      const pick = Number(btn.dataset.opt);
      qs.answers[qs.index] = pick;
      if (pick === qs.questions[qs.index].answer) qs.score++;
      render(); // rerender quiz page
    });
    const next = $("#quizNext");
    if (next) next.onclick = () => {
      const qs = quizState;
      if (qs.index < qs.questions.length - 1) { qs.index++; }
      else { finishQuiz(); }
      render();
    };
  }

  function finishQuiz() {
    const qs = quizState;
    qs.done = true;
    const total = qs.questions.length;
    const percent = pct(qs.score, total);
    const topicName = qs.topicId === "final" ? "Final Assessment" : (D.modules.find(m=>m.id===qs.topicId)?.title || qs.topicId);
    const entry = { date: new Date().toISOString(), topic: topicName, topicId: qs.topicId, score: qs.score, total, percent, level: qs.level };
    state.quizHistory.push(entry);
    if (qs.topicId !== "final") {
      const prev = state.progress[qs.topicId]?.lastScore || 0;
      state.progress[qs.topicId] = { ...(state.progress[qs.topicId]||{}), lastScore: Math.max(prev, percent), completed: state.progress[qs.topicId]?.completed || percent >= 60 };
    }
    save();
  }

  function renderQuizResult() {
    const qs = quizState;
    const total = qs.questions.length;
    const percent = pct(qs.score, total);
    const badge = badgeFor(percent);
    const msg = percent >= 85 ? "Excellent! You're a cyber safety champion." : percent >= 60 ? "Good job! You're building strong cyber awareness." : "Nice try! Review the modules and try again.";
    return `
      <div class="result">
        <div class="result-badge" style="--bc:${badge.color}">
          <div class="result-ring"><span>${percent}%</span></div>
        </div>
        <p class="eyebrow">Quiz Complete</p>
        <h2>${esc(badge.name)}</h2>
        <p class="muted">${esc(msg)}</p>
        <div class="result-stats">
          <div class="rstat"><span class="rnum">${qs.score}/${total}</span><span class="rlabel">Correct</span></div>
          <div class="rstat"><span class="rnum">${percent}%</span><span class="rlabel">Score</span></div>
          <div class="rstat"><span class="rnum">${esc(qs.level)}</span><span class="rlabel">Level</span></div>
        </div>
        <div class="hero-actions" style="justify-content:center;margin-top:18px">
          <button class="btn btn-primary" id="quizRetry">Retry Quiz</button>
          <button class="btn btn-ghost" id="quizGoLearn">Review Modules</button>
        </div>
      </div>
    `;
  }
  // ---------- Scenarios ----------
  function renderScenarios() {
    const idx = window._scenarioIdx || 0;
    const sc = D.scenarios[idx];
    const answered = state.scenarioAnswers[sc.id];
    const total = D.scenarios.length;
    const correctCount = D.scenarios.filter(s => {
      const a = state.scenarioAnswers[s.id];
      return a !== undefined && s.options[a].safe;
    }).length;

    $("#page-scenarios").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Real-World Scenarios</p>
          <h1>Think Before You Click</h1>
          <p class="muted">Practice safe decisions in realistic situations. All examples are fictional and for education only.</p>
        </div>
        <div class="pill pill-muted">${correctCount}/${Object.keys(state.scenarioAnswers).length} safe choices</div>
      </div>

      <div class="scenario-progress">
        ${D.scenarios.map((s,i)=>{
          const a = state.scenarioAnswers[s.id];
          const cls = a===undefined ? '' : (s.options[a].safe ? 'done-good' : 'done-bad');
          return `<button class="sp-dot ${i===idx?'active':''} ${cls}" data-sidx="${i}" title="${esc(s.title)}">${i+1}</button>`;
        }).join('')}
      </div>

      <div class="panel scenario-card">
        <div class="sc-head">
          <span class="pill pill-muted">Scenario ${idx+1} of ${total}</span>
          <h2>${esc(sc.title)}</h2>
        </div>
        <div class="scenario-box" style="margin:14px 0 18px">${esc(sc.text)}</div>
        <p class="muted" style="margin-bottom:10px"><strong>What would you do?</strong></p>
        <div class="options">
          ${sc.options.map((o,i)=>{
            let cls = "option";
            if (answered !== undefined) {
              if (o.safe) cls += " correct";
              else if (i === answered) cls += " wrong";
              else cls += " dim";
            }
            return `<button class="${cls}" data-scopt="${i}" ${answered!==undefined?'disabled':''}>
              <span class="opt-letter">${String.fromCharCode(65+i)}</span>
              <span>${esc(o.text)}</span>
            </button>`;
          }).join("")}
        </div>
        ${answered !== undefined ? `
          <div class="feedback ${sc.options[answered].safe?'good':'bad'}">
            <strong>${sc.options[answered].safe ? 'Safe choice!' : 'Risky choice.'}</strong> ${esc(sc.options[answered].explain)}
          </div>
          <div class="panel" style="margin-top:14px;background:rgba(34,211,238,0.06);border-color:rgba(34,211,238,0.25)">
            <strong>✅ Recommended action:</strong> <span class="muted">${esc(sc.recommended)}</span>
          </div>
        ` : `<p class="muted small" style="margin-top:14px">Choose an option to see feedback.</p>`}
        <div class="quiz-actions" style="margin-top:18px">
          <button class="btn btn-ghost" id="scPrev" ${idx===0?'disabled':''}>← Previous</button>
          <button class="btn btn-primary" id="scNext" ${idx===total-1?'disabled':''}>Next Scenario →</button>
        </div>
      </div>
      <p class="small muted" style="margin-top:14px">Educational simulation only. Uses fictional identities and organizations.</p>
    `;

    $$("#page-scenarios [data-sidx]").forEach(b => b.onclick = () => { window._scenarioIdx = Number(b.dataset.sidx); renderScenarios(); });
    $$("#page-scenarios [data-scopt]").forEach(b => b.onclick = () => {
      state.scenarioAnswers[sc.id] = Number(b.dataset.scopt);
      save(); renderScenarios();
    });
    $("#scPrev").onclick = () => { window._scenarioIdx = Math.max(0, idx-1); renderScenarios(); };
    $("#scNext").onclick = () => { window._scenarioIdx = Math.min(total-1, idx+1); renderScenarios(); };
  }

  // ---------- Reference ----------
  function renderReference() {
    const C = D.checklists;
    const A = D.afterCompromise;
    $("#page-reference").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Quick Reference</p>
          <h1>Cyber Safety Quick Reference</h1>
          <p class="muted">Practical checklists and steps you can use right away.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-ghost" id="printRef">Print / Save as PDF</button>
          <button class="btn btn-primary" id="downloadChecklist">Download Checklist</button>
        </div>
      </div>

      <div class="ref-grid">
        ${refCard("📩 Suspicious Message Checklist", C.suspicious)}
        ${refCard("🔐 Account Security Checklist", C.account)}
        ${refCard("🔑 Password Safety Checklist", C.password)}
        ${refCard("💳 Online Transaction Safety", C.transaction)}
        ${refCard("📱 Social Media Privacy Checklist", C.social)}
      </div>

      <div class="section-head" style="margin-top:28px"><div><p class="eyebrow">If something goes wrong</p><h2>Response Steps</h2></div></div>
      <div class="ref-grid two">
        <div class="panel">
          <h3>🧾 After Suspected Account Compromise</h3>
          <ol class="step-list">${A.account.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
        </div>
        <div class="panel">
          <h3>💸 After Suspected Financial Cyber Fraud</h3>
          <ol class="step-list">${A.financial.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
        </div>
      </div>

      <div class="panel emergency-panel" style="margin-top:18px">
        <h3>🇮🇳 Official Reporting (India)</h3>
        <p class="muted" style="margin:8px 0 14px">${esc(D.reporting.note)}</p>
        <div class="emergency-actions">
          <a class="btn btn-danger" href="${esc(D.reporting.portal)}" target="_blank" rel="noopener">National Cyber Crime Reporting Portal</a>
          <div class="helpline"><span class="helpline-label">Cybercrime Helpline</span><span class="helpline-num">${esc(D.reporting.helpline)}</span></div>
        </div>
        <p class="small muted" style="margin-top:12px"><strong>Note:</strong> Shielda is an educational awareness platform and not a substitute for professional cybersecurity or legal assistance. For emergencies or active threats, contact official authorities and your service provider.</p>
      </div>
    `;
    $("#printRef").onclick = () => window.print();
    $("#downloadChecklist").onclick = () => downloadChecklist();
  }

  function refCard(title, items) {
    return `<div class="panel"><h3>${esc(title)}</h3><ul class="checklist good">${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
  }

  // ---------- Bookmarks ----------
  function renderBookmarks() {
    const items = D.modules.filter(m => state.bookmarks.includes(m.id));
    $("#page-bookmarks").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Bookmarks</p>
          <h1>Saved Topics</h1>
          <p class="muted">Your bookmarked lessons for quick access.</p>
        </div>
      </div>
      ${items.length ? `<div class="modules-grid">${items.map(m=>moduleCard(m)).join("")}</div>` : `
        <div class="panel empty-state">
          <div class="empty-icon">☆</div>
          <h3>No bookmarks yet</h3>
          <p class="muted">Save topics you want to revisit. Your bookmarks will appear here.</p>
          <button class="btn btn-primary" id="bmGoLearn">Browse Modules</button>
        </div>`}
    `;
    bindModuleCards($("#page-bookmarks"));
    const go = $("#bmGoLearn"); if (go) go.onclick = () => navigate("learn");
  }

  // ---------- Profile ----------
  function renderProfile() {
    const s = getProgressStats();
    const score = awarenessScore();
    const badge = badgeFor(s.avg || score);
    const history = [...state.quizHistory].reverse().slice(0,8);
    const bookmarks = D.modules.filter(m=>state.bookmarks.includes(m.id));
    const achievements = [
      { icon:"🌱", name:"First Steps", got: state.quizHistory.length >= 1, desc:"Take your first quiz" },
      { icon:"📚", name:"Learner", got: s.completed >= 1, desc:"Complete a module" },
      { icon:"🎯", name:"Sharp Eye", got: s.best >= 70, desc:"Score 70%+ on a quiz" },
      { icon:"🛡️", name:"Guardian", got: s.best >= 85, desc:"Score 85%+ on a quiz" },
      { icon:"🔥", name:"On a Streak", got: state.streak.count >= 3, desc:"3-day learning streak" },
      { icon:"🏆", name:"All-Rounder", got: s.completed >= D.modules.length, desc:"Complete all modules" }
    ];

    $("#page-profile").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Profile</p>
          <h1>Your Learning Journey</h1>
          <p class="muted">Track progress, scores, and achievements.</p>
        </div>
      </div>

      <div class="profile-grid">
        <div class="panel profile-card">
          <div class="avatar">${esc((state.user.name||"G").slice(0,1).toUpperCase())}</div>
          <h2>${esc(state.user.name || "Guest")}</h2>
          <p class="muted small">${state.user.guest ? "Guest mode · progress saved on this device" : "Signed in"}</p>
          <div class="badge-name" style="color:${badge.color};margin-top:10px">${esc(badge.name)}</div>
          <div class="profile-stats">
            <div><span class="ps-num">${score}</span><span class="ps-label">Awareness</span></div>
            <div><span class="ps-num">${s.completed}</span><span class="ps-label">Completed</span></div>
            <div><span class="ps-num">${s.best}%</span><span class="ps-label">Best Score</span></div>
          </div>
          <div class="field" style="margin-top:16px;text-align:left">
            <span>Display name</span>
            <div style="display:flex;gap:8px">
              <input id="profileName" class="input" value="${esc(state.user.name)}" maxlength="24" />
              <button class="btn btn-primary btn-sm" id="saveName">Save</button>
            </div>
          </div>
          <p class="small muted" style="margin-top:12px">Want to sync across devices? Connect Supabase Auth (optional) — guest mode works fully for this version.</p>
        </div>

        <div class="panel">
          <h3>🏅 Achievements</h3>
          <div class="ach-grid">
            ${achievements.map(a=>`<div class="ach ${a.got?'got':''}"><span class="ach-icon">${a.icon}</span><div><div class="ach-name">${esc(a.name)}</div><div class="small muted">${esc(a.desc)}</div></div></div>`).join("")}
          </div>
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <h3>🕘 Quiz History</h3>
          ${history.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Topic</th><th>Level</th><th>Score</th></tr></thead><tbody>
            ${history.map(h=>`<tr><td>${fmtDate(h.date)}</td><td>${esc(h.topic)}</td><td>${esc(h.level||'-')}</td><td><span class="pill ${h.percent>=60?'pill-green':'pill-warn'}">${h.percent}%</span></td></tr>`).join("")}
          </tbody></table></div>` : `<p class="muted">No quiz history yet.</p>`}
        </div>
        <div class="panel">
          <h3>★ Bookmarked Topics</h3>
          ${bookmarks.length ? `<ul class="simple-list">${bookmarks.map(m=>`<li><button class="link-btn" data-open-topic="${m.id}">${m.icon} ${esc(m.title)}</button></li>`).join("")}</ul>` : `<p class="muted">No bookmarks yet.</p>`}
        </div>
      </div>

      <div class="dash-grid">
        <div class="panel">
          <h3>📜 Topic Completion Certificate</h3>
          <p class="muted" style="margin-bottom:12px">Complete all modules and score 60%+ on the final assessment to unlock your certificate.</p>
          ${(s.completed >= D.modules.length && state.quizHistory.some(h=>h.topicId==='final' && h.percent>=60)) ? `<div class="cert" id="certArea"><div class="cert-inner"><div class="cert-brand">🛡️ Shielda</div><p class="eyebrow">Certificate of Completion</p><h2>Cyber Safety Awareness</h2><p class="muted">This certifies that</p><div class="cert-name">${esc(state.user.name||'Guest')}</div><p class="muted">has completed the Shielda Cyber Safety learning program and demonstrated cyber awareness.</p><div class="cert-meta">Date: ${new Date().toLocaleDateString()} · Awareness Score: ${score}/100 · Badge: ${esc(badge.name)}</div></div></div><button class="btn btn-primary" id="printCert" style="margin-top:12px">Download / Print Certificate</button>` : `<div class="cert-locked">🔒 Certificate locked <span class="muted small">(Completed: ${s.completed}/${D.modules.length}, Final quiz 60%+: ${state.quizHistory.some(h=>h.topicId==='final'&&h.percent>=60)?'Yes':'No'})</span></div>`}
        </div>
        <div class="panel">
          <h3>❓ Frequently Asked Questions</h3>
          <div class="faq-list">${D.faqs.map(f=>`<details class="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
        </div>
      </div>
    `;
    $("#saveName").onclick = () => {
      const v = $("#profileName").value.trim() || "Guest";
      state.user.name = v; state.user.guest = v.toLowerCase() === "guest";
      save(); renderProfile();
    };
    bindModuleCards($("#page-profile"));
    const pc = $("#printCert"); if (pc) pc.onclick = () => printCertificate();
  }
  // ---------- Admin (local demo) ----------
  function renderAdmin() {
    const authed = sessionStorage.getItem("shielda_admin") === "1";
    $("#page-admin").innerHTML = `
      <div class="page-header">
        <div>
          <p class="eyebrow">Admin</p>
          <h1>Content Management</h1>
          <p class="muted">Manage learning content. (Demo admin uses local session; connect Supabase Auth + roles for production.)</p>
        </div>
      </div>

      ${!authed ? `
        <div class="panel" style="max-width:520px">
          <h3>Admin Sign In</h3>
          <p class="muted small" style="margin:6px 0 14px">Demo credentials: <code>admin@shielda.local</code> / <code>shielda123</code></p>
          <label class="field"><span>Email</span><input id="adminEmail" class="input" placeholder="admin@shielda.local" /></label>
          <label class="field"><span>Password</span><input id="adminPass" type="password" class="input" placeholder="Password" /></label>
          <div id="adminErr" class="form-error" style="display:none"></div>
          <button class="btn btn-primary" id="adminLogin" style="margin-top:8px">Sign In</button>
        </div>
      ` : `
        <div class="admin-bar">
          <span class="pill pill-green">Signed in as admin</span>
          <button class="btn btn-ghost btn-sm" id="adminLogout">Sign out</button>
        </div>
        <div class="panel">
          <h3>Add / Edit Topic</h3>
          <p class="muted small" style="margin-bottom:10px">Changes are saved locally in this demo (localStorage). For production, connect to Supabase.</p>
          <div class="admin-form">
            <input id="aId" class="input" placeholder="id (e.g. phishing)" />
            <input id="aTitle" class="input" placeholder="Title" />
            <input id="aCategory" class="input" placeholder="Category" />
            <input id="aIcon" class="input" placeholder="Icon (emoji)" />
            <input id="aSummary" class="input" placeholder="Short summary" style="grid-column:1/-1" />
            <textarea id="aDef" class="input" placeholder="Definition" rows="2" style="grid-column:1/-1"></textarea>
          </div>
          <button class="btn btn-primary" id="adminSaveTopic" style="margin-top:10px">Save Topic</button>
          <div id="adminMsg" class="form-ok" style="display:none"></div>
        </div>

        <div class="panel">
          <h3>Existing Topics</h3>
          <div class="table-wrap"><table class="table"><thead><tr><th>Icon</th><th>Title</th><th>Category</th><th>Actions</th></tr></thead><tbody>
            ${D.modules.map(m=>`<tr>
              <td>${m.icon}</td><td>${esc(m.title)}</td><td>${esc(m.category)}</td>
              <td class="actions-cell">
                <button class="btn btn-ghost btn-xs" data-admin-edit="${m.id}">Edit</button>
                <button class="btn btn-danger btn-xs" data-admin-del="${m.id}">Delete</button>
              </td>
            </tr>`).join("")}
          </tbody></table></div>
        </div>

        <div class="panel">
          <h3>Add Quiz Question</h3>
          <div class="admin-form">
            <select id="qTopic" class="input">${D.modules.map(m=>`<option value="${m.id}">${esc(m.title)}</option>`).join("")}<option value="final">Final Assessment</option></select>
            <input id="qText" class="input" placeholder="Question" style="grid-column:1/-1" />
            <input id="qO0" class="input" placeholder="Option A" />
            <input id="qO1" class="input" placeholder="Option B" />
            <input id="qO2" class="input" placeholder="Option C" />
            <input id="qO3" class="input" placeholder="Option D" />
            <select id="qAns" class="input"><option value="0">Correct: A</option><option value="1">Correct: B</option><option value="2">Correct: C</option><option value="3">Correct: D</option></select>
            <input id="qWhy" class="input" placeholder="Explanation" style="grid-column:1/-1" />
          </div>
          <button class="btn btn-primary" id="adminSaveQ" style="margin-top:10px">Add Question</button>
          <div id="adminQMsg" class="form-ok" style="display:none"></div>
        </div>
      `}
    `;

    if (!authed) {
      $("#adminLogin").onclick = () => {
        const e = $("#adminEmail").value.trim();
        const p = $("#adminPass").value;
        if (e === "admin@shielda.local" && p === "shielda123") {
          sessionStorage.setItem("shielda_admin","1"); renderAdmin();
        } else {
          const err = $("#adminErr"); err.style.display="block"; err.textContent = "Invalid credentials.";
        }
      };
      return;
    }

    $("#adminLogout").onclick = () => { sessionStorage.removeItem("shielda_admin"); renderAdmin(); };

    $$("#page-admin [data-admin-edit]").forEach(b => b.onclick = () => {
      const m = D.modules.find(x=>x.id===b.dataset.adminEdit); if (!m) return;
      $("#aId").value = m.id; $("#aTitle").value = m.title; $("#aCategory").value = m.category;
      $("#aIcon").value = m.icon; $("#aSummary").value = m.summary; $("#aDef").value = m.definition;
      window.scrollTo({top:0,behavior:"smooth"});
    });
    $$("#page-admin [data-admin-del]").forEach(b => b.onclick = () => {
      const id = b.dataset.adminDel;
      if (!confirm("Delete this topic?")) return;
      const i = D.modules.findIndex(x=>x.id===id);
      if (i>=0) D.modules.splice(i,1);
      persistContent(); renderAdmin(); renderSidebarCounts();
    });

    $("#adminSaveTopic").onclick = () => {
      const id = $("#aId").value.trim(); const title = $("#aTitle").value.trim();
      if (!id || !title) return adminMsg("adminMsg","ID and Title are required.", true);
      const existing = D.modules.find(x=>x.id===id);
      const payload = {
        id, title, category: $("#aCategory").value.trim()||"General", icon: $("#aIcon").value.trim()||"📘",
        summary: $("#aSummary").value.trim()||"Custom topic.", definition: $("#aDef").value.trim()||"Definition pending.",
        explanation: existing?.explanation || "Content coming soon.", scenario: existing?.scenario || "Scenario coming soon.",
        warningSigns: existing?.warningSigns || ["Be cautious."], dos: existing?.dos || ["Verify before acting."],
        donts: existing?.donts || ["Don't rush."], prevention: existing?.prevention || ["Stay informed."],
        ifAffected: existing?.ifAffected || ["Report to official channels."], takeaways: existing?.takeaways || ["Stay safe."]
      };
      if (existing) Object.assign(existing, payload); else D.modules.push(payload);
      if (!D.quizzes[id]) D.quizzes[id] = [];
      persistContent(); renderAdmin(); renderSidebarCounts();
      adminMsg("adminMsg","Topic saved.");
    };

    $("#adminSaveQ").onclick = () => {
      const topic = $("#qTopic").value;
      const q = $("#qText").value.trim();
      const opts = [$("#qO0").value.trim(), $("#qO1").value.trim(), $("#qO2").value.trim(), $("#qO3").value.trim()];
      const ans = Number($("#qAns").value);
      const why = $("#qWhy").value.trim();
      if (!q || opts.some(o=>!o) || !why) return adminMsg("adminQMsg","Fill in all question fields.", true);
      const item = { q, options: opts, answer: ans, why };
      if (topic === "final") D.finalQuiz.push(item); else { (D.quizzes[topic] = D.quizzes[topic]||[]).push(item); }
      persistContent();
      ["qText","qO0","qO1","qO2","qO3","qWhy"].forEach(id=>$("#"+id).value="");
      adminMsg("adminQMsg","Question added.");
    };
  }

  function adminMsg(id, text, err) {
    const el = $("#"+id); if (!el) return;
    el.style.display="block"; el.textContent = text;
    el.className = err ? "form-error" : "form-ok";
    setTimeout(()=>{ if(el) el.style.display="none"; }, 2500);
  }

  function persistContent() {
    try { localStorage.setItem("shielda_content", JSON.stringify({modules:D.modules, quizzes:D.quizzes, finalQuiz:D.finalQuiz})); } catch {}
  }
  function loadPersistedContent() {
    try {
      const raw = localStorage.getItem("shielda_content");
      if (!raw) return;
      const c = JSON.parse(raw);
      if (Array.isArray(c.modules) && c.modules.length) { D.modules.splice(0, D.modules.length, ...c.modules); }
      if (c.quizzes) Object.assign(D.quizzes, c.quizzes);
      if (Array.isArray(c.finalQuiz) && c.finalQuiz.length) { D.finalQuiz.splice(0, D.finalQuiz.length, ...c.finalQuiz); }
    } catch {}
  }
  function bindQuizResultButtons() {
    const retry = $("#quizRetry");
    if (retry) retry.onclick = () => { startQuiz(quizState.topicId, quizState.level); render(); };
    const go = $("#quizGoLearn");
    if (go) go.onclick = () => navigate("learn");
  }

  // patch render to bind quiz result buttons after quiz render
  const _renderQuiz = renderQuiz;
  // (we'll just call bindQuizResultButtons from bindQuizBody/render flow by enhancing bindQuizBody)
  const _bindQuizBody = bindQuizBody;
  bindQuizBody = function() {
    _bindQuizBody();
    bindQuizResultButtons();
  };

  // ---------- Global search ----------
  function handleGlobalSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) return;
    // find module match
    const mod = D.modules.find(m => (m.title+" "+m.summary+" "+m.category+" "+m.definition).toLowerCase().includes(q));
    if (mod) { navigate("topic", {topicId: mod.id}); $("#globalSearch").value=""; return; }
    // glossary match
    const g = D.glossary.find(x => (x.term+" "+x.def).toLowerCase().includes(q));
    if (g) { navigate("reference"); $("#globalSearch").value=""; showToast(`Glossary: ${g.term} — ${g.def}`); return; }
    // fallback to learn with filter
    window._learnCat = "All";
    navigate("learn");
    setTimeout(()=>{ const ls=$("#learnSearch"); if(ls){ ls.value=query; ls.dispatchEvent(new Event("input")); } }, 50);
    $("#globalSearch").value="";
  }

  function showToast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id="toast"; t.className="toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._timer); t._timer = setTimeout(()=>t.classList.remove("show"), 3500);
  }

  function renderSidebarCounts() {
    const c = $("#navCountLearn"); if (c) c.textContent = D.modules.length;
  }

  function downloadChecklist() {
    const lines = [];
    lines.push("SHIELDA - Cyber Safety Checklist");
    lines.push("Stay Aware. Stay Secure. Stay Shielda.");
    lines.push("");
    const sections = [
      ["Suspicious Message Checklist", D.checklists.suspicious],
      ["Account Security Checklist", D.checklists.account],
      ["Password Safety Checklist", D.checklists.password],
      ["Online Transaction Safety", D.checklists.transaction],
      ["Social Media Privacy Checklist", D.checklists.social],
      ["After Suspected Account Compromise", D.afterCompromise.account],
      ["After Suspected Financial Cyber Fraud", D.afterCompromise.financial]
    ];
    sections.forEach(([title, items]) => {
      lines.push("## " + title);
      items.forEach(i => lines.push("[ ] " + i));
      lines.push("");
    });
    lines.push("Official Reporting (India):");
    lines.push("National Cyber Crime Reporting Portal: " + D.reporting.portal);
    lines.push("Cybercrime Helpline: " + D.reporting.helpline);
    lines.push(D.reporting.note);
    lines.push("");
    lines.push("Shielda is an educational awareness platform, not a substitute for professional cybersecurity or legal assistance.");
    const blob = new Blob([lines.join("\n")], {type: "text/plain;charset=utf-8"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "shielda-cyber-safety-checklist.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 500);
  }

  function printCertificate() {
    const cert = document.getElementById("certArea");
    if (!cert) return window.print();
    const w = window.open("", "_blank", "width=900,height=700");
    if (!w) { window.print(); return; }
    w.document.write(`<html><head><title>Shielda Certificate</title><style>
      body{font-family:Inter,Arial,sans-serif;background:#0a1022;color:#e8eefc;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px}
      .cert{max-width:800px;width:100%;padding:20px;border-radius:20px;background:linear-gradient(135deg,rgba(59,130,246,.2),rgba(167,139,250,.15));border:1px solid rgba(96,165,250,.4)}
      .cert-inner{padding:40px;border:1px solid rgba(255,255,255,.15);border-radius:14px;text-align:center;background:rgba(10,16,34,.6)}
      .cert-brand{font-size:22px;font-weight:800;margin-bottom:10px}
      .eyebrow{color:#22d3ee;text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:700}
      h2{font-size:36px;margin:10px 0 16px}
      .cert-name{font-size:32px;font-weight:800;margin:12px 0;color:#93c5fd}
      .cert-meta{margin-top:20px;color:#9aa7c7;font-size:14px}
      .muted{color:#9aa7c7}
    </style></head><body>${cert.outerHTML}<script>window.onload=()=>{window.print();}</script></body></html>`);
    w.document.close();
  }

  // ---------- Init ----------
  function init() {
    loadPersistedContent();
    applyTheme();
    renderSidebarCounts();

    // nav
    $$(".nav-item[data-page]").forEach(btn => {
      btn.onclick = () => {
        const page = btn.dataset.page;
        if (page === "quiz") navigate("quiz", {quizTopic: "final", level:"Beginner"});
        else navigate(page);
      };
    });

    $("#menuToggle").onclick = () => $("#sidebar").classList.toggle("open");
    $("#sidebarClose").onclick = () => $("#sidebar").classList.remove("open");
    $("#themeToggle").onclick = toggleTheme;

    $("#globalSearch").addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleGlobalSearch(e.target.value);
    });
    $("#globalSearchBtn").onclick = () => handleGlobalSearch($("#globalSearch").value);
    $("#topEmergency").onclick = () => navigate("reference");
    $("#topProfile").onclick = () => navigate("profile");
    $("#brandHome").onclick = () => navigate("home");
    $("#brandHome").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") navigate("home"); };

    // close sidebar on outside click (mobile)
    document.addEventListener("click", (e) => {
      const sb = $("#sidebar"); const mt = $("#menuToggle");
      if (window.innerWidth <= 980 && sb.classList.contains("open") && !sb.contains(e.target) && !mt.contains(e.target)) sb.classList.remove("open");
    });

    // delegate bookmark/quiz/topic clicks globally for safety
    document.body.addEventListener("click", (e) => {
      const open = e.target.closest("[data-open-topic]");
      if (open && !open.closest(".module-card")) { navigate("topic", {topicId: open.dataset.openTopic}); }
    });

    navigate("home");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
