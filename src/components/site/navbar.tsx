'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { RESTAURANT } from "@/lib/site-data";
import { LanguageSwitcher } from "./language-switcher";

export function Navbar() {
  const { t, rtl } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const NAV_LINKS = [
    { href: "#about", label: t.nav.about },
    { href: "#signature", label: t.nav.signature },
    { href: "#menu", label: t.nav.menu },
    { href: "#experience", label: t.nav.experience },
    { href: "#offers", label: t.nav.offers },
    { href: "#stories", label: t.nav.stories },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-socotra-charcoal/85 backdrop-blur-xl border-b border-socotra-gold/15 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.7)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-3">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <div className="absolute inset-0 rounded-full border border-socotra-gold/60 group-hover:border-socotra-gold transition-colors" />
              <div className="absolute inset-1 rounded-full bg-gradient-to-br from-socotra-gold/20 to-transparent flex items-center justify-center">
                <span className="font-serif text-socotra-gold text-lg md:text-xl font-bold">S</span>
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg md:text-xl font-bold tracking-[0.18em] text-socotra-cream">
                SOCOTRA
              </span>
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.32em] text-socotra-gold-soft/80">
                Arabic · Café
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-socotra-cream-muted hover:text-socotra-gold transition-colors group"
              >
                {link.label}
                <span className="absolute start-1/2 -bottom-0.5 h-px w-0 bg-socotra-gold transition-all duration-300 group-hover:w-3/4 group-hover:start-[12.5%]" />
              </a>
            ))}
          </nav>

          {/* Right side: language switcher + CTA + phone */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher variant="header" />
            </div>
            <a
              href={RESTAURANT.phoneHref}
              className="hidden xl:flex items-center gap-2 text-sm text-socotra-cream-muted hover:text-socotra-gold transition-colors"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              <span>{RESTAURANT.phone}</span>
            </a>
            <a
              href="#contact"
              className="pulse-gold hidden md:inline-flex rounded-full bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft px-5 py-2.5 text-sm font-semibold text-socotra-charcoal hover:from-socotra-gold hover:to-socotra-gold-bright transition-all"
            >
              {t.nav.bookTable}
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-socotra-cream hover:text-socotra-gold transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-socotra-charcoal/95 backdrop-blur-xl border-t border-socotra-gold/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {/* Mobile language switcher (compact) */}
              <div className="flex items-center justify-between px-4 py-3 mb-2 rounded-lg bg-socotra-elevated/40">
                <span className="text-[10px] uppercase tracking-[0.3em] text-socotra-gold-soft">
                  {t.lang.switch}
                </span>
                <LanguageSwitcher variant="compact" />
              </div>

              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-socotra-cream-muted hover:text-socotra-gold hover:bg-socotra-elevated/60 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 text-center pulse-gold rounded-full bg-gradient-to-br from-socotra-gold-bright to-socotra-gold-soft px-5 py-3 text-sm font-semibold text-socotra-charcoal"
              >
                {t.nav.bookTable}
              </a>
              <a
                href={RESTAURANT.phoneHref}
                dir="ltr"
                className="mt-1 text-center text-xs text-socotra-cream-muted/70"
              >
                {RESTAURANT.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
