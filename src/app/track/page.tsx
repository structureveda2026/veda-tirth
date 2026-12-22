import type { Metadata } from "next";
import { Suspense } from "react";
import TrackOrderClient from "../track-order/TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Order - Veda Structure",
  description: "Track your temple prasad parcel and puja status.",
};

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-8 text-center font-sans text-[#111111]">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderClient />
    </Suspense>
  );
}
