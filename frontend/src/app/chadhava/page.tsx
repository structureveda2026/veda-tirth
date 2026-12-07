"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { CHADHAVA_OFFERINGS, ChadhavaOffering } from "@/data/chadhavaData";
import { useAccount } from "@/context/AccountContext";
import {
  MapPin,
  Flame,
  CheckCircle2,
  X,
  QrCode,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";

function ChadhavaContent() {
  const searchParams = useSearchParams();
  const { devotee, addOrder } = useAccount();

  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeOffering, setActiveOffering] = useState<ChadhavaOffering | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);

  // Step 1 Form
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Step 2 Payment
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    if (devotee) {
      setDevoteeName((prev) => prev || devotee.fullName);
      setGotra((prev) => prev || devotee.primaryGotra);
      setWhatsapp((prev) => prev || devotee.phone);
    }
  }, [devotee]);

  useEffect(() => {
    const offerParam = searchParams.get("offer");
    if (offerParam) {
      const found = CHADHAVA_OFFERINGS.find((o) => o.id === offerParam);
      if (found) {
        setActiveOffering(found);
        setCheckoutStep(1);
      }
    }
  }, [searchParams]);

  const filteredOfferings =
    selectedFilter === "all"
      ? CHADHAVA_OFFERINGS
      : CHADHAVA_OFFERINGS.filter((item) => item.destination === selectedFilter);

  const openCheckout = (offering: ChadhavaOffering) => {
    setActiveOffering(offering);
    setCheckoutStep(1);
  };

  const closeCheckout = () => {
    setActiveOffering(null);
    setCheckoutStep(1);
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim()) {
      toast.error("Please enter Devotee Name for Sankalp");
      return;
    }
    if (!gotra.trim()) {
      setGotra("Kashyap");
    }
    setCheckoutStep(2);
  };

  const handleConfirmUpiPayment = () => {
    if (!activeOffering) return;
    const generatedId = `CH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);

    addOrder({
      orderId: generatedId,
      orderType: "puja",
      templeName: activeOffering.templeName,
      templeHindi: activeOffering.hindiName,
      deityName: activeOffering.deityName || "Sacred Deity",
      templeImage: activeOffering.image,
      orderDate: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      devoteeName: devoteeName.trim(),
      devoteePhone: whatsapp.trim() || "9999999999",
      gotra: gotra.trim() || "Kashyap",
      occasion: `Sacred Chadhava: ${activeOffering.name}`,
      destinationCity: activeOffering.templeLocation || "Temple Sanctum",
      destinationPincode: "000000",
      address: "Offered at Mandir Sanctum",
      currentStatus: "Sankalp Scheduled",
      currentStatusHindi: "संकल्प निर्धारित",
      currentStepIndex: 1,
      courierName: "WhatsApp Video Darshan",
      awbNumber: generatedId,
      courierTrackingUrl: "/track-order",
      estimatedDelivery: "24-48 Hours",
      tamperSealId: `CHADHAVA-${generatedId}`,
      amount: activeOffering.price,
      items: [
        {
          name: activeOffering.name,
          hindiName: activeOffering.hindiName,
          quantity: 1,
          weight: "Sanctum Seva",
          image: activeOffering.image,
        },
      ],
    });

    toast.success("Chadhava Sankalp confirmed! Offering scheduled at the Mandir.");
    setCheckoutStep(3);
  };

  const copyUpiId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("vedatirth.seva@okaxis");
      setCopiedUpi(true);
      toast.success("UPI ID copied");
      setTimeout(() => setCopiedUpi(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#FFFFFF] text-[#111111] py-10 sm:py-12 border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#FFD21F] text-[#111111] text-[14px] leading-[20px] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
            <span>Direct Sanctum Offerings • Starting ₹101</span>
          </div>
          <h1 className="font-sans text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-bold text-[#111111] tracking-[-0.01em]">
            Mandir Chadhava
          </h1>
          <p className="text-[#555555] text-[16px] leading-[26px] max-w-2xl mx-auto">
            Offer Bilva Patra, Sindoor Chola, Ganga Deep Daan, or Shani Tel Abhishek directly at India&apos;s revered temples in your Gotra.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#FFF8DB] border-b border-[#EAEAEA] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Mandirs" },
            { id: "kashi", label: "Kashi Vishwanath" },
            { id: "ayodhya", label: "Ayodhya Dham" },
            { id: "vrindavan", label: "Vrindavan" },
            { id: "haridwar", label: "Har Ki Pauri" },
            { id: "shani-shingnapur", label: "Shani Shingnapur" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-[10px] text-[14px] font-semibold transition cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-[#FFD21F] text-[#111111] border border-[#D9A441]"
                  : "bg-[#FFFFFF] text-[#111111] border border-[#EAEAEA] hover:border-[#D9A441]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Chadhava Grid (Grouped by Mandir when All is selected) */}
      <section className="py-8 sm:py-10 flex-1 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {(selectedFilter === "all"
            ? [
                { key: "kashi", title: "Kashi Vishwanath" },
                { key: "ayodhya", title: "Ayodhya Dham" },
                { key: "vrindavan", title: "Vrindavan" },
                { key: "haridwar", title: "Har Ki Pauri, Haridwar" },
                { key: "other", title: "Other Mandirs" },
              ]
            : [{ key: selectedFilter, title: "" }]
          ).map((group) => {
            const groupItems =
              selectedFilter === "all"
                ? group.key === "other"
                  ? filteredOfferings.filter(
                      (i) => !["kashi", "ayodhya", "vrindavan", "haridwar"].includes(i.destination)
                    )
                  : filteredOfferings.filter((i) => i.destination === group.key)
                : filteredOfferings;

            if (groupItems.length === 0) return null;

            return (
              <div key={group.key} className="space-y-4">
                {group.title && (
                  <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
                    <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
                      {group.title}
                    </h2>
                    <span className="text-[14px] text-[#555555] font-medium">
                      {groupItems.length} Offerings
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {groupItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 bg-[#FFFFFF] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3">
                            <span className="inline-block bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] text-[14px] leading-[20px] font-semibold px-2.5 py-0.5 rounded-[6px]">
                              {item.deityName || item.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2">
                          <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                            {item.name}
                          </h3>
                          <div className="flex items-start gap-1.5 text-[14px] leading-[22px] font-semibold text-[#C62828]">
                            <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-1" />
                            <span>
                              {item.templeName}
                              {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                            </span>
                          </div>
                          <p className="text-[14px] leading-[22px] text-[#555555] line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 pt-3 border-t border-[#EAEAEA] space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[14px] text-[#555555]">
                            Dakshina
                          </span>
                          <span className="text-[20px] font-bold text-[#111111]">
                            ₹{item.price}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openCheckout(item)}
                          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] px-4 py-2.5 rounded-[10px] transition-colors cursor-pointer"
                        >
                          <Flame className="w-4 h-4 text-[#111111] shrink-0" />
                          <span>Arpan Karein</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ultra-Fast 2-Step Chadhava Checkout Modal */}
      {activeOffering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65  p-4">
          <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#D9A441] max-w-md w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-[#FFF8DB] px-5 py-4 text-[#111111] border-b border-[#EAEAEA] flex items-center justify-between">
              <div>
                <p className="text-[14px] text-[#111111] font-bold uppercase tracking-wider">
                  {checkoutStep === 1
                    ? "Step 1 of 2 • Devotee Sankalp"
                    : checkoutStep === 2
                    ? "Step 2 of 2 • Instant UPI Payment"
                    : "Sankalp Confirmed"}
                </p>
                <h3 className="font-sans text-lg font-bold leading-snug">
                  {activeOffering.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCheckout}
                aria-label="Close modal"
                className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Name + Gotra */}
            {checkoutStep === 1 && (
              <form onSubmit={handleProceedToPayment} className="p-5 space-y-4">
                <div className="bg-[#FFF8DB] border border-[#EAEAEA] rounded-xl p-3 flex items-center justify-between text-[14px]">
                  <div>
                    <p className="font-bold text-[#111111]">{activeOffering.templeName}</p>
                    <p className="text-[#555555]">{activeOffering.deityName}</p>
                  </div>
                  <span className="text-lg font-black text-[#111111]">
                    ₹{activeOffering.price}
                  </span>
                </div>

                <div>
                  <label className="block text-[14px] font-bold text-[#111111] mb-1">
                    Devotee Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder="Enter name for Sankalp"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] bg-white text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[14px] font-bold text-[#111111]">
                      Family Gotra
                    </label>
                    <button
                      type="button"
                      onClick={() => setGotra("Kashyap")}
                      className="text-[14px] font-bold text-[#111111] underline hover:text-[#C62828] cursor-pointer"
                    >
                      Don&apos;t know? Select Kashyap
                    </button>
                  </div>
                  <input
                    type="text"
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder="e.g. Bharadwaj, Kashyap"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] bg-white text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-bold text-[#111111] mb-1">
                    WhatsApp Number (for Darshan Video)
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] bg-white text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm rounded-[10px] cursor-pointer"
                >
                  <span>Proceed to Instant UPI (₹{activeOffering.price})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Step 2: Instant UPI QR Payment */}
            {checkoutStep === 2 && (
              <div className="p-5 space-y-4 text-center">
                <div className="bg-[#FFF8DB] border border-[#D9A441]/60 rounded-2xl p-4 space-y-3">
                  <div className="w-36 h-36 mx-auto bg-white rounded-xl border border-[#EAEAEA] flex flex-col items-center justify-center p-2 shadow-xs">
                    <QrCode className="w-24 h-24 text-[#111111]" />
                    <span className="text-[14px] font-bold text-[#C62828] mt-1">
                      Scan with GPay / PhonePe / Paytm
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <code className="text-[14px] font-bold bg-white px-3 py-1.5 rounded-lg border border-[#EAEAEA] text-[#111111]">
                      vedatirth.seva@okaxis
                    </code>
                    <button
                      type="button"
                      onClick={copyUpiId}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white border border-[#EAEAEA] text-[14px] font-bold text-[#C62828] inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUpi ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <p className="text-[14px] text-[#555555]">
                    Sankalp for <strong>{devoteeName}</strong> ({gotra || "Kashyap"} Gotra) •{" "}
                    <strong className="text-[#111111]">₹{activeOffering.price}</strong>
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                    className="min-h-[44px] px-4 rounded-xl border border-[#EAEAEA] text-[14px] font-bold text-[#555555] cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmUpiPayment}
                    className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm rounded-xl shadow-md cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>I Have Paid ₹{activeOffering.price}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {checkoutStep === 3 && (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-[8px] bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-sans text-xl font-bold text-[#111111]">
                    Chadhava Sankalp Booked!
                  </h4>
                  <p className="text-[14px] text-[#555555] mt-1">
                    Booking ID: <strong className="text-[#C62828]">{orderId}</strong>
                  </p>
                </div>
                <p className="text-[14px] text-[#555555] bg-[#FFF8DB] p-3 rounded-xl border border-[#EAEAEA]">
                  Our Mandir Acharya will perform <strong>{activeOffering.name}</strong> in the name of{" "}
                  <strong>{devoteeName}</strong> ({gotra || "Kashyap"} Gotra). You will receive darshan proof on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="w-full min-h-[44px] bg-[#C62828] text-white font-bold text-sm rounded-xl cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function ChadhavaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF]" />}>
      <ChadhavaContent />
    </Suspense>
  );
}
