const PROVINCES_INFO = {
  "estuaire": "Estuaire · Libreville — Littoral et porte d'entrée.",
  "woleu-ntem": "Woleu-Ntem · Oyem — Carrefour du Nord.",
  "ogooue-ivindo": "Ogooué-Ivindo · Makokou — Forêt dense et parcs.",
  "haut-ogooue": "Haut-Ogooué · Franceville — Plateaux du Sud-Est.",
  "ogooue-lolo": "Ogooué-Lolo · Koulamoutou — Cœur forestier.",
  "ngounie": "Ngounié · Mouila — Relief, lacs et masques.",
  "nyanga": "Nyanga · Tchibanga — Savanes et côte sud.",
  "ogooue-maritime": "Ogooué-Maritime · Port-Gentil — Delta et océan.",
  "moyen-ogooue": "Moyen-Ogooué · Lambaréné — Cœur du fleuve."
};

const HOME_TIPS = [
  "Libreville · Littoral et porte d'entrée.",
  "Lambaréné · Cœur de l'Ogooué.",
  "Makokou · Sanctuaire forestier de l'Ivindo.",
  "Franceville · Plateaux du Haut-Ogooué."
];

const state = {
  screen: "home",
  mode: "solo",
  theme: "provinces",
  difficulty: "aventure",
  score: 0,
  visited: new Set(),
  tipIndex: 0
};

function updateStats() {
  const pct = Math.round((state.visited.size / Object.keys(PROVINCES_INFO).length) * 100);
  const scoreEl = document.getElementById("score");
  const decEl = document.getElementById("decouverte");
  const lbEl = document.getElementById("leaderboard-score");
  const journalEl = document.getElementById("journal-summary");

  if (scoreEl) scoreEl.textContent = String(state.score);
  if (decEl) decEl.textContent = String(pct);
  if (lbEl) lbEl.textContent = String(state.score);
  if (journalEl) {
    journalEl.textContent = `${state.visited.size} province(s) inspectée(s) sur 9.`;
  }
}

function showScreen(name) {
  state.screen = name;
  document.querySelectorAll(".screen").forEach((el) => {
    el.hidden = el.dataset.screen !== name;
  });

  document.querySelectorAll(".nav-item[data-go]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.go === name);
  });
}

function bindNavigation() {
  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(btn.dataset.go));
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      const label = document.getElementById("mode-label");
      if (label) {
        label.textContent = state.mode === "multi" ? "Mode Multijoueurs (2P–6P)" : "Mode Solo";
      }
      showScreen("selection");
    });
  });

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theme-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.theme = btn.dataset.theme;
    });
  });

  document.querySelectorAll(".diff-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".diff-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.difficulty = btn.dataset.diff;
    });
  });

  document.getElementById("btn-start-quiz")?.addEventListener("click", () => {
    showScreen("quiz-provinces");
  });
}

function bindHomeCompass() {
  const tipText = document.getElementById("home-tip-text");
  const tipBtn = document.getElementById("home-tip-btn");

  tipBtn?.addEventListener("click", () => {
    state.tipIndex = (state.tipIndex + 1) % HOME_TIPS.length;
    if (tipText) tipText.textContent = HOME_TIPS[state.tipIndex];
  });

  document.querySelectorAll(".compass-stage .beacon").forEach((beacon) => {
    beacon.addEventListener("click", () => {
      if (tipText && beacon.dataset.tip) {
        tipText.textContent = beacon.dataset.tip;
      }
    });
  });
}

function bindProvinceQuiz() {
  const feedback = document.getElementById("province-feedback");
  const zones = document.querySelectorAll(".province-drop-zone");

  zones.forEach((zone) => {
    zone.addEventListener("click", () => {
      const slug = zone.dataset.slug;
      zones.forEach((z) => z.classList.remove("is-active"));
      zone.classList.add("is-active");

      if (!state.visited.has(slug)) {
        state.visited.add(slug);
        state.score += 10;
      }

      if (feedback) {
        feedback.textContent = PROVINCES_INFO[slug] || "Province sélectionnée.";
      }
      updateStats();
    });
  });

  document.getElementById("btn-reset-quiz")?.addEventListener("click", () => {
    state.visited.clear();
    state.score = 0;
    zones.forEach((z) => z.classList.remove("is-active"));
    if (feedback) {
      feedback.textContent = "Clique sur une province pour inspecter son repère.";
    }
    updateStats();
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

updateStats();
bindNavigation();
bindHomeCompass();
bindProvinceQuiz();
registerServiceWorker();
