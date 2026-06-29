'use client';

import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { SignatureDishes } from "@/components/site/signature-dishes";
import { MenuSection } from "@/components/site/menu-section";
import { DiningExperience } from "@/components/site/dining-experience";
import { SpecialOffers } from "@/components/site/special-offers";
import { CustomerStories } from "@/components/site/customer-stories";
import { LocationContact } from "@/components/site/location-contact";
import { Footer } from "@/components/site/footer";
import { StickyMobileBar } from "@/components/site/sticky-mobile-bar";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-socotra-charcoal">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <SignatureDishes />
        <MenuSection />
        <DiningExperience />
        <SpecialOffers />
        <CustomerStories />
        <LocationContact />
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
