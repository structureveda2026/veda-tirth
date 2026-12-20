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
        <div className="max-w-md w-full text-center space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E5E5] shadow-sm">
          <div className="w-16 h-16 rounded-[12px] bg-[#FFF8DB] border border-[#E5E5E5] flex items-center justify-center mx-auto text-[#111111]">
            <KalashIcon className="w-8 h-8 text-[#111111]" />
          </div>

          <div className="space-y-2">
            <span className="text-[14px] font-medium text-[#555555]">
              404
            </span>
            <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
              Page not found
            </h1>
            <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
              The page you are looking for could not be found or may have been moved.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[15px] transition min-h-11"
            >
              <Home className="w-4 h-4 text-[#111111]" />
              Home
            </Link>
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] border border-[#111111] bg-[#FFFFFF] text-[#111111] font-semibold text-[15px] hover:bg-[#FFF8DB] transition min-h-11"
            >
              <DiyaIcon className="w-4 h-4 text-[#111111]" />
              All Pujas
            </Link>
          </div>
        </div>
      </main>

      <VedicFooter />
    </div>
  );
}
