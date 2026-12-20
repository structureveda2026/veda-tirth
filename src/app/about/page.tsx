import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Package, ShieldCheck, Video } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { SHOW_UNVERIFIED_CLAIMS } from "@/data/siteConfig";
import { PageHero, SectionShell, OrnateHeading } from "@/components/page";

export const metadata = {
  title: "About VedaTirth | Authentic Vedic Puja & Mandir Prasad",
  description:
    "Learn how VedaTirth connects devotees worldwide with temple Acharyas in Kashi, Ayodhya, Vrindavan, and Haridwar.",
  alternates: { canonical: "https://vedatirth.com/about" },
};

const PILLARS = [
  {
    icon: Flame,
    title: SHOW_UNVERIFIED_CLAIMS ? "Verified Mandir Pandits" : "Traditional Mandir Archakas",
    desc: "Every Sankalp is performed by temple Archakas following traditional Vedic Agamas.",
  },
  {
    icon: Video,
    title: "HD Video Proof",
    desc: "Devotees receive personalized Sankalp and Aarti darshan video clips directly on WhatsApp.",
  },
  {
    icon: Package,
    title: "Hygienically Vacuum Sealed",
    desc: "Prasad is prepared in pure Desi Cow Ghee and tamper-proof sealed for doorstep delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Tracking",
    desc: "Track your puja Sankalp and express prasad courier from booking to delivery.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Bringing India's Revered Mandirs to Your Home Altar"
        hindiEyebrow="॥ हमारा संकल्प एवं उद्देश्य ॥"
        description="VedaTirth enables devotees everywhere to participate in authentic Vedic Pujas, offer Chadhava, and receive temple Prasad with complete transparency."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
        imageSrc="/hero_vedic_altar_banner.jpg"
        imageAlt="Vedic Puja Altar"
      />

      <SectionShell className="flex-1">
        <OrnateHeading
          title="How VedaTirth Serves Devotees"
          subtitle="Simple, scriptural, and transparent sevas across Kashi, Ayodhya, Vrindavan, and Haridwar."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-[12px] border border-[#E3D3B3] bg-white p-5 space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12]">{title}</h3>
              <p className="text-sm text-[#6B5A4A] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell tint>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              Ready to Book a Sankalp?
            </h2>
            <p className="text-sm text-[#6B5A4A] mt-1 max-w-prose">
              Explore pujas by temple or purpose, or reach out to our seva support desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/all-pujas"
              className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Browse Pujas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="min-h-[46px] px-6 rounded-full border border-[#E3D3B3] bg-white hover:bg-[#FFF9EF] text-[#7E0F15] text-sm font-semibold inline-flex items-center"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
