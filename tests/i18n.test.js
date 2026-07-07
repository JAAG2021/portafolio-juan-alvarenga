import { test } from "node:test";
import assert from "node:assert/strict";
import { getStoredLang, setStoredLang, toggleLang } from "../i18n.js";

function createFakeStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, value);
    }
  };
}

test("getStoredLang defaults to 'es' when nothing is stored", () => {
  const storage = createFakeStorage();
  assert.equal(getStoredLang(storage), "es");
});

test("setStoredLang persists the value that getStoredLang then returns", () => {
  const storage = createFakeStorage();
  setStoredLang(storage, "en");
  assert.equal(getStoredLang(storage), "en");
});

test("getStoredLang ignores invalid stored values and falls back to 'es'", () => {
  const storage = createFakeStorage();
  storage.setItem("portfolio-lang", "fr");
  assert.equal(getStoredLang(storage), "es");
});

test("toggleLang flips between 'es' and 'en'", () => {
  assert.equal(toggleLang("es"), "en");
  assert.equal(toggleLang("en"), "es");
});

test("getStoredLang falls back to 'es' when storage throws", () => {
  const throwingStorage = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); }
  };
  assert.equal(getStoredLang(throwingStorage), "es");
});

test("setStoredLang does not throw when storage is unavailable", () => {
  const throwingStorage = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); }
  };
  assert.doesNotThrow(() => setStoredLang(throwingStorage, "en"));
});
