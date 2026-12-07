"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DhamSwitcher from "@/components/DhamSwitcher";
import QuickCategoryPills from "@/components/QuickCategoryPills";
import ChadhavaPreviewSection from "@/components/ChadhavaPreviewSection";
import PujaPreviewSection from "@/components/PujaPreviewSection";
import PrasadCatalog from "@/components/PrasadCatalog";
import PavitraProcessTimeline from "@/components/PavitraProcessTimeline";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [selectedDestination, setSelectedDestination] = useState<string>("all");

  return (
    <main className="min-h-screen flex flex-col pb-0">
      {/* Header & Navigation */}
      <Navbar />

      {/* 1. Hero + Dham Switcher + Service Doors */}
      <HeroSection />
      <section className="bg-[#FFFFFF] border-b border-[#EAEAEA] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <DhamSwitcher mode="link" includeAll={false} />
          <p className="text-[14px] text-[#555555] hidden lg:block">
            Explore Puja, Chadhava &amp; Prasad across four Dhams
          </p>
        </div>
      </section>
      <QuickCategoryPills />

      {/* 2. Sacred Chadhava Offerings (₹101–₹501 micro-donations) */}
      <ChadhavaPreviewSection />

      {/* 3. Popular Temple Pujas (Kashi, Ayodhya, Vrindavan, Haridwar) */}
      <PujaPreviewSection />

      {/* 4. Consecrated Prasad Boxes (Top 4 Bestsellers) */}
      <PrasadCatalog
        selectedDestination={selectedDestination}
        onDestinationChange={(dest) => setSelectedDestination(dest)}
        limit={4}
      />

      {/* 5. 4-Step Process (Sankalp -> Puja -> Video -> Prasad) */}
      <PavitraProcessTimeline />

      {/* 6. Footer with Temple Trust credentials */}
      <VedicFooter />

      {/* Interactive Drawers */}
      <CartDrawer />
    </main>
  );
}
