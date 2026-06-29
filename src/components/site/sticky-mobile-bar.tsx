'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, UtensilsCrossed, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { RESTAURANT } from "@/lib/site-data";

/**
 * Sticky mobile bottom action bar.
 * Appears on scroll (past hero) on small screens only.
 * Provides quick access to: Call · WeChat · Menu · Location.
 */
export function StickyMobileBar() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const actions = [
    {
      label: t.sticky.call,
      href: RESTAURANT.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: t.sticky.weChat,
      href: RESTAURANT.wechatHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: t.sticky.menu,
      href: "#menu",
      icon: UtensilsCrossed,
      external: false,
    },
    {
      label: t.sticky.location,
      href: "#contact",
      icon: MapPin,
      external: false,
    },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed bottom-0 inset-x-0 z-50"
          aria-label="Quick actions"
        >
          {/* Top fade */}
          <div className="absolute -top-6 inset-x-0 h-6 bg-gradient-to-t from-socotra-charcoal/95 to-transparent pointer-events-none" />

          <div className="bg-socotra-charcoal/95 backdrop-blur-xl border-t border-socotra-gold/25 shadow-[0_-8px_32px_-8px_rgba(0,0,0,0.7)]">
            <div className="grid grid-cols-4 gap-1 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]">
              {actions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  {...(a.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex flex-col items-center justify-center gap-1 py-2 rounded-xl hover:bg-socotra-elevated/60 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-socotra-gold/20 to-transparent border border-socotra-gold/30 flex items-center justify-center group-hover:border-socotra-gold transition-colors">
                    <a.icon className="w-4 h-4 text-socotra-gold" />
                  </div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-socotra-cream-muted group-hover:text-socotra-gold transition-colors">
                    {a.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
