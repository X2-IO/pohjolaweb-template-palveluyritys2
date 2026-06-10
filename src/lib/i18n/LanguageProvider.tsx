"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";
import type { Lang, Localized } from "@/lib/types";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  /** Resolve a localized pair to the active language. */
  t: (pair: Localized) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "site-lang";
const DEFAULT_LANG: Lang = "fi";
// Same-tab change notification (the native "storage" event only fires cross-tab).
const CHANGE_EVENT = "site-lang-change";

function readLang(): Lang {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "en" || saved === "fi" ? saved : DEFAULT_LANG;
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/**
 * Reads the language from localStorage via useSyncExternalStore so there is no
 * hydration mismatch (server + first client render use DEFAULT_LANG) and no
 * setState-in-effect. Updates are broadcast with a custom event so every
 * consumer in the tab stays in sync.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => DEFAULT_LANG);

  const setLang = useCallback((next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const toggle = useCallback(
    () => setLang(readLang() === "fi" ? "en" : "fi"),
    [setLang],
  );

  const t = useCallback((pair: Localized) => pair[lang], [lang]);

  // Keep <html lang> in sync with the active language (updating the DOM, an
  // external system, is a valid effect).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
