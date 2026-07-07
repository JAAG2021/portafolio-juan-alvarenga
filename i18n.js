const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG = "es";

export function getStoredLang(storage) {
  const value = storage.getItem(STORAGE_KEY);
  return value === "en" || value === "es" ? value : DEFAULT_LANG;
}

export function setStoredLang(storage, lang) {
  storage.setItem(STORAGE_KEY, lang);
}

export function toggleLang(currentLang) {
  return currentLang === "es" ? "en" : "es";
}
