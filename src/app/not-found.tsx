import Link from "next/link";
import { Flame, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-14 sm:py-20">
        <div className="max-w-md w-full text-center space-y-5 bg-white p-6 sm:p-8 rounded-[16px] border border-[#E3D3B3]">
          <p className="text-sm font-bold text-[#B8893A]">404</p>
          <h1 className="font-veda-serif text-3xl md:text-4xl font-bold text-[#7E0F15]">
            Page Not Found
          </h1>
          <p className="text-[15px] text-[#6B5A4A] leading-relaxed">
            The page you are looking for could not be found or may have been moved.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-[15px] transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] font-semibold text-[15px] transition-colors"
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>Browse Pujas</span>
            </Link>
          </div>
        </div>
      </div>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
