'use client';

import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Clock, Navigation } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";
import { RESTAURANT } from "@/lib/site-data";

export function LocationContact() {
  const { t, lang } = useI18n();

  // Build hours list dynamically using current language
  const HOURS = [
    { label: t.contact.hours[0].label, time: RESTAURANT.hours.lunch[lang], note: t.contact.hours[0].note },
    { label: t.contact.hours[1].label, time: RESTAURANT.hours.dinner[lang], note: t.contact.hours[1].note },
    { label: t.contact.hours[2].label, time: RESTAURANT.hours.shisha[lang], note: t.contact.hours[2].note },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-socotra-coffee" />
      <div className="absolute inset-0 bg-arabian-pattern opacity-25" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-socotra-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          eyebrowArabic={t.contact.eyebrowAr}
          title={t.contact.title1}
          titleAccent={t.contact.titleAccent}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Left: info card */}
          <SectionReveal>
            <div className="h-full rounded-3xl bg-socotra-card/80 backdrop-blur border border-socotra-gold/20 p-7 md:p-9 flex flex-col">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-socotra-gold/15 border border-socotra-gold/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-socotra-gold" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft mb-1">
                    {t.contact.addressLabel}
                  </div>
                  <div className="font-serif text-lg text-socotra-cream leading-snug">
                    {RESTAURANT.address[lang]}
                  </div>
                </div>
              </div>

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-socotra-gold/20 to-transparent" />

              {/* Hours */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-socotra-gold" />
                  <div className="text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft">
                    {t.contact.hoursLabel}
                  </div>
                </div>
                <div className="space-y-3">
                  {HOURS.map((h) => (
                    <div
                      key={h.label}
                      className="flex items-center justify-between rounded-xl bg-socotra-elevated/50 border border-socotra-gold/10 px-4 py-3"
                    >
                      <div>
                        <div className="font-medium text-socotra-cream text-sm">{h.label}</div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-socotra-cream-muted/70">
                          {h.note}
                        </div>
                      </div>
                      <div className="font-serif text-socotra-gold" dir="ltr">{h.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-socotra-gold/20 to-transparent" />

              {/* Contact buttons */}
              <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={RESTAURANT.phoneHref}
                  className="pulse-gold inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft px-5 py-3.5 text-sm font-semibold text-socotra-charcoal hover:from-socotra-gold hover:to-socotra-gold-bright transition-all"
                >
                  <Phone className="w-4 h-4" />
                  {t.contact.callUs}
                </a>
                <a
                  href={RESTAURANT.wechatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-socotra-gold/40 px-5 py-3.5 text-sm font-semibold text-socotra-cream hover:border-socotra-gold hover:bg-socotra-elevated/60 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-socotra-gold" />
                  {t.contact.weChat}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-socotra-cream/15 px-5 py-3.5 text-sm font-semibold text-socotra-cream hover:border-socotra-cream/40 hover:bg-socotra-cream/5 transition-all sm:col-span-2"
                >
                  <Navigation className="w-4 h-4" />
                  {t.contact.directions}
                </a>
              </div>

              {/* Phone display */}
              <div className="mt-5 text-center text-xs text-socotra-cream-muted/70">
                {t.contact.phoneLabel}:{" "}
                <span className="text-socotra-gold font-medium" dir="ltr">{RESTAURANT.phone}</span>
              </div>
            </div>
          </SectionReveal>

          {/* Right: map embed */}
          <SectionReveal delay={0.12}>
            <div className="h-full min-h-[400px] rounded-3xl overflow-hidden border border-socotra-gold/20 relative bg-socotra-card">
              <iframe
                title="SOCOTRA restaurant location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=117.205%2C39.135%2C117.225%2C39.155&layer=mapnik&marker=39.145%2C117.215"
                className="w-full h-full min-h-[400px] grayscale-[0.4] contrast-110 brightness-90"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-socotra-charcoal/40 via-transparent to-transparent" />

              {/* Floating pin card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute bottom-5 start-5 end-5 md:end-auto md:max-w-xs rounded-2xl bg-socotra-charcoal/90 backdrop-blur-xl border border-socotra-gold/30 p-4"
              >
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-socotra-gold" />
                  <span className="font-serif text-base font-bold text-socotra-cream">
                    {t.contact.pinTitle}
                  </span>
                </div>
                <p className="text-xs text-socotra-cream-muted/80 leading-relaxed">
                  {RESTAURANT.address[lang]}
                </p>
              </motion.div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
