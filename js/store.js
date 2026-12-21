const STORAGE_KEY = "gabon_explorer_state_v1";

const DEFAULT_STATE = {
  screen: "home",
  mode: "solo",
  theme: "geographie",
  difficulty: "aventure",
  score: 0,
  totalSheets: 18,
  // Statuts possibles : "vu" | "maitrise" | "a_revoir"
  carnet: {}
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore si le stockage est plein ou bloqué
  }
}

export function setSheetStatus(state, sheetId, status) {
  state.carnet[sheetId] = status;
  saveState(state);
}

export function getDiscoveryPercent(state) {
  const seen = Object.values(state.carnet).filter(Boolean).length;
  if (!state.totalSheets) return 0;
  return Math.min(100, Math.round((seen / state.totalSheets) * 100));
}


