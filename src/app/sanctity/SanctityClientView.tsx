"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Flame,
  Gift,
  HandHeart,
  Landmark,
  PackageCheck,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { HelpBand } from "@/components/home/HomeSections";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FAQAccordion,
  FAQItem,
} from "@/components/page";

const HIGHLIGHTS = [
  { icon: Users, label: "Experienced", sub: "Acharyas" },
  { icon: Landmark, label: "Temple-Connected", sub: "Seva" },
  { icon: Flame, label: "Authentic", sub: "Samagri" },
  { icon: ShieldCheck, label: "Transparent", sub: "Booking" },
  { icon: Video, label: "Video", sub: "Updates" },
  { icon: Gift, label: "Home-Delivered", sub: "Prasad" },
];

const COMMITMENTS = [
  {
    title: "Vedic Vidhi",
    line: "Performing rituals as per ancient Vedic scriptures.",
    icon: BookOpen,
  },
  {
    title: "Verified Acharyas",
    line: "Only qualified and experienced temple priests.",
    icon: Users,
  },
  {
    title: "Pure Samagri",
    line: "Using authentic A2 cow ghee and sattvic offerings.",
    icon: Sparkles,
  },
  {
    title: "Sankalp with Family Details",
    line: "Your family name and Gotra recited in every ritual.",
    icon: HandHeart,
  },
  {
    title: "Transparent Seva",
    line: "Complete clarity and proof at every step.",
    icon: ShieldCheck,
  },
  {
    title: "Prasad with Devotion",
    line: "Tamper-evident sealed blessings delivered home.",
    icon: PackageCheck,
  },
];

const PROCESS = [
  { title: "Choose Seva", desc: "Select your preferred puja or seva", icon: Landmark },
  { title: "Share Sankalp", desc: "Provide your family details and Gotra", icon: ScrollText },
  { title: "Ritual Performed", desc: "By qualified acharyas at sacred dham", icon: Flame },
  { title: "Receive Updates & Prasad", desc: "Get video updates and divine prasad", icon: Gift },
];

const SANCTITY_FAQS: FAQItem[] = [
  {
    question: "Are the priests verified?",
    answer:
      "Yes. Every ritual is performed by qualified, temple-affiliated Acharyas in Kashi, Ayodhya, Vrindavan, and Haridwar following traditional Vedic vidhi.",
  },
  {
    question: "Will I receive video proof of the ritual?",
    answer:
      "Yes. A recording of your Sankalp and the temple aarti is shared on your registered WhatsApp number within 24–48 hours after the ritual concludes.",
  },
  {
    question: "Can I add my family's sankalp and Gotra?",
    answer:
      "Yes. During booking, you can enter your family members' names and Gotra. The Acharya recites those exact details during the Sankalp.",
  },
  {
    question: "Is home delivery available for prasad?",
    answer:
      "Yes. All prasad boxes are prepared without onion or garlic, vacuum-sealed with tamper-evident packaging, and dispatched across India with tracking.",
  },
];

