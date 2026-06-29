'use client';

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Volume2, VolumeX, UtensilsCrossed, CalendarCheck, ShoppingBag } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { RESTAURANT, IMG } from "@/lib/site-data";

const REEL = [
  { src: IMG.mandi1 },
  { src: IMG.interior4 },
  { src: IMG.coffee2 },
  { src: IMG.shisha1 },
  { src: IMG.grill1 },
];

export function Hero() {
  const { t } = useI18n();
  const [idx, setIdx] = useState(0);
  const [muted, setMuted] = useState(true);

  const next = useCallback(() => setIdx((i) => (i + 1) % REEL.length), []);
  const jump = (i: number) => setIdx(i);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Cinematic reel background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={REEL[idx].src}
              alt={t.hero.reelCaptions[idx]}
              className="w-full h-full object-cover ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-socotra-charcoal/70 via-socotra-charcoal/55 to-socotra-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-socotra-charcoal/85 via-socotra-charcoal/30 to-transparent" />
        <div className="absolute inset-0 bg-arabian-pattern opacity-40" />
        <div className="absolute inset-0 grain-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[100svh] flex flex-col">
        {/* Top spacer for navbar */}
        <div className="h-24 md:h-28" />

        {/* Center content */}
        <div className="flex-1 flex items-center">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              {/* Arabic eyebrow */}
              <div className="flex items-center gap-4 mb-6">
                <span className="h-px w-12 bg-gradient-to-r from-socotra-gold to-transparent" />
                <span className="font-arabic text-2xl md:text-3xl text-socotra-gold">
                  {RESTAURANT.nameArabic}
                </span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-socotra-cream-muted">
                  {t.hero.cafeLabel}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-tight">
                <span className="text-cream-gradient">{t.hero.headline1}</span>
                <br />
                <span className="text-gold-gradient">{t.hero.headline2}</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-7 max-w-xl text-base md:text-lg text-socotra-cream-muted/90 leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#menu"
                  className="pulse-gold inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft px-7 py-3.5 text-sm font-semibold text-socotra-charcoal hover:from-socotra-gold hover:to-socotra-gold-bright transition-all"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  {t.hero.viewMenu}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-socotra-gold/40 bg-socotra-charcoal/40 backdrop-blur px-7 py-3.5 text-sm font-semibold text-socotra-cream hover:border-socotra-gold hover:bg-socotra-elevated/60 transition-all"
                >
                  <CalendarCheck className="w-4 h-4 text-socotra-gold" />
                  {t.hero.bookTable}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-socotra-cream/15 px-7 py-3.5 text-sm font-semibold text-socotra-cream hover:border-socotra-cream/40 hover:bg-socotra-cream/5 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {t.hero.orderNow}
                </a>
              </div>

              {/* Reel caption ticker */}
              <div className="mt-10 flex items-center gap-3 text-xs text-socotra-cream-muted/70">
                <span className="font-arabic text-base text-socotra-gold-soft">۞</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.5 }}
                    className="uppercase tracking-[0.28em]"
                  >
                    {t.hero.reelCaptions[idx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom control bar */}
        <div className="relative pb-8 md:pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-6">
              {/* Reel indicators */}
              <div className="flex items-center gap-2">
                {REEL.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => jump(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className="group relative h-1.5 rounded-full overflow-hidden transition-all duration-500"
                    style={{ width: i === idx ? 44 : 22 }}
                  >
                    <span className="absolute inset-0 bg-socotra-cream/20" />
                    {i === idx && (
                      <motion.span
                        key={`bar-${idx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        className="absolute inset-y-0 start-0 bg-socotra-gold"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Right-side controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setMuted(!muted)}
                  className="flex items-center gap-2 text-xs text-socotra-cream-muted hover:text-socotra-gold transition-colors"
                  aria-label={muted ? t.hero.tapUnmute : t.hero.soundOn}
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span className="hidden sm:inline uppercase tracking-[0.2em]">
                    {muted ? t.hero.tapUnmute : t.hero.soundOn}
                  </span>
                </button>
              </div>
            </div>

            {/* Scroll cue */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="mt-6 flex items-center gap-2 text-socotra-cream-muted/60"
            >
              <ChevronDown className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em]">{t.hero.scroll}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
