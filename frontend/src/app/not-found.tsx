import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { KalashIcon, DiyaIcon } from "@/components/icons/VedicIcons";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#D9A441]/50 shadow-xl">
          <div className="w-16 h-16 rounded-[8px] bg-amber-100/80 border border-[#D9A441] flex items-center justify-center mx-auto text-[#C62828] shadow-inner">
            <KalashIcon className="w-8 h-8 text-[#D9A441]" />
          </div>

          <div className="space-y-2">
            <span className="text-[13px] font-bold uppercase tracking-widest text-[#E65100]">
              ॥ ४०४ • पृष्ठ अनुपलब्ध ॥
            </span>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold text-[#C62828]">
              Sacred Page Not Found
            </h1>
            <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
              The sacred sanctum page or ritual offering you are seeking could not be found or may have been relocated.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#C62828] text-amber-100 font-bold text-[13px] hover:bg-[#C62828] transition shadow-md min-h-11"
            >
              <Home className="w-4 h-4 text-[#D9A441]" />
              मुख्य पृष्ठ (Home)
            </Link>
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#D9A441] bg-amber-50 text-[#C62828] font-bold text-[13px] hover:bg-amber-100 transition min-h-11"
            >
              <DiyaIcon className="w-4 h-4 text-[#D9A441]" />
              सभी पूजा (All Pujas)
            </Link>
          </div>
        </div>
      </main>

      <VedicFooter />
    </div>
  );
}
