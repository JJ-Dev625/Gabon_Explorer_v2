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

const ATLAS_DETAILS = {
  "estuaire": {
    villes: ["Libreville", "Owendo", "Akanda", "Ntoum"],
    cantons: ["Estuaire du Komo", "Mondah"],
    villages: ["Cap Estérias", "Cocobeach", "Pointe-Denis"],
    ethnies: ["Fang", "Myéné", "Benga"],
    langues: ["Fang", "Myéné", "Benga"],
    coutumes: ["Masque Ngil", "Rites côtiers"],
    gastronomie: ["Poulet Nyembwe", "Gnougou au poisson fumé"],
    tourisme: ["Parc de Pongara", "Arboretum de Sibang"]
  },
  "haut-ogooue": {
    villes: ["Franceville", "Moanda", "Okondja"],
    cantons: ["Plateaux Batéké", "Haut-Ogooué"],
    villages: ["Poubara", "Léconi", "Bongoville"],
    ethnies: ["Téké", "Obamba", "Ndumu"],
    langues: ["Obamba", "Téké", "Ndumu"],
    coutumes: ["Reliquaire Kota", "Danses des plateaux"],
    gastronomie: ["Bâtons de manioc", "Bouillon de pintade"],
    tourisme: ["Chutes de Poubara", "Site naturel d'Oklo"]
  },
  "moyen-ogooue": {
    villes: ["Lambaréné", "Ndjolé"],
    cantons: ["Cantons lacustres", "Ogooué central"],
    villages: ["Samkita", "Diobomagola"],
    ethnies: ["Myéné", "Fang", "Galoa"],
    langues: ["Galoa", "Fang"],
    coutumes: ["Masque Okuyi", "Traditions fluviales"],
    gastronomie: ["Capitaine braisé", "Mbourakho"],
    tourisme: ["Hôpital Schweitzer", "Safari des Lacs"]
  },
  "ngounie": {
    villes: ["Mouila", "Fougamou", "Ndéndé", "Lébambe"],
    cantons: ["Vallée de la Ngounié", "Mougalaba"],
    villages: ["Guiétsou", "Mbigou"],
    ethnies: ["Punu", "Nzebi", "Vili"],
    langues: ["Yipunu", "Nzebi"],
    coutumes: ["Masque Mukuyi", "Arts sur échasses"],
    gastronomie: ["Saka-saka arachide", "Bouillon clair"],
    tourisme: ["Lac Bleu de Mouila", "Grottes de Lebamba"]
  },
  "nyanga": {
    villes: ["Tchibanga", "Mayumba", "Moabi"],
    cantons: ["Lagune Banio", "Nyanga maritime"],
    villages: ["Moungagara", "Mbanié"],
    ethnies: ["Punu", "Vungu", "Lumbu"],
    langues: ["Lumbu", "Vungu", "Yipunu"],
    coutumes: ["Masque Vungu", "Confréries du Sud"],
    gastronomie: ["Poisson salé", "Banane plantain"],
    tourisme: ["Lagune Banio", "Parc Moukalaba-Doudou"]
  },
  "ogooue-ivindo": {
    villes: ["Makokou", "Booué", "Mékambo"],
    cantons: ["Bassin de l'Ivindo", "Zadié"],
    villages: ["Batouala", "Kongou"],
    ethnies: ["Kota", "Fang", "Koya"],
    langues: ["Kota", "Fang", "Bakwele"],
    coutumes: ["Masque Mahongwé", "Rites de canopée"],
    gastronomie: ["Ndomba de gibier", "Bobolo"],
    tourisme: ["Chutes de Kongou", "Chutes de Mingouli"]
  },
  "ogooue-lolo": {
    villes: ["Koulamoutou", "Lastoursville", "Iboundji"],
    cantons: ["Vallée de la Lolo", "Offoué"],
    villages: ["Matsatsa", "Pana"],
    ethnies: ["Nzebi", "Mbédé", "Tsogo"],
    langues: ["Nzebi", "Tsogo"],
    coutumes: ["Masque Mitsogo", "Traditions du Bwiti"],
    gastronomie: ["Tapioca artisanal", "Bouillon d'agouti"],
    tourisme: ["Grottes de Lastoursville", "Mont Iboundji"]
  },
  "ogooue-maritime": {
    villes: ["Port-Gentil", "Omboué", "Gamba"],
    cantons: ["Delta de l'Ogooué", "Fernan Vaz"],
    villages: ["Igoguino", "Setté Cama"],
    ethnies: ["Nkomi", "Orungu", "Myéné"],
    langues: ["Nkomi", "Orungu"],
    coutumes: ["Masque Mweyi", "Génies du littoral"],
    gastronomie: ["Gambas géantes", "Capitaine tomates"],
    tourisme: ["Parc National de Loango", "Mission Sainte-Anne"]
  },
  "woleu-ntem": {
    villes: ["Oyem", "Bitam", "Minvoul", "Mitzic"],
    cantons: ["Woleu", "Ntem"],
    villages: ["Eboro", "Tchimbélé"],
    ethnies: ["Fang du Nord"],
    langues: ["Fang (Ntumu)", "Fang (Okak)"],
    coutumes: ["Masque So", "Conseils de village"],
    gastronomie: ["Koualé aux arachides", "Miyan de courge"],
    tourisme: ["Inselbergs de Minkébé", "Chutes de Tchimbélé"]
  }
};

