import type { Metadata } from "next";
import { Suspense } from "react";
import TrackOrderClient from "../track-order/TrackOrderClient";
import VedaLoader from "@/components/VedaLoader";

export const metadata: Metadata = {
  title: "Track Order - Veda Structure",
  description: "Track your temple prasad parcel and puja status.",
};

export default function TrackPage() {
  return (
    <Suspense fallback={<VedaLoader fullPage label="Loading order tracker..." />}>
      <TrackOrderClient />
    </Suspense>
  );
}
