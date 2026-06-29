'use client';

import { Phone, MessageCircle, MapPin, Instagram, Facebook } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { RESTAURANT } from "@/lib/site-data";

export function Footer() {
  const { t, lang } = useI18n();

  const NAV_GROUPS = [
    {
      title: t.footer.exploreTitle,
      links: [
        { label: t.footer.links.explore.about, href: "#about" },
        { label: t.footer.links.explore.signatures, href: "#signature" },
        { label: t.footer.links.explore.menu, href: "#menu" },
        { label: t.footer.links.explore.experience, href: "#experience" },
      ],
    },
    {
      title: t.footer.visitTitle,
      links: [
        { label: t.footer.visitLinks.offers, href: "#offers" },
        { label: t.footer.visitLinks.stories, href: "#stories" },
        { label: t.footer.visitLinks.location, href: "#contact" },
        { label: t.footer.visitLinks.book, href: "#contact" },
      ],
    },
  ];

  return (
    <footer className="relative bg-socotra-charcoal border-t border-socotra-gold/15 pt-16 pb-28 md:pb-12 overflow-hidden">
      <div className="absolute inset-0 bg-arabian-pattern opacity-20" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-socotra-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border border-socotra-gold/60" />
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-socotra-gold/20 to-transparent flex items-center justify-center">
                  <span className="font-serif text-socotra-gold text-xl font-bold">S</span>
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold tracking-[0.18em] text-socotra-cream">
                  SOCOTRA
                </div>
                <div className="text-[10px] uppercase tracking-[0.32em] text-socotra-gold-soft/80">
                  Arabic Restaurant · Café
                </div>
              </div>
            </div>
            <p className="text-sm text-socotra-cream-muted/80 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
            <div className="mt-5 font-arabic text-2xl text-socotra-gold-soft">
              {RESTAURANT.nameArabic} · {RESTAURANT.taglines.ar}
            </div>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={RESTAURANT.phoneHref}
                aria-label="Phone"
                className="w-10 h-10 rounded-full border border-socotra-gold/30 flex items-center justify-center text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT.wechatHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WeChat"
                className="w-10 h-10 rounded-full border border-socotra-gold/30 flex items-center justify-center text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-socotra-gold/30 flex items-center justify-center text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-socotra-gold/30 flex items-center justify-center text-socotra-cream-muted hover:text-socotra-gold hover:border-socotra-gold transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav groups */}
          {NAV_GROUPS.map((g) => (
            <div key={g.title} className="md:col-span-2">
              <div className="text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft mb-4">
                {g.title}
              </div>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-socotra-cream-muted hover:text-socotra-gold transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Address block */}
          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft mb-4">
              {t.footer.addressTitle}
            </div>
            <div className="flex items-start gap-2 mb-3">
              <MapPin className="w-4 h-4 text-socotra-gold mt-0.5 flex-shrink-0" />
              <div className="text-sm text-socotra-cream-muted leading-relaxed">
                {RESTAURANT.address[lang]}
              </div>
            </div>
            <div className="text-sm text-socotra-cream-muted space-y-1.5">
              <div className="flex items-center gap-2" dir="ltr">
                <Phone className="w-4 h-4 text-socotra-gold" />
                <span>{RESTAURANT.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-socotra-gold" />
                <span>{t.contact.weChat}: {RESTAURANT.wechat}</span>
              </div>
            </div>
            <div className="mt-4 text-xs text-socotra-cream-muted/70 space-y-0.5" dir="ltr">
              <div>{t.contact.hours[0].label}: {RESTAURANT.hours.lunch[lang]}</div>
              <div>{t.contact.hours[1].label}: {RESTAURANT.hours.dinner[lang]}</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-socotra-gold/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-socotra-cream-muted/60 text-center md:text-start">
            {t.footer.copyright}
            <span className="block md:inline md:ms-2 font-arabic text-sm text-socotra-gold-soft">
              {RESTAURANT.nameArabic} · {t.footer.craftedWith.split("·")[0].trim()}
            </span>
          </p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-socotra-cream-muted/50">
            {t.footer.craftedWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
