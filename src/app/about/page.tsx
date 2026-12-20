import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { SHOW_UNVERIFIED_CLAIMS } from "@/data/siteConfig";
import { ShieldCheck, Flame, Video, Package, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Veda Tirth | Authentic Vedic Puja & Mandir Prasad",
  description:
    "Learn how Veda Tirth connects devotees worldwide with verified temple Acharyas in Kashi, Ayodhya, Vrindavan, and Haridwar.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      <section className="bg-[#FFFFFF] text-[#111111] py-12 border-b border-[#D9A441]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <p className="text-[14px] font-medium text-[#555555]">
            Our mission
          </p>
          <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
            Bringing India&apos;s Revered Mandirs to Your Home Altar
          </h1>
          <p className="text-[16px] leading-[1.6] text-[#555555] max-w-2xl mx-auto">
            Veda Tirth enables devotees everywhere to participate in authentic Vedic Pujas, offer Chadhava, and receive temple Prasad with complete transparency.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Flame,
              title: SHOW_UNVERIFIED_CLAIMS ? "Verified Mandir Pandits" : "Traditional Mandir Archakas",
              desc: "Every Sankalp is performed by temple Archakas following traditional Vedic Agamas.",
            },
            {
              icon: Video,
              title: "HD video proof",
              desc: "Devotees receive personalized Sankalp and Aarti darshan video clips directly on WhatsApp.",
            },
            {
              icon: Package,
              title: SHOW_UNVERIFIED_CLAIMS ? "FSSAI & Vacuum Sealed" : "Hygienically Vacuum Sealed",
              desc: "Prasad is prepared in pure Desi Cow Ghee and tamper-proof sealed for delivery.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFF8DB] text-[#C62828] flex items-center justify-center border border-[#D9A441]/50">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-sans text-[18px] leading-[1.35] font-semibold text-[#111111]">{item.title}</h2>
                <p className="text-[14px] leading-[1.5] text-[#555555]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FFF8DB] rounded-2xl border border-[#D9A441]/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#166534] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-sans text-lg font-bold text-[#111111]">
                Ready to Book Your Family Sankalp?
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555]">
                Choose from Kashi Vishwanath, Ayodhya Ram Mandir, Banke Bihari, or Har Ki Pauri.
              </p>
            </div>
          </div>
          <Link
            href="/puja-booking"
            className="min-h-[44px] px-6 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm inline-flex items-center gap-2 shrink-0"
          >
            <span>Book Sankalp Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
