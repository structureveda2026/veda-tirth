import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ShieldCheck, Flame, Video, Package, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Veda Tirth | Authentic Vedic Puja & Mandir Prasad",
  description:
    "Learn how Veda Tirth connects devotees worldwide with verified temple Acharyas in Kashi, Ayodhya, Vrindavan, and Haridwar.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar />

      <section className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] text-white py-12 border-b border-[#D4AF37]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
            Our Sacred Mission
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Bringing India&apos;s Revered Mandirs to Your Home Altar
          </h1>
          <p className="text-sm sm:text-base text-amber-100/90 max-w-2xl mx-auto">
            Veda Tirth enables devotees everywhere to participate in authentic Vedic Pujas, offer Chadhava, and receive consecrated temple Prasad with complete transparency.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Flame,
              title: "Verified Mandir Pandits",
              desc: "Every Sankalp is performed by registered temple Acharyas following traditional Vedic Agamas.",
            },
            {
              icon: Video,
              title: "1080p Video Proof",
              desc: "Devotees receive personalized Sankalp and Aarti darshan video clips directly on WhatsApp.",
            },
            {
              icon: Package,
              title: "FSSAI & Vacuum Sealed",
              desc: "Prasad is prepared in pure Desi Cow Ghee, consecrated at the sanctum, and tamper-proof sealed.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#E8DFCE] p-5 space-y-3 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF5EB] text-[#7A1B1B] flex items-center justify-center border border-[#D4AF37]/50">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#261612]">{item.title}</h2>
                <p className="text-sm text-[#59443D] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FAF5EB] rounded-2xl border border-[#D4AF37]/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#166534] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg font-bold text-[#261612]">
                Ready to Book Your Family Sankalp?
              </h3>
              <p className="text-xs sm:text-sm text-[#59443D]">
                Choose from Kashi Vishwanath, Ayodhya Ram Mandir, Banke Bihari, or Har Ki Pauri.
              </p>
            </div>
          </div>
          <Link
            href="/puja-booking"
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#E65100] to-[#BF360C] text-white font-bold text-sm inline-flex items-center gap-2 shrink-0"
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
