"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PincodeDeliveryBar from "@/components/PincodeDeliveryBar";
import TirthDestinationCards from "@/components/TirthDestinationCards";
import PrasadCatalog from "@/components/PrasadCatalog";
import PavitraProcessTimeline from "@/components/PavitraProcessTimeline";
import PujaPreviewSection from "@/components/PujaPreviewSection";
import DevoteeReviews from "@/components/DevoteeReviews";
import VedicTrustAndFaqSection from "@/components/VedicTrustAndFaqSection";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";
import CheckoutModal from "@/components/CheckoutModal";
import TrackOrderModal from "@/components/TrackOrderModal";
import PujaBookingModal from "@/components/PujaBookingModal";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function Home() {
  const [selectedDestination, setSelectedDestination] = useState<string>("all");

  return (
    <main className="min-h-screen flex flex-col pb-0">
      {/* 1. Header & Navigation */}
      <Navbar />

      {/* 2. Hero Section - Grand Cinema Scale with Vivid Sacred Video */}
      <HeroSection />

      {/* 3. Live Pincode Freshness & Delivery Checker Bar */}
      <PincodeDeliveryBar />

      {/* 4. Shop by Tirth Destinations (Kashi, Ayodhya, Vrindavan) */}
      <TirthDestinationCards
        activeFilter={selectedDestination}
        onSelectDestination={(id) => setSelectedDestination(id)}
      />

      {/* 5. Complete Sacred Prasad Catalog */}
      <PrasadCatalog
        selectedDestination={selectedDestination}
        onDestinationChange={(dest) => setSelectedDestination(dest)}
      />

      {/* 6. Sanctity & Quality Assurance Timeline */}
      <PavitraProcessTimeline />

      {/* 7. Online Puja Booking & Gotra Sankalp */}
      <PujaPreviewSection />

      {/* 8. Devotee Reviews & Blessed Family Experiences */}
      <DevoteeReviews />

      {/* 9. Sanctity Assurance & Devotee FAQ Accordion */}
      <VedicTrustAndFaqSection />

      {/* 10. Sacred Vedic Footer */}
      <VedicFooter />

      {/* Interactive Drawers & Modals */}
      <CartDrawer />
      <ProductDetailModal />
      <CheckoutModal />
      <TrackOrderModal />
      <PujaBookingModal />
    </main>
  );
}
