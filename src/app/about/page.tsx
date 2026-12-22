import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Package, ShieldCheck, Video } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { SHOW_UNVERIFIED_CLAIMS } from "@/data/siteConfig";
import { PageHero, SectionShell, OrnateHeading } from "@/components/page";

export const metadata = {
  title: "About Veda Structure | Authentic Vedic Puja & Mandir Prasad",
  description:
    "Learn how Veda Structure connects devotees worldwide with temple Acharyas in Kashi, Ayodhya, Vrindavan, and Haridwar.",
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
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="About Veda Structure"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
        imageSrc="/hero_vedic_altar_banner.jpg"
        compactImage
        imageAlt="Vedic Puja Altar"
      />

      {/* Our Sacred Mission Split Card */}
      <SectionShell>
        <div className="relative rounded-2xl border border-[#EBD7B0] bg-[#140A06] md:bg-gradient-to-r md:from-[#FFFDF8] md:via-[#FDF2DF] md:to-[#FCECD2] overflow-hidden grid md:grid-cols-[1.1fr_0.9fr] items-center shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
          {/* Mobile background photo with light black scrim */}
          <div className="md:hidden absolute inset-0 z-0" aria-hidden="true">
            <img
              src="/hero_pandit_aarti_source.jpg"
              alt=""
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 p-5 sm:p-8 space-y-2.5 sm:space-y-3 text-center md:text-left">
            <h2 className="font-veda-serif text-xl sm:text-[28px] font-bold text-white md:text-[#7E0F15]">
              Our Sacred Mission
            </h2>
            <p className="text-sm sm:text-base text-white/90 md:text-[#3A2A1E] leading-relaxed sm:leading-7">
              Veda Structure enables devotees everywhere to participate in authentic Vedic Pujas, offer Chadhava, and receive consecrated temple Prasad with complete transparency and devotion.
            </p>
          </div>
          <img
            src="/hero_pandit_aarti_source.jpg"
            alt="Priest performing Vedic Aarti"
            className="hidden md:block w-full md:h-full object-cover [mask-image:linear-gradient(to_left,black_72%,transparent)]"
          />
        </div>
      </SectionShell>

      <SectionShell className="flex-1 pt-0">
        <OrnateHeading
          title="Our Values"
          subtitle="Simple, scriptural, and transparent sevas across Kashi, Ayodhya, Vrindavan, and Haridwar."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-5 text-center flex flex-col items-center space-y-2.5 shadow-[0_4px_12px_rgba(126,15,21,0.05)]"
            >
              <div className="w-11 h-11 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12]">{title}</h3>
              <p className="text-sm text-[#5A4634] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="pt-0">
        <div className="relative overflow-hidden rounded-2xl border border-[#EBD7B0] bg-gradient-to-r from-[#FBE3C4] via-[#FCEBD3] to-[#F9E1BE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <img
            src="/prasad_banner_temple_art.jpg"
            alt=""
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute right-0 bottom-0 h-full w-auto opacity-35 mix-blend-multiply [mask-image:linear-gradient(to_left,black_65%,transparent)]"
          />
          <div className="relative z-10">
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              Ready to book a puja?
            </h2>
            <p className="text-sm text-[#3A2A1E] mt-1 max-w-prose">
              Explore pujas by temple or purpose, or reach out to our seva support desk.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap gap-3">
            <Link
              href="/all-pujas"
              className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_16px_rgba(126,15,21,0.22)] transition-colors"
            >
              <span>Explore Pujas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="min-h-[46px] px-6 rounded-full border border-[#7E0F15]/35 bg-[#FFF9EF] hover:bg-white text-[#7E0F15] text-sm font-semibold inline-flex items-center transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </SectionShell>

      <VedicFooter />

    </main>
  );
}
