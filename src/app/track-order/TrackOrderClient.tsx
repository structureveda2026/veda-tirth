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
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Track Your Puja & Prasad Order"
        hindiEyebrow="॥ आर्डर एवं संकल्प ट्रैकिंग ॥"
        description="Enter your Booking / Order ID or registered mobile number to view live status."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Track Order", href: "/track-order" },
        ]}
      />

      <SectionShell className="flex-1">
        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto rounded-[16px] border border-[#E3D3B3] bg-white p-4 sm:p-5 flex flex-col sm:flex-row gap-3 mb-8"
        >
          <div className="relative flex-1">
            <label htmlFor="track-input" className="sr-only">
              Order ID or 10-digit Mobile Number
            </label>
            <Search
              className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="track-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. VT-123456) or Mobile"
              className={`${inputBaseClass} pl-10`}
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shrink-0 transition-colors"
          >
            Track Order
          </button>
        </form>

        {matchedOrder ? (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Order Header Card */}
            <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F1DDBB]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#7E0F15] tabular-nums">
                      {matchedOrder.orderId}
                    </span>
                    <VedaBadge tone="gold">{matchedOrder.orderType.toUpperCase()}</VedaBadge>
                    <VedaBadge tone="success">{matchedOrder.currentStatus}</VedaBadge>
                  </div>
                  <h2 className="font-veda-serif text-xl font-bold text-[#2A1A12] mt-1">
                    {matchedOrder.templeName}
                  </h2>
                  <p className="text-xs text-[#6B5A4A]">
                    Ordered on {matchedOrder.orderDate} · Devotee: {matchedOrder.devoteeName} (
                    {matchedOrder.gotra})
                  </p>
                </div>

                <div className="text-sm text-[#6B5A4A] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Est. {matchedOrder.estimatedDelivery}</span>
                </div>
              </div>

              {/* 4-Step Timeline */}
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {STEPS.map((s) => {
                  const completed = matchedOrder.currentStepIndex >= s.num;
                  const active = matchedOrder.currentStepIndex === s.num;
                  return (
                    <li
                      key={s.num}
                      className={`p-3.5 rounded-[12px] border ${
                        active
                          ? "border-[#7E0F15] bg-[#FBEFD6]"
                          : completed
                          ? "border-[#B8893A] bg-[#FFF9EF]"
                          : "border-[#F1DDBB] bg-white opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-[#7E0F15]">
                        {completed ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <span>Step {s.num}</span>
                        )}
                      </div>
                      <p className="font-veda-serif text-sm font-bold text-[#2A1A12] mt-1">
                        {s.title}
                      </p>
                      <p className="text-xs text-[#6B5A4A] mt-0.5">{s.desc}</p>
                    </li>
                  );
                })}
              </ol>

              {/* Delivery / Courier Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#F1DDBB] text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#6B5A4A]">Destination</p>
                    <p className="font-medium text-[#2A1A12]">{matchedOrder.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#6B5A4A]">Dispatch / Courier</p>
                    <p className="font-medium text-[#2A1A12]">
                      {matchedOrder.courierName} (Ref: {matchedOrder.awbNumber})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Bar */}
            <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FBEFD6] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#2A1A12]">
                Need an update on your puja video or parcel?
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 rounded-full bg-[#7E0F15] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                  className="min-h-[40px] px-4 rounded-full border border-[#E3D3B3] bg-white text-[#7E0F15] text-xs font-semibold inline-flex items-center gap-1.5"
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
