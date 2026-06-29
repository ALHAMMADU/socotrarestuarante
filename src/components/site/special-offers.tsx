'use client';

import { Tag, ChevronRight } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { OFFERS, type Offer } from "@/lib/site-data";

const toneMap: Record<Offer["tone"], { ring: string; chip: string; glow: string }> = {
  gold: {
    ring: "border-socotra-gold/30",
    chip: "bg-socotra-gold/95 text-socotra-charcoal",
    glow: "from-socotra-gold/15",
  },
  red: {
    ring: "border-socotra-red/40",
    chip: "bg-socotra-red text-socotra-cream",
    glow: "from-socotra-red/15",
  },
  amber: {
    ring: "border-socotra-amber/40",
    chip: "bg-socotra-amber text-socotra-charcoal",
    glow: "from-socotra-amber/15",
  },
};

export function SpecialOffers() {
  const { t, lang } = useI18n();

  return (
    <section id="offers" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-coffee" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-25" />
      <div className="absolute -top-32 end-1/4 w-80 h-80 rounded-full bg-socotra-amber/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.offers.eyebrow}
          eyebrowArabic={t.offers.eyebrowAr}
          title={t.offers.title1}
          titleAccent={t.offers.titleAccent}
          subtitle={t.offers.subtitle}
        />

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {OFFERS.map((offer, i) => {
            const tone = toneMap[offer.tone];
            return (
              <SectionReveal key={offer.id} delay={(i % 2) * 0.1}>
                <div
                  className={`card-hover-lift group relative h-full rounded-3xl overflow-hidden border ${tone.ring} bg-socotra-card/80`}
                >
                  {/* Image */}
                  <div className="img-zoom relative aspect-[16/10] overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.title[lang]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal via-socotra-charcoal/60 to-socotra-charcoal/10" />
                    <div className={`absolute -inset-px bg-gradient-to-tr ${tone.glow} to-transparent opacity-60`} />

                    {/* Badge */}
                    <div className="absolute top-4 start-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] ${tone.chip}`}>
                        <Tag className="w-3 h-3" />
                        {offer.badge[lang]}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="absolute top-4 end-4 rounded-2xl bg-socotra-charcoal/85 backdrop-blur px-4 py-2 border border-socotra-gold/30" dir="ltr">
                      <div className="font-serif text-xl font-bold text-gold-gradient">
                        {offer.price}
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 md:p-7">
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-socotra-cream leading-tight">
                      {offer.title[lang]}
                    </h3>
                    <p className="mt-4 text-sm text-socotra-cream-muted/90 leading-relaxed">
                      {offer.description[lang]}
                    </p>
                    <div className="mt-6 pt-5 border-t border-socotra-gold/15 flex items-center justify-between">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-socotra-gold hover:text-socotra-gold-bright transition-colors"
                      >
                        {t.offers.claim} <ChevronRight className="w-4 h-4 flip-rtl" />
                      </a>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-socotra-cream-muted/60">
                        {t.offers.limitedTime}
                      </span>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        {/* Disclaimer */}
        <SectionReveal delay={0.15} className="mt-10 text-center">
          <p className="text-xs text-socotra-cream-muted/60 max-w-2xl mx-auto">
            {t.offers.disclaimer}
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
