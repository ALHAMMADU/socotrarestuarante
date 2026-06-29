'use client';

import { SectionReveal } from "./section-reveal";

type SectionHeaderProps = {
  eyebrow?: string;
  eyebrowArabic?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  eyebrowArabic,
  title,
  titleAccent,
  subtitle,
  center = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <SectionReveal className={`${center ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-5 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-socotra-gold/70" />
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-socotra-gold">
            {eyebrow}
          </span>
          {eyebrowArabic && (
            <span className="font-arabic text-base text-socotra-gold-soft">{eyebrowArabic}</span>
          )}
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-socotra-gold/70" />
        </div>
      )}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] text-cream-gradient">
        {title}{" "}
        {titleAccent && <span className="text-gold-gradient">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-6 text-base md:text-lg text-socotra-cream-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </SectionReveal>
  );
}
