"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Flame, MapPin, Package, Users } from "lucide-react";
import { toast } from "sonner";
import { useAccount } from "@/context/AccountContext";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";
import { VedaBadge, formatINR, cardBase } from "@/components/page";

export default function AccountOverviewPage() {
  const { devotee, familyMembers, addresses, orders } = useAccount();

  const totalPujas = orders.filter((o) => o.orderType === "puja").length;
  const totalPrasads = orders.filter((o) => o.orderType === "prasad").length;
  const recentOrders = orders.slice(0, 3);

  const handleDownloadSampleCertificate = async () => {
    try {
      toast.info("Generating Sankalp Certificate...");
      await downloadSankalpCertificate({
        devoteeName: devotee?.fullName || "Vedic Devotee",
        gotra: devotee?.primaryGotra || "Kashyap",
        occasion: "Samastha Parivar Arogya, Shanti & Kalyan",
        familyMembers: familyMembers.map((m) => m.name).join(", "),
        templeName: "Shri Kashi Vishwanath Jyotirlinga Dham",
        sankalpDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        sankalpId: "VT-SANKALP-99210",
      });
      toast.success("Sankalp Certificate downloaded!");
    } catch {
      toast.error("Failed to generate certificate. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Greeting & Profile Summary */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#7E0F15] to-[#4A070B] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C46D]">My Dashboard</p>
          <h1 className="font-veda-serif text-2xl md:text-3xl font-bold mt-0.5">
            Namaste, {devotee?.fullName || "Devotee"}
          </h1>
          <p className="text-sm text-white/80 mt-1">
            Gotra: <strong className="text-white">{devotee?.primaryGotra || "Not set"}</strong> ·
            Phone: <strong className="text-white tabular-nums">{devotee?.phone || "—"}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadSampleCertificate}
          className="shrink-0 min-h-[44px] px-4 rounded-full bg-[#D9A441] hover:bg-[#E6B455] text-[#3A0609] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>Sankalp Certificate</span>
        </button>
      </section>

      {/* Quick Stats / Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/account/orders" className={`${cardBase} p-5 flex items-center justify-between gap-3 group`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15]">
              <Package className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#6B5A4A]">Orders &amp; Pujas</p>
              <p className="font-veda-serif text-xl font-bold text-[#2A1A12] tabular-nums">
                {orders.length} <span className="text-sm font-sans font-medium text-[#6B5A4A]">({totalPujas} pujas · {totalPrasads} prasad)</span>
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
        </Link>

        <Link href="/account/family-gotra" className={`${cardBase} p-5 flex items-center justify-between gap-3 group`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15]">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#6B5A4A]">Family &amp; Gotra</p>
              <p className="font-veda-serif text-xl font-bold text-[#2A1A12] tabular-nums">
                {familyMembers.length} Members
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
        </Link>

        <Link href="/account/addresses" className={`${cardBase} p-5 flex items-center justify-between gap-3 group`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15]">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#6B5A4A]">Saved Addresses</p>
              <p className="font-veda-serif text-xl font-bold text-[#2A1A12] tabular-nums">
                {addresses.length} Addresses
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
        </Link>
      </div>

      {/* Recent Orders */}
      <section className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">Recent Orders</h2>
          <Link href="/account/orders" className="text-sm font-semibold text-[#7E0F15] hover:underline">
            View all →
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-6 text-center space-y-3">
            <Flame className="w-8 h-8 text-[#9A6B16] mx-auto" aria-hidden="true" />
            <p className="text-sm text-[#6B5A4A]">You haven&apos;t placed any puja or prasad order yet.</p>
            <Link
              href="/all-pujas"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] text-white text-sm font-semibold"
            >
              Book a Puja
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.orderId}
                className="rounded-lg border border-[#F1DDBB] bg-[#FFF6E6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#7E0F15] tabular-nums">{order.orderId}</span>
                    <VedaBadge tone="gold">{order.orderType.toUpperCase()}</VedaBadge>
                    <VedaBadge tone="parchment">{order.currentStatus}</VedaBadge>
                  </div>
                  <p className="font-veda-serif text-base font-bold text-[#2A1A12] mt-1 truncate">
                    {order.templeName}
                  </p>
                  <p className="text-xs text-[#6B5A4A]">{order.orderDate}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {typeof order.amount === "number" && (
                    <span className="font-bold text-[#7E0F15] tabular-nums">
                      {formatINR(order.amount)}
                    </span>
                  )}
                  <Link
                    href={`/track-order?id=${encodeURIComponent(order.orderId)}`}
                    className="min-h-[40px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold inline-flex items-center"
                  >
                    Track
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
