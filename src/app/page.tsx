"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import HomeHero from "@/components/home/HomeHero";
import HomeSevaSteps from "@/components/home/HomeSevaSteps";
import {
  ServiceDoors,
  PopularPujas,
  PujaCategories,
  ChadhavaHighlights,
  DhamGrid,
  PrasadHighlights,
  HelpBand,
} from "@/components/home/HomeSections";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen flex flex-col pb-0 bg-[#FFF6E8]">
      <Navbar />

      {/* 1. Hero: headline, primary actions and the upcoming-puja card */}
      <HomeHero />

      {/* 2. Puja / Chadhava / Prasad entry points (overlap the hero) */}
      <ServiceDoors />

      {/* 3. Popular temple pujas */}
      <PopularPujas />

      {/* 4. Pujas by purpose (category pages) */}
      <PujaCategories />

      {/* 5. Chadhava offerings (₹101+) */}
      <ChadhavaHighlights />

      {/* 6. The four Dhams */}
      <DhamGrid />

      {/* 7. Prasad from the Prasad API, with add-to-Thali */}
      <PrasadHighlights />

      {/* 8. Sankalp → Puja → Video → Prasad */}
      <HomeSevaSteps />

      {/* 9. Seva desk help */}
      <HelpBand />

      <VedicFooter />

    </main>
  );
}
