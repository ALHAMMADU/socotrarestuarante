import type { Metadata } from "next";
import { Playfair_Display, Inter, Amiri, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LayoutClient } from "@/components/site/layout-client";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

// Chinese fonts — used when cn language is active via .lang-cn class
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SOCOTRA · Arabic Restaurant & Café | Taste the Essence of Arabia",
  description:
    "SOCOTRA Arabic Restaurant & Café in Tianjin — authentic Yemeni & Middle Eastern cuisine, premium dining experience, warm Arabian hospitality. Mandi, Haneeth, grills, shawarma, mezze, Arabic tea, coffee & shisha. 三语 · عربي · English · 中文",
  keywords: [
    "SOCOTRA",
    "Arabic Restaurant Tianjin",
    "Yemeni Food",
    "Mandi",
    "Haneeth",
    "Middle Eastern Cuisine",
    "Arabic Café",
    "Shisha",
    "Halal Food Tianjin",
    "天津阿拉伯餐厅",
    "阿拉伯美食",
    "也门菜",
  ],
  authors: [{ name: "SOCOTRA Arabic Restaurant & Café" }],
  openGraph: {
    title: "SOCOTRA · Arabic Restaurant & Café",
    description: "Taste the Essence of Arabia — authentic Yemeni & Middle Eastern cuisine in Tianjin. عربي · English · 中文",
    siteName: "SOCOTRA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} ${amiri.variable} ${notoSansSC.variable} ${notoSerifSC.variable} antialiased bg-socotra-charcoal text-socotra-cream`}
      >
        <LayoutClient>{children}</LayoutClient>
        <Toaster />
      </body>
    </html>
  );
}
