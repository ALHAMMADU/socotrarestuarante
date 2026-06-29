'use client';

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Star, Leaf, ChevronRight } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import {
  MENU_CATEGORY_IDS,
  MENU_ITEMS,
  type MenuCategory,
} from "@/lib/site-data";

export function MenuSection() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<MenuCategory | "All">("All");

  const filtered = useMemo(() => {
    if (active === "All") return MENU_ITEMS;
    return MENU_ITEMS.filter((m) => m.category === active);
  }, [active]);

  // Map category IDs to localized labels
  const categoryLabel = (id: string): string => {
    const found = t.menu.categories.find((c) => c.id === id);
    return found ? found.label : id;
  };

  return (
    <section id="menu" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-coffee" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-20" />
      <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-socotra-red/8 blur-3xl" />
      <div className="absolute top-1/4 -right-40 w-80 h-80 rounded-full bg-socotra-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.menu.eyebrow}
          eyebrowArabic={t.menu.eyebrowAr}
          title={t.menu.title1}
          titleAccent={t.menu.titleAccent}
          subtitle={t.menu.subtitle}
        />

        {/* Filter chips */}
        <SectionReveal delay={0.1} className="mt-12">
          <div className="flex justify-center">
            <div className="flex gap-2 overflow-x-auto scroll-hide max-w-full pb-2 md:flex-wrap md:justify-center">
              {MENU_CATEGORY_IDS.map((cid) => {
                const isActive = active === cid;
                const label = categoryLabel(cid);
                return (
                  <button
                    key={cid}
                    onClick={() => setActive(cid)}
                    className={`flex-shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all border ${
                      isActive
                        ? "bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft text-socotra-charcoal border-socotra-gold shadow-[0_8px_24px_-6px_rgba(212,175,55,0.5)]"
                        : "bg-socotra-card/60 text-socotra-cream-muted border-socotra-gold/15 hover:border-socotra-gold/40 hover:text-socotra-cream"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Menu grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="card-hover-lift h-full rounded-2xl overflow-hidden border border-socotra-gold/15 bg-socotra-card/80 backdrop-blur-sm">
                  {/* Image */}
                  {item.image && (
                    <div className="img-zoom relative aspect-[16/10] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-socotra-charcoal/70 to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
                        {item.popular && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-socotra-gold/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-socotra-charcoal">
                            <Star className="w-3 h-3 fill-socotra-charcoal" /> {t.menu.popular}
                          </span>
                        )}
                        {item.spicy && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-socotra-red/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-socotra-cream">
                            <Flame className="w-3 h-3" /> {t.menu.spicy}
                          </span>
                        )}
                        {item.vegetarian && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-800/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-socotra-cream">
                            <Leaf className="w-3 h-3" /> {t.menu.veg}
                          </span>
                        )}
                      </div>

                      {/* Price tag */}
                      <div className="absolute top-3 end-3 rounded-full bg-socotra-charcoal/85 backdrop-blur px-3 py-1 text-sm font-bold text-socotra-gold border border-socotra-gold/30" dir="ltr">
                        {item.price}
                      </div>
                    </div>
                  )}

                  {/* Body */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-socotra-cream leading-tight truncate">
                          {item.name[lang]}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-socotra-cream-muted/85 leading-relaxed line-clamp-2">
                      {item.description[lang]}
                    </p>
                    <div className="mt-4 pt-3 border-t border-socotra-gold/10 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-socotra-gold-soft/70">
                        {categoryLabel(item.category)}
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-socotra-gold hover:text-socotra-gold-bright transition-colors"
                      >
                        {t.menu.order} <ChevronRight className="w-3 h-3 flip-rtl" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer note */}
        <SectionReveal delay={0.15} className="mt-14 text-center">
          <p className="text-xs text-socotra-cream-muted/60 leading-relaxed max-w-2xl mx-auto">
            {t.menu.footerNote}
            <span className="block mt-2 font-arabic text-base text-socotra-gold-soft">
              {t.menu.footerAr}
            </span>
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