const THEMES_CATALOG = [
  { id: "provinces", label: "9 Provinces & Étendards", badge: "Carte" },
  { id: "territoire", label: "Villes, Cantons & Villages", badge: "Atlas" },
  { id: "culture", label: "Ethnies, Langues & Coutumes", badge: "Culture" },
  { id: "saveurs", label: "Gastronomie & Tourisme", badge: "Terroir" }
];

const HOME_TIPS = [
  "Estuaire · Libreville — Littoral et porte d'entrée.",
  "Moyen-Ogooué · Lambaréné — Cœur du fleuve.",
  "Ogooué-Ivindo · Makokou — Forêt dense et parcs.",
  "Haut-Ogooué · Franceville — Plateaux du Sud-Est."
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
  const total = Object.keys(PROVINCES_INFO).length;
  const pct = Math.round((state.visited.size / total) * 100);
  const scoreEl = document.getElementById("score");
  const decEl = document.getElementById("decouverte");
  const lbEl = document.getElementById("leaderboard-score");
  const journalEl = document.getElementById("journal-summary");

  if (scoreEl) scoreEl.textContent = String(state.score);
  if (decEl) decEl.textContent = String(pct);
  if (lbEl) lbEl.textContent = String(state.score);
  if (journalEl) {
    journalEl.textContent = `${state.visited.size} province(s) inspectée(s) sur ${total}.`;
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

  if (name === "selection") {
    renderThemes();
  }
}

function renderThemes() {
  const container = document.getElementById("themes-List");
  if (!container) return;

  container.innerHTML = THEMES_CATALOG.map((t) => {
    const active = t.id === state.theme;
    return `
      <button type="button" class="theme-btn ${active ? "is-active" : ""}" data-theme="${t.id}" aria-pressed="${active}">
        <span class="theme-btn__label">${t.label}</span>
        <span class="theme-btn__tag">${t.badge}</span>
      </button>
    `;
  }).join("");

  bindThemeButtons();
}

function syncQuizWithSettings(resetRound = false) {
  if (!window.Epreuve9Provinces) return;
  window.Epreuve9Provinces.setDifficulty?.(state.difficulty);
  window.Epreuve9Provinces.setTheme?.(state.theme);
  if (resetRound && state.screen === "quiz-provinces") {
    window.Epreuve9Provinces.reset?.(state.difficulty, state.theme);
  }
}

function bindThemeButtons() {
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    if (btn.dataset.boundTheme) return;
    btn.dataset.boundTheme = "1";
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theme-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.theme = btn.dataset.theme || "provinces";
      syncQuizWithSettings(true);
    });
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

  bindThemeButtons();

  document.querySelectorAll(".diff-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".diff-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.difficulty = btn.dataset.diff || "aventure";
      syncQuizWithSettings(true);
    });
  });

  document.getElementById("btn-start-quiz")?.addEventListener("click", () => {
    showScreen("quiz-provinces");
    syncQuizWithSettings(true);
  });
}

