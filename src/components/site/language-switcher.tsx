'use client';

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useI18n, LANGS, type Lang } from "@/lib/i18n";

type Variant = "header" | "compact";

export function LanguageSwitcher({ variant = "header" }: { variant?: Variant }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGS.find((l) => l.id === lang) ?? LANGS[1];

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const select = (l: Lang) => {
    setLang(l);
    setOpen(false);
  };

  if (variant === "compact") {
    // Mobile-compact: just a row of language code pills
    return (
      <div className="flex items-center gap-1.5" ref={ref}>
        <span className="sr-only">{t.lang.switch}</span>
        {LANGS.map((l) => (
          <button
            key={l.id}
            onClick={() => select(l.id)}
            aria-label={l.label}
            aria-pressed={lang === l.id}
            className={`min-w-9 h-9 rounded-full px-2.5 text-xs font-semibold uppercase tracking-wider transition-all border ${
              lang === l.id
                ? "bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft text-socotra-charcoal border-socotra-gold"
                : "bg-socotra-card/60 text-socotra-cream-muted border-socotra-gold/15 hover:border-socotra-gold/40 hover:text-socotra-cream"
            }`}
          >
            {l.id === "ar" ? "ع" : l.id === "cn" ? "中" : "EN"}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-label={t.lang.switch}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-socotra-gold/30 bg-socotra-card/60 backdrop-blur px-3.5 py-2 text-xs font-semibold text-socotra-cream hover:border-socotra-gold/60 hover:bg-socotra-elevated/60 transition-all"
      >
        <Globe className="w-3.5 h-3.5 text-socotra-gold" />
        <span className="uppercase tracking-wider">{current.native}</span>
        <ChevronDown
          className={`w-3 h-3 text-socotra-cream-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute end-0 mt-2 w-44 rounded-2xl bg-socotra-elevated/95 backdrop-blur-xl border border-socotra-gold/25 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.8)] overflow-hidden z-50"
          >
            <div className="px-3 py-2 text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft/70 border-b border-socotra-gold/10">
              {t.lang.switch}
            </div>
            <div className="py-1">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => select(l.id)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors ${
                    lang === l.id
                      ? "bg-socotra-gold/10 text-socotra-gold"
                      : "text-socotra-cream-muted hover:text-socotra-cream hover:bg-socotra-elevated"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-base">{l.flag}</span>
                    <span className="font-medium">{l.native}</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-60">{l.label}</span>
                  </span>
                  {lang === l.id && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