export default function SanctityClientView() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Our Sanctity"
        title="Seva with Shraddha. Rituals with Sanctity."
        description="We uphold the highest standards of tradition, ensuring every puja and seva is performed with authentic Vedic vidhi and devotion."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sanctity", href: "/sanctity" },
        ]}
        imageSrc="/hero_pandit_puja_source.jpg"
        imageAlt="Acharya performing sacred Vedic abhishek ritual"
        primaryCta={{ label: "Experience Our Sanctity", href: "/all-pujas" }}
      />

      {/* 6-item highlight strip overlapping bottom of hero */}
      <section className="relative z-10 -mt-7 sm:-mt-9">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {HIGHLIGHTS.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center gap-1.5 px-3 py-3.5 rounded-xl border border-[#E7CCA0] bg-gradient-to-br from-[#FFF9ED] via-[#FDF0D7] to-[#F9E3BE] shadow-[0_8px_20px_rgba(126,15,21,0.10)]"
              >
                <span className="w-10 h-10 rounded-full bg-[#7E0F15]/10 text-[#7E0F15] flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <p className="text-[13px] font-bold text-[#2A1A12] leading-tight">
                  {label}
                  <span className="block font-semibold text-[#7E0F15]">{sub}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Sacred Commitments */}
      <SectionShell>
        <OrnateHeading title="Our Sacred Commitments" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {COMMITMENTS.map(({ title, line, icon: Icon }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center px-3 py-5 rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] shadow-[0_4px_12px_rgba(126,15,21,0.06)] hover:border-[#D9A441] transition-all"
            >
              <span className="w-11 h-11 rounded-full bg-[#FFF9EF]/85 border border-[#EBD1A7] flex items-center justify-center text-[#B84A14]">
                <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-veda-serif text-[15px] font-bold text-[#2A1A12] leading-snug">
                {title}
              </h3>
              <p className="mt-1 text-xs text-[#5A4634] leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* A Sacred Process, Every Step */}
      <SectionShell className="pt-0">
        <div className="rounded-2xl border border-[#EFE0C4] bg-gradient-to-b from-[#FFF9EF] to-[#FDF2DF] px-4 py-6 sm:px-8 sm:py-8 shadow-[0_6px_22px_rgba(126,15,21,0.05)]">
          <OrnateHeading title="A Sacred Process, Every Step" />
          <ol className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7">
            {PROCESS.map(({ title, desc, icon: Icon }, i) => (
              <li key={title} className="relative flex flex-col items-center text-center px-1">
                {i < PROCESS.length - 1 && (
                  <svg
                    viewBox="0 0 64 16"
                    fill="none"
                    aria-hidden="true"
                    className="hidden lg:block absolute top-4 -right-8 xl:-right-9 w-14 xl:w-16 h-4 text-[#C99347]"
                  >
                    <path
                      d="M2 8 H58 M52 3 L59 8 L52 13"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <span className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#7E0F15] text-white text-sm font-bold flex items-center justify-center shadow-sm">
                    {i + 1}
                  </span>
                  <span className="w-11 h-11 rounded-full bg-[#FCEAD0] border border-[#EBD1A7] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#4A1C14]" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </span>
                <h3 className="mt-2.5 text-base sm:text-[17px] font-bold text-[#2A1A12]">{title}</h3>
                <p className="mt-1 text-sm text-[#5A4634] leading-snug max-w-[220px]">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>

      {/* Tradition meets thoughtful service split banner */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 pb-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#EBD7B0] bg-gradient-to-r from-[#FBE3C4] via-[#FCEBD3] to-[#F9E1BE] grid md:grid-cols-[1.05fr_0.95fr] items-center">
          <img
            src="/footer_temple_silhouette.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="hidden md:block pointer-events-none select-none absolute right-0 bottom-0 h-[105%] w-auto object-contain object-right-bottom opacity-[0.25] invert sepia saturate-[1.5] mix-blend-multiply [mask-image:linear-gradient(to_left,black_55%,transparent)]"
          />
          <img
            src="/hero_pandit_aarti_source.jpg"
            alt="Priest performing aarti with devotees praying"
            loading="lazy"
            className="relative z-10 w-full h-56 sm:h-64 md:h-full md:min-h-[260px] object-cover [mask-image:linear-gradient(to_bottom,black_70%,transparent)] md:[mask-image:linear-gradient(to_right,black_72%,transparent)]"
          />
          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <h2 className="font-veda-serif text-2xl sm:text-[30px] font-bold text-[#7E0F15] leading-tight">
              Tradition meets thoughtful service
            </h2>
            <p className="mt-3 text-[15px] text-[#3A2A1E] leading-relaxed">
              At VedaTirth Seva, we blend the timeless wisdom of Sanatan Dharma with modern convenience. Our aim is to bring you closer to the divine, with services rooted in tradition, guided by faith, and delivered with care.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.25)] transition-colors"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7E0F15]">
                <BadgeCheck className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                FSSAI &amp; Temple Trust Verified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <SectionShell className="pt-0">
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-4xl mx-auto">
          <FAQAccordion items={SANCTITY_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      <HelpBand
        title="Need Assistance? We are here to help!"
        subtitle="Chat with us on WhatsApp for any queries or support."
      />

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
