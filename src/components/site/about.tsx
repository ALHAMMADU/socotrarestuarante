'use client';

import { motion } from "framer-motion";
import { Heart, Sparkles, Users, Leaf } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { IMG, RESTAURANT } from "@/lib/site-data";

const PILLAR_ICONS = [Heart, Sparkles, Users, Leaf];

export function About() {
  const { t, lang } = useI18n();

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-socotra-coffee" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-30" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-socotra-gold/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-socotra-red/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.about.eyebrow}
          eyebrowArabic={t.about.eyebrowAr}
          title={t.about.title1}
          titleAccent={t.about.titleAccent}
          subtitle={t.about.subtitle}
        />

        {/* Story + image grid */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image collage */}
          <SectionReveal className="relative">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="img-zoom relative aspect-[3/4] rounded-2xl overflow-hidden border border-socotra-gold/20">
                  <img src={IMG.interior1} alt="SOCOTRA dining room" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal/60 to-transparent" />
                </div>
                <div className="img-zoom relative aspect-square rounded-2xl overflow-hidden border border-socotra-gold/20">
                  <img src={IMG.coffee1} alt="Arabic coffee dallah" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="img-zoom relative aspect-square rounded-2xl overflow-hidden border border-socotra-gold/20">
                  <img src={IMG.mezze2} alt="Mezze platter" className="w-full h-full object-cover" />
                </div>
                <div className="img-zoom relative aspect-[3/4] rounded-2xl overflow-hidden border border-socotra-gold/20">
                  <img src={IMG.bread1} alt="Fresh Arabic bread" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal/60 to-transparent" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -start-2 md:start-1/4 rounded-2xl bg-socotra-charcoal/90 backdrop-blur-xl border border-socotra-gold/30 px-6 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]"
            >
              <div className="font-arabic text-2xl text-socotra-gold">{RESTAURANT.nameArabic}</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-socotra-cream-muted mt-1">
                {t.about.badgeEst}
              </div>
            </motion.div>
          </SectionReveal>

          {/* Story copy */}
          <SectionReveal delay={0.15}>
            <div className="space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-socotra-cream leading-snug">
                {t.about.storyHeading1}{" "}
                <span className="text-gold-gradient">{t.about.storyHeading2}</span>
              </h3>
              <p className="text-socotra-cream-muted leading-relaxed">{t.about.storyP1}</p>
              <p className="text-socotra-cream-muted leading-relaxed">{t.about.storyP2}</p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-socotra-gold/15">
                {[
                  { num: t.about.statNum1, label: t.about.statLabel1 },
                  { num: t.about.statNum2, label: t.about.statLabel2 },
                  { num: t.about.statNum3, label: t.about.statLabel3 },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-serif text-2xl md:text-3xl font-bold text-gold-gradient">
                      {s.num}
                    </div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-socotra-cream-muted/80">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Pillars */}
        <div className="mt-20 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.about.pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i] ?? Heart;
            return (
              <SectionReveal key={p.title} delay={i * 0.08}>
                <div className="card-hover-lift h-full rounded-2xl bg-socotra-card/70 border border-socotra-gold/15 p-6 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-socotra-gold/20 to-socotra-gold/5 border border-socotra-gold/25 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-socotra-gold" />
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-socotra-cream mb-1">
                    {p.title}
                  </h4>
                  {/* Always show Chinese sub-label for cultural flavor (skipped when active lang is cn) */}
                  {lang !== "cn" && (
                    <div className="text-xs text-socotra-gold-soft/80 mb-3 font-arabic">
                      {lang === "ar" ? p.titleCn : p.titleCn}
                    </div>
                  )}
                  <p className="text-sm text-socotra-cream-muted/90 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
