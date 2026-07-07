const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG = "es";

export function getStoredLang(storage) {
  try {
    const value = storage.getItem(STORAGE_KEY);
    return value === "en" || value === "es" ? value : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function setStoredLang(storage, lang) {
  try {
    storage.setItem(STORAGE_KEY, lang);
  } catch {
    // storage unavailable (private mode / blocked) — ignore
  }
}

export function toggleLang(currentLang) {
  return currentLang === "es" ? "en" : "es";
}
