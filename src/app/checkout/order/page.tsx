import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import OrderFlow from "@/components/OrderFlow";
import VedicFooter from "@/components/VedicFooter";

export const metadata: Metadata = {
  title: "Cart and Checkout | Veda Structure",
  robots: { index: false, follow: false },
};

export default function OrderPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#FFF8EC] text-[#2A1A12]">
        <OrderFlow />
      </main>
      <VedicFooter />
    </>
  );
}
