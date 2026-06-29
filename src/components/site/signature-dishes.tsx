'use client';

import { Sparkles, ChevronRight } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { SIGNATURE_DISHES, type SignatureDish } from "@/lib/site-data";

function DishCard({ dish, index }: { dish: SignatureDish; index: number }) {
  const { t, lang } = useI18n();
  return (
    <SectionReveal delay={(index % 4) * 0.08} className="group">
      <div className="relative h-[460px] md:h-[480px] rounded-3xl overflow-hidden border border-socotra-gold/20 bg-socotra-card">
        {/* Image (default state) */}
        <div className="absolute inset-0 img-zoom">
          <img
            src={dish.image}
            alt={dish.name[lang]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal via-socotra-charcoal/40 to-transparent" />
        </div>

        {/* Default content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-500 group-hover:opacity-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-socotra-gold-soft">
              {dish.category}
            </span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-socotra-cream leading-tight">
            {dish.name[lang]}
          </h3>
          <div className="mt-1 font-arabic text-lg text-socotra-gold-soft">{dish.nameAr}</div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-serif text-xl font-bold text-gold-gradient">{dish.price}</span>
            <span className="inline-flex items-center gap-1 text-xs text-socotra-cream-muted/80 group-hover:text-socotra-gold transition-colors">
              {t.signature.hoverReveal} <ChevronRight className="w-3 h-3 flip-rtl" />
            </span>
          </div>
        </div>

        {/* Reveal content (hover) */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-socotra-charcoal via-socotra-charcoal/95 to-socotra-charcoal/80 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-socotra-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-socotra-gold-soft">
              {dish.category}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-socotra-cream leading-tight">
            {dish.name[lang]}
          </h3>
          <div className="mt-1 font-arabic text-base text-socotra-gold-soft">{dish.nameAr}</div>

          <p className="mt-3 text-sm text-socotra-cream-muted/90 leading-relaxed line-clamp-3">
            {dish.description[lang]}
          </p>

          <div className="mt-3 pt-3 border-t border-socotra-gold/15 space-y-2">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-socotra-gold-soft/70 mb-1">
                {t.signature.ingredientsLabel}
              </div>
              <div className="text-xs text-socotra-cream-muted leading-relaxed">
                {dish.ingredients[lang]}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-socotra-gold-soft/70 mb-1">
                {t.signature.pairingLabel}
              </div>
              <div className="text-xs text-socotra-cream-muted italic">{dish.pairing[lang]}</div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-serif text-xl font-bold text-gold-gradient">{dish.price}</span>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-socotra-gold hover:text-socotra-gold-bright transition-colors"
            >
              {t.signature.order} <ChevronRight className="w-3 h-3 flip-rtl" />
            </a>
          </div>
        </div>

        {/* Gold border on hover */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-inset ring-socotra-gold/0 group-hover:ring-socotra-gold/50 transition-all duration-500" />
        <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_60px_-12px_rgba(212,175,55,0.35)]" />
      </div>
    </SectionReveal>
  );
}

export function SignatureDishes() {
  const { t } = useI18n();

  return (
    <section id="signature" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-charcoal" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-25" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-socotra-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.signature.eyebrow}
          eyebrowArabic={t.signature.eyebrowAr}
          title={t.signature.title1}
          titleAccent={t.signature.titleAccent}
          subtitle={t.signature.subtitle}
        />

        <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {SIGNATURE_DISHES.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        {/* CTA row */}
        <SectionReveal delay={0.2} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="pulse-gold inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft px-8 py-4 text-sm font-semibold text-socotra-charcoal hover:from-socotra-gold hover:to-socotra-gold-bright transition-all"
          >
            {t.signature.exploreFull} <ChevronRight className="w-4 h-4 flip-rtl" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-socotra-gold/40 px-8 py-4 text-sm font-semibold text-socotra-cream hover:border-socotra-gold hover:bg-socotra-elevated/40 transition-all"
          >
            {t.signature.reserveTable}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
