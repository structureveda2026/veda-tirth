import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { KalashIcon, DiyaIcon } from "@/components/icons/VedicIcons";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#261612]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#D4AF37]/50 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-amber-100/80 border border-[#D4AF37] flex items-center justify-center mx-auto text-[#7A1B1B] shadow-inner">
            <KalashIcon className="w-8 h-8 text-[#D4AF37]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E65100]">
              ॥ ४०४ • पृष्ठ अनुपलब्ध ॥
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#7A1B1B]">
              Sacred Page Not Found
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              The sacred sanctum page or ritual offering you are seeking could not be found or may have been relocated.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#7A1B1B] text-amber-100 font-bold text-xs hover:bg-[#8B0000] transition shadow-md min-h-11"
            >
              <Home className="w-4 h-4 text-[#D4AF37]" />
              मुख्य पृष्ठ (Home)
            </Link>
            <Link
              href="/puja-booking"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#D4AF37] bg-amber-50 text-[#7A1B1B] font-bold text-xs hover:bg-amber-100 transition min-h-11"
            >
              <DiyaIcon className="w-4 h-4 text-[#D4AF37]" />
              पूजा बुकिंग (Puja Booking)
            </Link>
          </div>
        </div>
      </main>

      <VedicFooter />
    </div>
  );
}
