"use client";

import { useContext } from "react";
import { LanguageContext } from "./LanguageProvider";

/**
 * Access the active language plus helpers.
 * Returns { lang, setLang, toggle, t } where `t(pair)` resolves a
 * { fi, en } pair to the current language.
 */
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang must be used within a <LanguageProvider>");
  }
  return ctx;
}
