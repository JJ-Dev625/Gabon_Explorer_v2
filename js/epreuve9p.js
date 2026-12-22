(function () {
  'use strict';

  const PROVINCES_9 = [
    { slug: 'estuaire', name: 'Estuaire', capital: 'Libreville', image: './assets/images/g1.jpg' },
    { slug: 'haut-ogooue', name: 'Haut-Ogooué', capital: 'Franceville', image: './assets/images/g2.jpg' },
    { slug: 'moyen-ogooue', name: 'Moyen-Ogooué', capital: 'Lambaréné', image: './assets/images/g3.jpg' },
    { slug: 'ngounie', name: 'Ngounié', capital: 'Mouila', image: './assets/images/g4.jpg' },
    { slug: 'nyanga', name: 'Nyanga', capital: 'Tchibanga', image: './assets/images/g5.jpg' },
    { slug: 'ogooue-ivindo', name: 'Ogooué-Ivindo', capital: 'Makokou', image: './assets/images/g6.jpg' },
    { slug: 'ogooue-lolo', name: 'Ogooué-Lolo', capital: 'Koulamoutou', image: './assets/images/g7.jpg' },
    { slug: 'ogooue-maritime', name: 'Ogooué-Maritime', capital: 'Port-Gentil', image: './assets/images/g8.jpg' },
    { slug: 'woleu-ntem', name: 'Woleu-Ntem', capital: 'Oyem', image: './assets/images/g9.jpg' }
  ];

  const POINTS = {
    decouverte: { firstTry: 25, retry: 15, penalty: 0, bonus9: 50, quiz: 20 },
    aventure:   { firstTry: 40, retry: 20, penalty: 5, bonus9: 100, quiz: 30 },
    expert:     { firstTry: 60, retry: 25, penalty: 10, bonus9: 150, quiz: 50 }
  };

  const SEEN_PREFIX = 'gabonExplorer.seenQuestions.v2';
  const MAX_HISTORY = 48;

  const state9p = {
    planted: new Set(),
    selectedSlug: null,
    attempts: {},
    difficulty: 'aventure',
    theme: 'provinces',
    score: 0,
    quizQuestions: [],
    quizIndex: 0,
    quizCorrectCount: 0
  };

  function $(id) {
    return document.getElementById(id);
  }

  function getAtlasDetails() {
    return (window.GabonAtlas && window.GabonAtlas.ATLAS_DETAILS) || {};
  }

  function normalizeTheme(themeId) {
    if (themeId === 'territoire' || themeId === 'fleuves-lacs') return 'territoire';
    if (themeId === 'culture' || themeId === 'masques-traditions') return 'culture';
    if (themeId === 'saveurs' || themeId === 'parcs-faune' || themeId === 'faune') return 'saveurs';
    return 'all';
  }

  function historyKey(themeId, difficulty) {
    return `${SEEN_PREFIX}:${normalizeTheme(themeId)}:${difficulty || 'aventure'}`;
  }

  function loadSeen(themeId, difficulty) {
    try {
      const raw = JSON.parse(localStorage.getItem(historyKey(themeId, difficulty)) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveSeen(themeId, difficulty, set) {
    try {
      const trimmed = Array.from(set).slice(-MAX_HISTORY);
      localStorage.setItem(historyKey(themeId, difficulty), JSON.stringify(trimmed));
    } catch (e) {}
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildQuestionPool(themeId, difficulty) {
    const atlas = getAtlasDetails();
    const normalized = normalizeTheme(themeId);
    const rank = { decouverte: 1, aventure: 2, expert: 3 };
    const currentRank = rank[difficulty] || 2;

    const templates = [
      {
        theme: 'territoire',
        minRank: 1,
        make: (p, ex) => {
          const ville = ex.villes?.[0] || p.capital;
          return ville ? { key: `${p.slug}:ville:${ville}`, prompt: `Dans quelle province se trouve ${ville} ?`, answer: p.name } : null;
        }
      },
      {
        theme: 'territoire',
        minRank: 2,
        make: (p, ex) => ex.cantons?.[0]
          ? { key: `${p.slug}:canton:${ex.cantons[0]}`, prompt: `Quel territoire comprend le canton ${ex.cantons[0]} ?`, answer: p.name }
          : null
      },
      {
        theme: 'territoire',
        minRank: 3,
        make: (p, ex) => ex.villages?.[0]
          ? { key: `${p.slug}:village:${ex.villages[0]}`, prompt: `À quelle province rattache-t-on le village de ${ex.villages[0]} ?`, answer: p.name }
          : null
      },
      {
        theme: 'culture',
        minRank: 2,
        make: (p, ex) => ex.ethnies?.length
          ? { key: `${p.slug}:ethnie:${ex.ethnies.join(',')}`, prompt: `Quelle province est associée aux groupes ${ex.ethnies.join(', ')} ?`, answer: p.name }
          : null
      },
      {
        theme: 'culture',
        minRank: 2,
        make: (p, ex) => ex.langues?.[0]
          ? { key: `${p.slug}:langue:${ex.langues[0]}`, prompt: `Quelle province met à l'honneur le parler ${ex.langues[0]} ?`, answer: p.name }
          : null
      },
      {
        theme: 'culture',
        minRank: 3,
        make: (p, ex) => ex.coutumes?.[0]
          ? { key: `${p.slug}:coutume:${ex.coutumes[0]}`, prompt: `Quel repère culturel correspond à « ${ex.coutumes[0]} » ?`, answer: p.name }
          : null
      },
      {
        theme: 'saveurs',
        minRank: 1,
        make: (p, ex) => ex.gastronomie?.[0]
          ? { key: `${p.slug}:gastronomie:${ex.gastronomie[0]}`, prompt: `Quelle province est réputée pour « ${ex.gastronomie[0]} » ?`, answer: p.name }
          : null
      },
      {
        theme: 'saveurs',
        minRank: 1,
        make: (p, ex) => ex.tourisme?.[0]
          ? { key: `${p.slug}:tourisme:${ex.tourisme[0]}`, prompt: `Où peut-on découvrir « ${ex.tourisme[0]} » ?`, answer: p.name }
          : null
      }
    ];

    const pool = [];
    PROVINCES_9.forEach((prov) => {
      const ex = atlas[prov.slug] || {};
      templates.forEach((tpl) => {
        if (normalized !== 'all' && tpl.theme !== normalized) return;
        if (currentRank < tpl.minRank) return;
        const item = tpl.make(prov, ex);
        if (!item) return;

        const distractors = shuffle(
          PROVINCES_9.filter((other) => other.slug !== prov.slug).map((other) => other.name)
        ).slice(0, 3);
        if (distractors.length < 3) return;

        const options = shuffle([item.answer, ...distractors]);
        pool.push({
          key: item.key,
          theme: tpl.theme,
          difficulty,
          question: item.prompt,
          options,
          correct: options.indexOf(item.answer)
        });
      });
    });

    return pool;
  }

  function drawQuizQuestions(themeId, difficulty, count = 5) {
    const pool = buildQuestionPool(themeId, difficulty);
    if (!pool.length) return [];

    let seen = loadSeen(themeId, difficulty);
    let fresh = shuffle(pool.filter((q) => !seen.has(q.key)));

    if (fresh.length < count) {
      seen = new Set();
      fresh = shuffle(pool);
    }

    const picked = fresh.slice(0, Math.min(count, fresh.length));
    picked.forEach((q) => seen.add(q.key));
    saveSeen(themeId, difficulty, seen);
    return picked;
  }

  function emitProgress(delta, slug = null) {
    document.dispatchEvent(new CustomEvent('epreuve9p:progress', {
      detail: {
        plantedCount: state9p.planted.size,
        total: PROVINCES_9.length,
        points: delta,
        totalPoints: state9p.score,
        discoveredSlug: slug,
        theme: state9p.theme,
        difficulty: state9p.difficulty
      }
    }));
  }

  function setInstruction(text) {
    const el = $('epreuve9pInstruction');
    if (el) el.textContent = text;
  }

  function updateDockSelectionUI() {
    const dock = $('bannersDock9p');
    if (!dock) return;
    dock.querySelectorAll('.dock-prov-card').forEach((btn) => {
      const isSelected = btn.dataset.slug === state9p.selectedSlug;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function renderDock() {
    const dock = $('bannersDock9p');
    if (!dock) return;
    dock.innerHTML = '';

    const remaining = shuffle(PROVINCES_9.filter((p) => !state9p.planted.has(p.slug)));

    remaining.forEach((prov) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-prov-card';
      btn.dataset.slug = prov.slug;
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<img src="${prov.image}" alt="${prov.name}"><span>${prov.name}</span>`;

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state9p.selectedSlug = state9p.selectedSlug === prov.slug ? null : prov.slug;
        updateDockSelectionUI();
        setInstruction(
          state9p.selectedSlug
            ? `Étendard ${prov.name} sélectionné : clique sur sa province.`
            : 'Choisis un étendard dans le conteneur.'
        );
      });

      dock.appendChild(btn);
    });

    updateDockSelectionUI();
  }

  function getPinPercent(slug) {
    const svgMap = $('gabonSvgMap');
    const zone = $(`zone-${slug}`);
    if (!svgMap || !zone || !svgMap.viewBox) return { x: 50, y: 50 };
    const vb = svgMap.viewBox.baseVal;
    const box = zone.getBBox();
    const cx = parseFloat(zone.dataset.cx) || (box.x + box.width / 2);
    const cy = parseFloat(zone.dataset.cy) || (box.y + box.height / 2);
    let xPct = ((cx - vb.x) / vb.width) * 100;
    let yPct = ((cy - vb.y) / vb.height) * 100;
    if (slug === 'woleu-ntem') yPct = Math.max(12, yPct + 3.5);
    return { x: xPct, y: yPct };
  }

  function plantBannerPin(prov) {
    const layer = $('plantedBannersLayer');
    if (!layer || layer.querySelector(`[data-pin="${prov.slug}"]`)) return;

    const pos = getPinPercent(prov.slug);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'planted-banner-pin';
    pin.dataset.pin = prov.slug;
    pin.style.left = `${pos.x}%`;
    pin.style.top = `${pos.y}%`;
    pin.title = `Province validée : ${prov.name}`;
    pin.innerHTML = `<img src="${prov.image}" alt="${prov.name}"><span>${prov.name}</span>`;
    layer.appendChild(pin);
  }

  function renderQuizStep() {
    const qEl = $('quiz9pQuestion');
    const optsEl = $('quiz9pOptions');
    const countEl = $('quiz9pCount');
    const scoreEl = $('quiz9pScore');
    const nextBtn = $('quiz9pNextBtn');
    const card = $('quiz9pCard');
    const result = $('quiz9pResult');

    if (!qEl || !optsEl) return;

    const questions = state9p.quizQuestions;
    if (state9p.quizIndex >= questions.length) {
      if (card) card.hidden = true;
      if (result) result.hidden = false;
      const finalEl = $('quiz9pFinalScore');
      if (finalEl) {
        finalEl.textContent = `Score final : ${state9p.quizCorrectCount} / ${questions.length} (${state9p.score} pts)`;
      }
      return;
    }

    if (card) card.hidden = false;
    if (result) result.hidden = true;

    const current = questions[state9p.quizIndex];
    const rules = POINTS[state9p.difficulty] || POINTS.aventure;

    if (countEl) countEl.textContent = `Question ${state9p.quizIndex + 1} / ${questions.length}`;
    if (scoreEl) scoreEl.textContent = `Score : ${state9p.quizCorrectCount} (${state9p.score} pts)`;
    qEl.textContent = current.question;
    if (nextBtn) nextBtn.hidden = true;

    optsEl.innerHTML = '';
    current.options.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-choice-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        optsEl.querySelectorAll('.quiz-choice-btn').forEach((b) => (b.disabled = true));
        let delta = 0;
        if (idx === current.correct) {
          btn.classList.add('is-correct');
          state9p.quizCorrectCount += 1;
          delta = rules.quiz;
          state9p.score += delta;
        } else {
          btn.classList.add('is-wrong');
          optsEl.children[current.correct]?.classList.add('is-correct');
          const loss = Math.min(state9p.score, Math.ceil(rules.penalty / 2));
          state9p.score -= loss;
          delta = -loss;
        }
        if (scoreEl) scoreEl.textContent = `Score : ${state9p.quizCorrectCount} (${state9p.score} pts)`;
        if (nextBtn) {
          nextBtn.hidden = false;
          nextBtn.textContent = state9p.quizIndex === questions.length - 1 ? 'Voir le bilan' : 'Question suivante →';
        }
        emitProgress(delta, null);
      });
      optsEl.appendChild(btn);
    });
  }

  function initQuiz() {
    state9p.quizIndex = 0;
    state9p.quizCorrectCount = 0;
    state9p.quizQuestions = drawQuizQuestions(state9p.theme, state9p.difficulty, 5);
    renderQuizStep();
  }

  function handleZoneClick(targetSlug) {
    if (state9p.planted.has(targetSlug)) return;

    const rules = POINTS[state9p.difficulty] || POINTS.aventure;

    if (!state9p.selectedSlug) {
      setInstruction("Sélectionne d'abord un étendard dans le conteneur.");
      return;
    }

    if (state9p.selectedSlug === targetSlug) {
      const prov = PROVINCES_9.find((p) => p.slug === targetSlug);
      const prevErr = state9p.attempts[targetSlug] || 0;
      let gained = prevErr === 0 ? rules.firstTry : rules.retry;

      state9p.planted.add(targetSlug);
      state9p.selectedSlug = null;

      if (state9p.planted.size === PROVINCES_9.length) {
        gained += rules.bonus9;
      }

      state9p.score += gained;
      const dockCard = document.querySelector(`#bannersDock9p [data-slug="${targetSlug}"]`);
      if (dockCard) dockCard.remove();

      const zone = $(`zone-${targetSlug}`);
      if (zone) zone.classList.add('is-planted');
      plantBannerPin(prov);

      updateDockSelectionUI();
      setInstruction(`${prov.name} validé (+${gained} pts) !`);
      emitProgress(gained, targetSlug);
    } else {
      const slug = state9p.selectedSlug;
      state9p.attempts[slug] = (state9p.attempts[slug] || 0) + 1;
      const loss = Math.min(state9p.score, rules.penalty);
      state9p.score -= loss;
      setInstruction(loss > 0 ? `Mauvaise province (-${loss} pts). Essaie encore.` : 'Mauvaise province, essaie encore.');
      emitProgress(-loss, null);
    }
  }

  function bindMapZones() {
    document.querySelectorAll('.province-drop-zone[data-slug]').forEach((zone) => {
      if (zone.dataset.bound9p) return;
      zone.dataset.bound9p = '1';
      zone.addEventListener('click', () => handleZoneClick(zone.dataset.slug));
    });
  }

  function bindQuizButtons() {
    const nextBtn = $('quiz9pNextBtn');
    if (nextBtn && !nextBtn.dataset.bound9p) {
      nextBtn.dataset.bound9p = '1';
      nextBtn.addEventListener('click', () => {
        state9p.quizIndex += 1;
        renderQuizStep();
      });
    }

    const restartBtn = $('quiz9pRestartBtn');
    if (restartBtn && !restartBtn.dataset.bound9p) {
      restartBtn.dataset.bound9p = '1';
      restartBtn.addEventListener('click', initQuiz);
    }

    const resetHistBtn = $('quiz9pResetHistoryBtn');
    if (resetHistBtn && !resetHistBtn.dataset.bound9p) {
      resetHistBtn.dataset.bound9p = '1';
      resetHistBtn.addEventListener('click', () => {
        try { localStorage.removeItem(historyKey(state9p.theme, state9p.difficulty)); } catch (e) {}
        initQuiz();
      });
    }
  }

  function clearSelection() {
    state9p.selectedSlug = null;
    updateDockSelectionUI();
    setInstruction('Choisis un étendard, puis touche sa province sur la carte.');
  }

  function reset(difficulty = state9p.difficulty, theme = state9p.theme) {
    state9p.planted.clear();
    state9p.selectedSlug = null;
    state9p.attempts = {};
    state9p.score = 0;
    state9p.difficulty = difficulty || 'aventure';
    state9p.theme = theme || 'provinces';

    const layer = $('plantedBannersLayer');
    if (layer) layer.innerHTML = '';

    document.querySelectorAll('.province-drop-zone.is-planted').forEach((z) => z.classList.remove('is-planted'));
    bindMapZones();
    bindQuizButtons();
    renderDock();
    initQuiz();
    setInstruction('Choisis un étendard, puis touche sa province sur la carte.');
    emitProgress(0, null);
  }

  window.Epreuve9Provinces = {
    reset,
    clearSelection,
    setDifficulty(lvl) {
      state9p.difficulty = lvl || 'aventure';
    },
    setTheme(themeId) {
      state9p.theme = themeId || 'provinces';
    },
    hasSelectedBanner() {
      return Boolean(state9p.selectedSlug);
    },
    getState() {
      return {
        planted: state9p.planted.size,
        total: PROVINCES_9.length,
        score: state9p.score,
        theme: state9p.theme,
        difficulty: state9p.difficulty
      };
    }
  };
})();