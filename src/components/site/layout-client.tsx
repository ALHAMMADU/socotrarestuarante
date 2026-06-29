'use client';

import { useDocumentLang } from "@/lib/i18n";
import type { ReactNode } from "react";

/**
 * Top-level client wrapper that applies the current language
 * (lang + dir + class) to <html> as a side-effect.
 */
export function LayoutClient({ children }: { children: ReactNode }) {
  useDocumentLang();
  return <>{children}</>;
}