function bindHomeCompass() {
  const tipText = document.getElementById("home-tip-text");
  const tipBtn = document.getElementById("home-tip-btn");
  const beacons = Array.from(document.querySelectorAll(".compass-stage .beacon"));

  function selectBeacon(index) {
    if (!beacons.length) return;
    const safeIndex = ((index % beacons.length) + beacons.length) % beacons.length;
    beacons.forEach((b, i) => b.classList.toggle("is-active", i === safeIndex));
    state.tipIndex = safeIndex;

    const activeTip = beacons[safeIndex].dataset.tip || HOME_TIPS[safeIndex % HOME_TIPS.length];
    if (tipText && activeTip) {
      tipText.textContent = activeTip;
    }
  }

  tipBtn?.addEventListener("click", () => selectBeacon(state.tipIndex + 1));

  beacons.forEach((beacon, index) => {
    beacon.addEventListener("click", () => selectBeacon(index));
    beacon.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectBeacon(index);
      }
    });
  });

  const initialIndex = Math.max(0, beacons.findIndex((b) => b.classList.contains("is-active")));
  if (beacons.length) {
    selectBeacon(initialIndex);
  }
}

function formatAtlasSummary(slug) {
  const d = ATLAS_DETAILS[slug];
  if (!d) return PROVINCES_INFO[slug] || "";
  return `${PROVINCES_INFO[slug]} Villes : ${d.villes.slice(0, 2).join(", ")} · Langues : ${d.langues.join(", ")} · Plat : ${d.gastronomie[0]}.`;
}

function bindProvinceQuiz() {
  const feedback = document.getElementById("province-feedback");
  const zones = document.querySelectorAll(".gabon-svg-provinces .province-drop-zone");

  zones.forEach((zone) => {
    zone.addEventListener("click", () => {
      const slug = zone.dataset.slug;
      if (!slug || !PROVINCES_INFO[slug]) return;

      // Si le dock d'étendards est actif, on laisse Epreuve9Provinces gérer l'association
      if (window.Epreuve9Provinces?.hasSelectedBanner?.()) return;

      zones.forEach((z) => z.classList.remove("is-active"));
      zone.classList.add("is-active");

      if (!state.visited.has(slug)) {
        state.visited.add(slug);
        state.score += 10;
      }

      if (feedback) {
        feedback.textContent = formatAtlasSummary(slug);
      }
      updateStats();
    });
  });

  document.addEventListener("epreuve9p:progress", (event) => {
    const detail = event.detail || {};
    if (typeof detail.totalPoints === "number") {
      state.score = detail.totalPoints;
    }
    if (detail.discoveredSlug) {
      state.visited.add(detail.discoveredSlug);
    }
    updateStats();
  });

  document.getElementById("btn-reset-quiz")?.addEventListener("click", () => {
    state.visited.clear();
    state.score = 0;
    zones.forEach((z) => z.classList.remove("is-active"));
    if (feedback) {
      feedback.textContent = "Choisis un étendard ou clique sur une province pour inspecter son atlas.";
    }
    window.Epreuve9Provinces?.reset?.(state.difficulty, state.theme);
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

window.GabonAtlas = { PROVINCES_INFO, ATLAS_DETAILS, THEMES_CATALOG };

renderThemes();
updateStats();
bindNavigation();
bindHomeCompass();
bindProvinceQuiz();
registerServiceWorker();