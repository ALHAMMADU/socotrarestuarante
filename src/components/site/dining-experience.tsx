'use client';

import { motion } from "framer-motion";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { DINING_MOMENTS, IMG } from "@/lib/site-data";

export function DiningExperience() {
  const { t, lang } = useI18n();

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-charcoal" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.dining.eyebrow}
          eyebrowArabic={t.dining.eyebrowAr}
          title={t.dining.title1}
          titleAccent={t.dining.titleAccent}
          subtitle={t.dining.subtitle}
        />

        {/* Featured large image + caption */}
        <SectionReveal delay={0.1} className="mt-14 md:mt-20">
          <div className="relative rounded-3xl overflow-hidden border border-socotra-gold/20 aspect-[16/9] md:aspect-[21/9]">
            <img
              src={IMG.interior4}
              alt="SOCOTRA restaurant interior"
              className="w-full h-full object-cover ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal via-socotra-charcoal/40 to-transparent" />
            <div className="absolute inset-0 grain-overlay" />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-12 bg-socotra-gold" />
                <span className="text-xs uppercase tracking-[0.3em] text-socotra-gold">
                  {t.dining.featuredEyebrow}
                </span>
              </div>
              <h3 className="font-serif text-3xl md:text-5xl font-bold text-cream-gradient max-w-2xl leading-tight">
                {t.dining.featuredTitle}
              </h3>
              <p className="mt-4 max-w-xl text-sm md:text-base text-socotra-cream-muted/90 leading-relaxed">
                {t.dining.featuredDesc}
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Moments grid (asymmetric) */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {DINING_MOMENTS.map((m, i) => {
            // Asymmetric layout: 0 -> col-span-7, 1 -> col-span-5, 2 -> col-span-5, 3 -> col-span-7
            const span =
              i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : "md:col-span-7";
            return (
              <SectionReveal
                key={m.title.en}
                delay={i * 0.08}
                className={`group relative ${span}`}
              >
                <div className="img-zoom relative h-full min-h-[260px] md:min-h-[340px] rounded-2xl overflow-hidden border border-socotra-gold/15">
                  <img
                    src={m.image}
                    alt={m.title[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal/95 via-socotra-charcoal/40 to-transparent" />
                  <div className="absolute inset-0 grain-overlay" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <h4 className="font-serif text-xl md:text-2xl font-bold text-socotra-cream mb-2">
                      {m.title[lang]}
                    </h4>
                    <p className="text-xs md:text-sm text-socotra-cream-muted/90 leading-relaxed max-w-md">
                      {m.description[lang]}
                    </p>
                  </div>
                  <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-inset ring-socotra-gold/0 group-hover:ring-socotra-gold/40 transition-all duration-500" />
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
