// =====================================================================
// SOCOTRA · i18n store — Zustand + localStorage persistence
// =====================================================================
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useEffect } from "react";
import {
  type Lang,
  type Translation,
  DEFAULT_LANG,
  getTranslation,
  isRTL,
} from "./translations";

type I18nState = {
  lang: Lang;
  t: Translation;
  rtl: boolean;
  setLang: (lang: Lang) => void;
};

export const useI18n = create<I18nState>()(
  persist(
    (set) => ({
      lang: DEFAULT_LANG,
      t: getTranslation(DEFAULT_LANG),
      rtl: isRTL(DEFAULT_LANG),
      setLang: (lang) =>
        set({
          lang,
          t: getTranslation(lang),
          rtl: isRTL(lang),
        }),
    }),
    {
      name: "socotra-lang",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lang: state.lang }),
      // Re-derive t and rtl on rehydration
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.t = getTranslation(state.lang);
          state.rtl = isRTL(state.lang);
        }
      },
    }
  )
);

/**
 * Apply <html lang="..." dir="..."> + font class side-effect
 * Call this from a top-level client component (LayoutClient).
 */
export function useDocumentLang() {
  const lang = useI18n((s) => s.lang);
  const rtl = useI18n((s) => s.rtl);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = rtl ? "rtl" : "ltr";
    // Toggle language-specific class for font swap
    html.classList.remove("lang-ar", "lang-en", "lang-cn");
    html.classList.add(`lang-${lang}`);
  }, [lang, rtl]);
}
