'use client';

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { TESTIMONIALS } from "@/lib/site-data";

export function CustomerStories() {
  const { t, lang } = useI18n();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const count = TESTIMONIALS.length;

  const go = useCallback((next: number, d: number) => {
    setIdx((next + count) % count);
    setDir(d);
  }, [count]);

  const next = useCallback(() => go(idx + 1, 1), [idx, go]);
  const prev = useCallback(() => go(idx - 1, -1), [idx, go]);

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next]);

  const active = TESTIMONIALS[idx];

  return (
    <section id="stories" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-charcoal" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-25" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full bg-socotra-gold/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-socotra-red/8 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.stories.eyebrow}
          eyebrowArabic={t.stories.eyebrowAr}
          title={t.stories.title1}
          titleAccent={t.stories.titleAccent}
          subtitle={t.stories.subtitle}
        />

        <SectionReveal delay={0.1} className="mt-14 md:mt-16">
          <div className="relative">
            {/* Main testimonial card */}
            <div className="relative rounded-3xl bg-gradient-to-br from-socotra-card to-socotra-elevated/60 border border-socotra-gold/20 p-8 md:p-12 overflow-hidden min-h-[360px] md:min-h-[320px]">
              {/* Decorative quote */}
              <Quote className="absolute top-6 end-6 md:top-8 md:end-10 w-16 h-16 md:w-24 md:h-24 text-socotra-gold/10 flip-rtl" />

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={active.id}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) next();
                    else if (info.offset.x > 80) prev();
                  }}
                  className="relative"
                >
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-socotra-gold text-socotra-gold" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="font-serif text-xl md:text-2xl lg:text-3xl text-socotra-cream leading-relaxed italic">
                    &ldquo;{active.quote[lang]}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="mt-8 flex items-center gap-4">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-socotra-gold to-socotra-bronze border border-socotra-gold/40 flex items-center justify-center">
                      <span className="font-serif text-xl font-bold text-socotra-charcoal">
                        {active.avatar}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-socotra-cream">{active.name[lang]}</div>
                      <div className="text-xs text-socotra-cream-muted mt-0.5">
                        {active.role[lang]}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-7 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((tm, i) => (
                  <button
                    key={tm.id}
                    onClick={() => go(i, i > idx ? 1 : -1)}
                    aria-label={`${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-400 ${
                      i === idx ? "w-8 bg-socotra-gold" : "w-2.5 bg-socotra-cream/20 hover:bg-socotra-cream/40"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label={t.stories.prev}
                  className="w-10 h-10 rounded-full border border-socotra-gold/30 text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5 flip-rtl" />
                </button>
                <button
                  onClick={next}
                  aria-label={t.stories.next}
                  className="w-10 h-10 rounded-full border border-socotra-gold/30 text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5 flip-rtl" />
                </button>
              </div>
            </div>

            {/* Drag hint */}
            <div className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-socotra-cream-muted/50">
              {t.stories.dragHint}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
