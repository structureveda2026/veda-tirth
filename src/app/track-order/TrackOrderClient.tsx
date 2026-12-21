"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Search,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PageHero,
  SectionShell,
  EmptyState,
  VedaBadge,
  inputBaseClass,
} from "@/components/page";

const STEPS = [
  { num: 1, title: "Request / Order Received", desc: "Sankalp or prasad order logged at seva desk." },
  { num: 2, title: "Sanctum Consecration", desc: "Performed by temple Acharyas in your Gotra." },
  { num: 3, title: "Video / Courier Dispatched", desc: "WhatsApp video shared or express parcel shipped." },
  { num: 4, title: "Completed / Delivered", desc: "Prasad delivered or ritual completed." },
];

export default function TrackOrderClient() {
  const searchParams = useSearchParams();
  const { activeOrder } = useCart();
  const { orders } = useAccount();

  const initialQuery = searchParams.get("id") || searchParams.get("orderId") || "";
  const [query, setQuery] = useState(initialQuery);
  const [matchedOrder, setMatchedOrder] = useState<DevoteeOrder | null>(null);
  const [searched, setSearched] = useState(false);

  const findOrder = (q: string) => {
    const clean = q.trim().toLowerCase();
    if (!clean) {
      setMatchedOrder(null);
      setSearched(false);
      return;
    }

    const fromAccount = orders.find(
      (o) =>
        o.orderId.toLowerCase() === clean ||
        o.devoteePhone.replace(/\D/g, "").endsWith(clean.replace(/\D/g, ""))
    );

    if (fromAccount) {
      setMatchedOrder(fromAccount);
      setSearched(true);
      return;
    }

    if (activeOrder && activeOrder.orderId.toLowerCase() === clean) {
      setMatchedOrder({
        orderId: activeOrder.orderId,
        orderType: "prasad",
        templeName: activeOrder.items[0]?.product.templeName || "VedaTirth Mandir",
        templeHindi: "",
        deityName: "Sacred Prasad",
        orderDate: new Date(activeOrder.date).toLocaleDateString("en-IN"),
        devoteeName: activeOrder.sankalp.devoteeName,
        devoteePhone: activeOrder.sankalp.phone || "",
        gotra: activeOrder.sankalp.gotra || "Kashyap",
        occasion: activeOrder.sankalp.occasion || "Prasad Delivery",
        destinationCity: activeOrder.city,
        destinationPincode: activeOrder.pincode,
        address: activeOrder.address || activeOrder.city,
        currentStatus: "Order Placed",
        currentStatusHindi: "आर्डर प्राप्त",
        currentStepIndex: activeOrder.statusStep || 1,
        courierName: "Express Sacred Dispatch",
        awbNumber: activeOrder.orderId,
        courierTrackingUrl: "/track-order",
        estimatedDelivery: "3–5 Business Days",
        tamperSealId: `SEAL-${activeOrder.orderId}`,
        amount: activeOrder.total,
        items: activeOrder.items.map((i) => ({
          name: i.product.name,
          hindiName: i.product.hindiName,
          quantity: i.quantity,
          weight: i.product.packageWeight,
          image: i.product.images[0],
        })),
      });
      setSearched(true);
      return;
    }

    setMatchedOrder(null);
    setSearched(true);
  };

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      findOrder(initialQuery);
    } else if (orders.length > 0) {
      setMatchedOrder(orders[0]);
      setQuery(orders[0].orderId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery, orders.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    findOrder(query);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Track Your Order"
        description="Know the status of your booking, Sankalp video, and prasad delivery."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Track Order", href: "/track-order" },
        ]}
        imageSrc="/hero_kashi_ghat_sunset.jpg"
        imageAlt="Kashi ghat temples at golden sunset"
      />

      <SectionShell className="flex-1">
        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-4 sm:p-5 flex flex-col sm:flex-row gap-3 mb-8 shadow-[0_6px_20px_rgba(126,15,21,0.06)]"
        >
          <div className="relative flex-1">
            <label htmlFor="track-input" className="sr-only">
              Order ID or 10-digit Mobile Number
            </label>
            <Search
              className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="track-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Booking ID (e.g. VT-123456) or Mobile"
              className={`${inputBaseClass} pl-10 bg-[#FFFDF8]`}
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shrink-0 shadow-[0_4px_12px_rgba(126,15,21,0.22)] transition-colors"
          >
            Track Order
          </button>
        </form>

        {matchedOrder ? (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Order Header + Progress Timeline Card */}
            <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-7 space-y-6 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFE0C4]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-veda-serif text-base sm:text-lg font-bold text-[#7E0F15] tabular-nums">
                      Booking ID: {matchedOrder.orderId}
                    </span>
                    <VedaBadge tone="gold">{matchedOrder.orderType.toUpperCase()}</VedaBadge>
                    <VedaBadge tone="success">{matchedOrder.currentStatus}</VedaBadge>
                  </div>
                  <p className="text-xs text-[#6B5A4A] mt-1">
                    Ordered on {matchedOrder.orderDate} · Devotee: {matchedOrder.devoteeName} ({matchedOrder.gotra})
                  </p>
                </div>

                <div className="text-sm font-semibold text-[#5A4634] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Est. {matchedOrder.estimatedDelivery}</span>
                </div>
              </div>

              {/* 4-Step Connected Timeline */}
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STEPS.map((s) => {
                  const completed = matchedOrder.currentStepIndex >= s.num;
                  const active = matchedOrder.currentStepIndex === s.num;
                  return (
                    <li
                      key={s.num}
                      className={`p-4 rounded-xl border transition-colors ${
                        active
                          ? "border-[#7E0F15] bg-[#FCECD2]"
                          : completed
                          ? "border-[#D9A441] bg-[#FFF8EB]"
                          : "border-[#EFE0C4] bg-[#FFFDF8] opacity-70"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            completed || active
                              ? "bg-[#7E0F15] text-white"
                              : "bg-[#FBEFD6] text-[#6B5A4A] border border-[#E3CCA6]"
                          }`}
                        >
                          {completed ? <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> : s.num}
                        </span>
                        <span className="font-veda-serif text-sm font-bold text-[#2A1A12]">
                          {s.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#5A4634] mt-2 leading-snug">{s.desc}</p>
                    </li>
                  );
                })}
              </ol>

              {/* Order Details + Courier Card */}
              <div className="rounded-xl border border-[#EFE0C4] bg-[#FFF8EB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={matchedOrder.templeImage || "/temple_kashi_home.jpg"}
                    alt={matchedOrder.templeName}
                    className="w-20 h-16 rounded-lg object-cover border border-[#EBD7B0] shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] truncate">
                      {matchedOrder.templeName}
                    </h2>
                    <p className="text-xs text-[#5A4634] mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#7E0F15] shrink-0" aria-hidden="true" />
                      <span className="truncate">{matchedOrder.address}</span>
                    </p>
                    <p className="text-xs text-[#5A4634] mt-0.5 flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#7E0F15] shrink-0" aria-hidden="true" />
                      <span>{matchedOrder.courierName} (Ref: {matchedOrder.awbNumber})</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Help Card */}
            <div className="rounded-2xl border border-[#EBD1A7] bg-gradient-to-r from-[#FCECD2] to-[#F8E0BA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Need Help?</h3>
                <p className="text-sm text-[#3A2A1E]">
                  Contact our support team for any queries on your puja video or parcel.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                  className="min-h-[42px] px-5 rounded-full border border-[#7E0F15]/35 bg-[#FFF9EF] hover:bg-white text-[#7E0F15] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        ) : searched ? (
          <EmptyState
            icon={Package}
            title="Order Not Found"
            description="We could not find an order matching that ID or mobile number on this device. Contact our WhatsApp seva desk for instant help."
            actionLabel="Contact Support"
            actionHref="/support"
          />
        ) : (
          <EmptyState
            icon={Search}
            title="Enter Your Order ID Above"
            description="Use the Booking ID (e.g. VT-123456) sent to your WhatsApp or email."
          />
        )}
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
