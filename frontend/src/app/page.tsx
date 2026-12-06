"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import QuickCategoryPills from "@/components/QuickCategoryPills";
import ChadhavaPreviewSection from "@/components/ChadhavaPreviewSection";
import PujaPreviewSection from "@/components/PujaPreviewSection";
import PrasadCatalog from "@/components/PrasadCatalog";
import PavitraProcessTimeline from "@/components/PavitraProcessTimeline";
import DevoteeReviews from "@/components/DevoteeReviews";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [selectedDestination, setSelectedDestination] = useState<string>("all");

  return (
    <main className="min-h-screen flex flex-col pb-0">
      {/* Header & Navigation */}
      <Navbar />

      {/* 1. Hero: Upcoming Auspicious Puja + Quick Category Pills */}
      <HeroSection />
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

      {/* 5. 3-Step Process (Vedic Sankalp -> WhatsApp Video Darshan -> Prasad Delivery) */}
      <PavitraProcessTimeline />

      {/* 6. Devotee Testimonials & Video Proof */}
      <DevoteeReviews />

      {/* 7. Footer with Temple Trust credentials */}
      <VedicFooter />

      {/* Interactive Drawers */}
      <CartDrawer />
    </main>
  );
}
