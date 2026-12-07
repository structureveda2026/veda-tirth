"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";
import { toast } from "sonner";
import {
  Package,
  Flame,
  Truck,
  Award,
  Video,
  Play,
  Calendar,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import {
  DiyaIcon,
  KalashIcon,
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
} from "@/components/icons/VedicIcons";

type OrderFilter = "all" | "puja" | "prasad";

export default function AccountOrdersPage() {
  const { orders } = useAccount();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    if (filter === "puja") return order.orderType === "puja";
    if (filter === "prasad") return order.orderType === "prasad";
    return true;
  });

  const handleDownloadCertificate = async (order: DevoteeOrder) => {
    setDownloadingId(order.orderId);
    try {
      toast.info(`Generating Gold-Foil Sankalp Patra for ${order.orderId}...`);
      await downloadSankalpCertificate({
        devoteeName: order.devoteeName,
        gotra: order.gotra,
        occasion: order.occasion,
        templeName: order.templeName,
        sankalpDate: order.orderDate,
        sankalpId: order.pujaVideo?.certificateId || order.orderId,
      });
      toast.success("॥ पावन आशीर्वाद पत्र ॥ Gold-Foil Certificate downloaded!");
    } catch {
      toast.error("Failed to generate certificate. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  const getTempleIcon = (templeName: string) => {
    if (templeName.toLowerCase().includes("kashi") || templeName.toLowerCase().includes("shiva")) {
      return <TrishulIcon className="w-4 h-4 text-[#C62828]" />;
    }
    if (templeName.toLowerCase().includes("ram") || templeName.toLowerCase().includes("ayodhya")) {
      return <BowArrowIcon className="w-4 h-4 text-[#B33925]" />;
    }
    if (templeName.toLowerCase().includes("bihari") || templeName.toLowerCase().includes("vrindavan")) {
      return <PeacockFeatherIcon className="w-4 h-4 text-emerald-700" />;
    }
    return <KalashIcon className="w-4 h-4 text-[#555555]" />;
  };

  const getStatusBadge = (status: string, stepIndex: number) => {
    if (stepIndex === 4 || status.toLowerCase().includes("delivered")) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-[14px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
          Delivered to Home Altar • पावन आगमन
        </span>
      );
    }
    if (stepIndex === 3 || status.toLowerCase().includes("transit")) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-[14px] font-bold bg-[#FFF8DB] text-[#111111] border border-[#EAEAEA] whitespace-nowrap">
          <Truck className="w-3.5 h-3.5 text-[#555555]" />
          In Express Transit • कूरियर परिवहन में
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-[14px] font-bold bg-[#FFF8DB] text-[#111111] border border-[#EAEAEA] whitespace-nowrap">
        <Flame className="w-3.5 h-3.5 text-[#555555]" />
        Sanctum Consecrated • अभिमंत्रित
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Filter Bar */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold font-sans text-[#111111]">
              Past Orders & Sanctum Video Proofs • आदेश एवं वीडियो ({orders.length})
            </h2>
            <p className="text-[14px] text-[#555555] mt-0.5">
              Review your consecrated Puja bookings, track temple Prasad parcels, watch personalized 1080p ritual chanting videos, and download Gold-Foil certificates.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA] self-stretch sm:self-auto justify-center">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-[14px] font-bold transition-all whitespace-nowrap ${
                filter === "all"
                  ? "bg-[#C62828] text-[#111111] shadow-sm"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => setFilter("puja")}
              className={`px-3 py-1.5 rounded-lg text-[14px] font-bold transition-all whitespace-nowrap ${
                filter === "puja"
                  ? "bg-[#C62828] text-[#111111] shadow-sm"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              Vedic Pujas ({orders.filter((o) => o.orderType === "puja").length})
            </button>
            <button
              onClick={() => setFilter("prasad")}
              className={`px-3 py-1.5 rounded-lg text-[14px] font-bold transition-all whitespace-nowrap ${
                filter === "prasad"
                  ? "bg-[#C62828] text-[#111111] shadow-sm"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              Prasad ({orders.filter((o) => o.orderType === "prasad").length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. Orders Cards List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const isVideoOpen = expandedVideoId === order.orderId;

          return (
            <div
              key={order.orderId}
              className="rounded-2xl bg-white border border-[#D9A441]/50 shadow-sm overflow-hidden transition-all hover:border-[#D9A441] hover:shadow-md"
            >
              {/* Order Card Header */}
              <div className="bg-gradient-to-r from-[#FAF6ED] via-[#FFFFFF] to-[#FAF6ED] p-4 sm:p-5 border-b border-[#EAEAEA]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="w-8 h-8 rounded-lg bg-[#FFF8DB] flex items-center justify-center shrink-0">
                      {getTempleIcon(order.templeName)}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-mono font-bold text-[#111111] bg-white px-2 py-0.5 rounded border border-[#EAEAEA]">
                          {order.orderId}
                        </span>
                        <span className="text-[14px] font-semibold text-[#C62828]">
                          {order.templeName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[14px] text-[#555555] mt-0.5">
                        <Calendar className="w-3 h-3 text-[#555555]" />
                        <span>Consecrated: {order.orderDate}</span>
                        <span>•</span>
                        <span>Dham: {order.deityName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {getStatusBadge(order.currentStatus, order.currentStepIndex)}
                  </div>
                </div>
              </div>

              {/* Order Card Content */}
              <div className="p-4 sm:p-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Left Column: Items & Devotee Recitation */}
                  <div className="md:col-span-2 space-y-3">
                    {/* Items List */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#FFF8DB] flex items-center justify-center text-[#111111] shrink-0 font-sans font-bold text-sm">
                            {order.orderType === "puja" ? "🪷" : "🪔"}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-[14px] sm:text-sm font-bold text-[#111111] truncate">
                                {item.name}
                              </h4>
                              <span className="text-[14px] font-semibold text-[#C62828] shrink-0">
                                Qty: {item.quantity}
                              </span>
                            </div>
                            <p className="text-[14px] text-[#555555] truncate">
                              {item.hindiName} • {item.weight}
                            </p>
                            {item.shelfLife && (
                              <p className="text-[14px] text-emerald-700 mt-0.5">
                                ✓ Shelf-life: {item.shelfLife}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Devotee Gotra & Recitation Box */}
                    <div className="p-2.5 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#111111]">
                      <div className="flex items-center gap-1.5 font-bold text-[#C62828]">
                        <Flame className="w-3.5 h-3.5 text-[#555555]" />
                        <span>Sanctum Recitation: {order.devoteeName}</span>
                      </div>
                      <p className="text-[14px] text-[#555555] mt-0.5">
                        Gotra: <strong>{order.gotra}</strong> • Sankalp: <em>{order.occasion}</em>
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Courier & Dispatch Details */}
                  <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#EAEAEA] pt-3 md:pt-0 md:pl-4 space-y-3">
                    <div>
                      <span className="text-[14px] font-bold text-[#555555] uppercase tracking-wider block">
                        Courier & Tamper-Proof Seal
                      </span>
                      <p className="text-[14px] font-semibold text-[#111111] mt-1">
                        {order.courierName}
                      </p>
                      <p className="text-[14px] text-[#555555] font-mono mt-0.5">
                        AWB: {order.awbNumber}
                      </p>
                      <p className="text-[14px] text-[#555555] mt-1">
                        Seal ID: <strong className="font-mono text-[#C62828]">{order.tamperSealId}</strong>
                      </p>
                      <p className="text-[14px] font-bold text-emerald-800 mt-1.5">
                        ETA: {order.estimatedDelivery}
                      </p>
                    </div>

                    <div className="pt-2 text-[14px] text-[#555555]">
                      <span>Delivery: {order.destinationCity} ({order.destinationPincode})</span>
                    </div>
                  </div>
                </div>

                {/* Zero-Modal Inline Video Proof Accordion */}
                {isVideoOpen && order.pujaVideo && (
                  <div className="mt-4 p-4 rounded-xl bg-[#240606] text-[#111111] border border-[#D9A441]/60 shadow-inner space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#EAEAEA]">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-[#D9A441]" />
                        <h4 className="text-[14px] sm:text-sm font-bold font-sans text-[#111111]">
                          1080p Sanctum Puja Video Darshan • गर्भगृह दर्शन प्रमाण
                        </h4>
                      </div>
                      <span className="text-[14px] font-mono bg-amber-950 px-2 py-0.5 rounded text-[#111111] border border-[#EAEAEA]">
                        {order.pujaVideo.duration} • {order.pujaVideo.resolution}
                      </span>
                    </div>

                    {/* Sankalp Quote Chanted */}
                    <div className="p-3 rounded-lg bg-black/40 border border-[#EAEAEA] font-sans text-[14px] sm:text-sm text-[#111111] leading-relaxed text-center">
                      {order.pujaVideo.sankalpQuote}
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
                      <div className="text-[14px] text-[#111111]">
                        <span>Chanted by: </span>
                        <strong>{order.pujaVideo.acharyaName}</strong>
                      </div>

                      <a
                        href={order.pujaVideo.whatsappMessageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[14px] font-bold transition-all shadow whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Request Video Proof on WhatsApp (HD)</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Action Buttons Row (Single line, whitespace-nowrap) */}
                <div className="mt-4 pt-3.5 border-t border-[#EAEAEA] flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* 1. Track Order Button */}
                    <Link
                      href={`/track-order?id=${order.orderId}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-[#111111] hover:opacity-95 text-[14px] font-bold shadow-sm transition-all whitespace-nowrap"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span className="whitespace-nowrap">Track Parcel (ट्रैकिंग)</span>
                    </Link>

                    {/* 2. Video Proof Button if Puja Order */}
                    {order.pujaVideo?.available && (
                      <button
                        onClick={() =>
                          setExpandedVideoId(isVideoOpen ? null : order.orderId)
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[14px] font-bold border transition-all whitespace-nowrap ${
                          isVideoOpen
                            ? "bg-[#FFF8DB] text-[#C62828] border-[#D9A441]"
                            : "bg-white text-[#555555] hover:bg-[#FFF8DB] border-[#EAEAEA] hover:border-[#EAEAEA]"
                        }`}
                      >
                        <Video className="w-3.5 h-3.5 text-[#B33925]" />
                        <span className="whitespace-nowrap">
                          {isVideoOpen ? "Hide Video Proof" : "Watch Video Proof (पूजा वीडियो)"}
                        </span>
                        {isVideoOpen ? (
                          <ChevronUp className="w-3 h-3 ml-0.5" />
                        ) : (
                          <ChevronDown className="w-3 h-3 ml-0.5" />
                        )}
                      </button>
                    )}

                    {/* 3. Gold-Foil Sankalp Certificate Download */}
                    <button
                      onClick={() => handleDownloadCertificate(order)}
                      disabled={downloadingId === order.orderId}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border border-[#D9A441] hover:shadow-sm text-[14px] font-bold transition-all whitespace-nowrap disabled:opacity-50"
                      title="Download authentic Gold-Foil Sankalp Certificate PNG"
                    >
                      <Award className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span className="whitespace-nowrap">
                        {downloadingId === order.orderId
                          ? "Generating..."
                          : "Download Sankalp Patra (आशीर्वाद पत्र)"}
                      </span>
                    </button>
                  </div>

                  {/* 4. Reorder / Book Again */}
                  <Link
                    href={order.orderType === "puja" ? "/puja-booking" : "/prasad"}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#C62828] hover:underline whitespace-nowrap ml-auto"
                  >
                    <span>{order.orderType === "puja" ? "Book Puja Again" : "Reorder Prasad"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="py-12 px-4 rounded-2xl bg-white border border-[#EAEAEA] text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-[8px] bg-[#FFF8DB] text-[#C62828] flex items-center justify-center">
              <Package className="w-6 h-6 text-[#555555]" />
            </div>
            <h3 className="text-sm font-bold text-[#111111]">
              No bookings found in this category
            </h3>
            <p className="text-[14px] text-[#555555] max-w-sm mx-auto">
              Explore our sacred temple catalogue to order sanctified Mahaprasad or book a remote live Vedic puja at holy dhams.
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <Link
                href="/prasad"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-[#111111] text-[14px] font-bold whitespace-nowrap shadow-sm"
              >
                Explore Temple Prasad
              </Link>
              <Link
                href="/all-pujas"
                className="px-4 py-2 rounded-xl bg-white border border-[#EAEAEA] text-[#555555] text-[14px] font-semibold whitespace-nowrap hover:bg-[#FFFFFF]"
              >
                Book Live Vedic Puja
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
