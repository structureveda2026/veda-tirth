"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, Calendar, Package, Video } from "lucide-react";
import { toast } from "sonner";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";
import { EmptyState, VedaBadge, formatINR } from "@/components/page";

type OrderFilter = "all" | "puja" | "prasad" | "chadhava";

export default function AccountOrdersPage() {
  const { orders } = useAccount();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredOrders = orders.filter((order) => {
    if (filter === "all") return true;
    return order.orderType === filter;
  });

  const handleDownloadCertificate = async (order: DevoteeOrder) => {
    setDownloadingId(order.orderId);
    try {
      toast.info(`Generating Sankalp Certificate for ${order.orderId}...`);
      await downloadSankalpCertificate({
        devoteeName: order.devoteeName,
        gotra: order.gotra,
        occasion: order.occasion,
        templeName: order.templeName,
        sankalpDate: order.orderDate,
        sankalpId: order.pujaVideo?.certificateId || order.orderId,
      });
      toast.success("Sankalp Certificate downloaded!");
    } catch {
      toast.error("Failed to generate certificate. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
            My Orders &amp; Puja Videos
          </h1>
          <p className="text-sm text-[#6B5A4A]">
            Track your bookings, download Sankalp certificates, and view puja videos.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All", count: orders.length },
              { id: "puja", label: "Puja", count: orders.filter((o) => o.orderType === "puja").length },
              { id: "chadhava", label: "Chadhava", count: orders.filter((o) => o.orderType === "chadhava").length },
              { id: "prasad", label: "Prasad", count: orders.filter((o) => o.orderType === "prasad").length },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[38px] px-4 rounded-xl text-sm font-semibold border transition-colors ${
                filter === tab.id
                  ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-sm"
                  : "bg-[#FFFBF3] text-[#2A1A12] border-[#E7CCA0] hover:border-[#D9A441]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No Orders Found"
          description="You don't have any orders matching this filter yet."
          actionLabel="Explore Pujas"
          actionHref="/all-pujas"
        />
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <article
              key={order.orderId}
              className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 space-y-4 shadow-[0_4px_14px_rgba(126,15,21,0.06)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#7E0F15] tabular-nums">
                      {order.orderId}
                    </span>
                    <VedaBadge tone="gold">{order.orderType.toUpperCase()}</VedaBadge>
                    <VedaBadge tone="parchment">{order.currentStatus}</VedaBadge>
                  </div>
                  <h2 className="font-veda-serif text-lg font-bold text-[#2A1A12]">
                    {order.templeName}
                  </h2>
                  <p className="text-xs text-[#6B5A4A] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {order.orderDate} · Devotee: {order.devoteeName} ({order.gotra})
                    </span>
                  </p>
                </div>

                {typeof order.amount === "number" && (
                  <span className="text-xl font-bold text-[#7E0F15] tabular-nums">
                    {formatINR(order.amount)}
                  </span>
                )}
              </div>

              {order.items.length > 0 && (
                <div className="rounded-2xl border border-[#F1DDBB] bg-[#FFF9EF] p-3 space-y-1 text-sm">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between gap-2">
                      <span className="font-medium text-[#2A1A12]">{item.name}</span>
                      <span className="text-xs text-[#6B5A4A]">Qty: {item.quantity}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href={`/track-order?id=${encodeURIComponent(order.orderId)}`}
                  className="min-h-[40px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center"
                >
                  Track Status
                </Link>

                {order.orderType === "puja" && (
                  <button
                    type="button"
                    disabled={downloadingId === order.orderId}
                    onClick={() => handleDownloadCertificate(order)}
                    className="min-h-[40px] px-4 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {downloadingId === order.orderId ? "Generating..." : "Certificate"}
                    </span>
                  </button>
                )}

                {order.pujaVideo?.whatsappMessageUrl && (
                  <a
                    href={order.pujaVideo.whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 rounded-full border border-[#E3D3B3] bg-white hover:bg-[#FBEFD6] text-[#2A1A12] text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Video className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                    <span>View Video</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
