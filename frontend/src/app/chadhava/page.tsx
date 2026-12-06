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
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] text-white py-10 sm:py-12 border-b border-[#D4AF37]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/30 border border-[#D4AF37]/60 text-amber-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Direct Sanctum Offerings • Starting ₹101</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold">
            Sacred Mandir <span className="gold-foil-text font-black">Chadhava</span>
          </h1>
          <p className="text-amber-100/90 text-sm sm:text-base max-w-2xl mx-auto">
            Offer Bilva Patra, Sindoor Chola, Ganga Deep Daan, or Shani Tel Abhishek directly at India&apos;s revered temples in your Gotra with 2-step instant checkout.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#FAF5EB] border-b border-[#E8DFCE] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Mandirs" },
            { id: "kashi", label: "Kashi Vishwanath" },
            { id: "ayodhya", label: "Ayodhya Dham" },
            { id: "haridwar", label: "Har Ki Pauri" },
            { id: "shani-shingnapur", label: "Shani Shingnapur" },
            { id: "vrindavan", label: "Vrindavan" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-[#7A1B1B] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                  : "bg-white text-[#59443D] border border-[#E8DFCE] hover:border-[#D4AF37]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Chadhava Grid */}
      <section className="py-8 sm:py-10 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredOfferings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#E8DFCE] hover:border-[#D4AF37] shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-stone-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wide">
                        {item.deityName || item.category}
                      </p>
                      <h2 className="font-serif text-lg font-bold leading-snug">
                        {item.name}
                      </h2>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-start gap-1.5 text-xs font-semibold text-[#7A1B1B]">
                      <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" />
                      <span>
                        {item.templeName}
                        {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                      </span>
                    </div>
                    <p className="text-xs text-[#59443D] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-3 border-t border-[#FAF5EB] space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-[#786861]">
                      Offering Dakshina
                    </span>
                    <span className="text-xl font-black text-[#E65100]">
                      ₹{item.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCheckout(item)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] to-[#BF360C] hover:from-[#BF360C] hover:to-[#9F2B07] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-amber-200 shrink-0" />
                    <span>Chadhava Arpan Karein</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra-Fast 2-Step Chadhava Checkout Modal */}
      {activeOffering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4">
          <div className="bg-[#FFFDF9] rounded-2xl border-2 border-[#D4AF37] max-w-md w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#5E1212] to-[#7A1B1B] px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] text-amber-200 font-bold uppercase tracking-wider">
                  {checkoutStep === 1
                    ? "Step 1 of 2 • Devotee Sankalp"
                    : checkoutStep === 2
                    ? "Step 2 of 2 • Instant UPI Payment"
                    : "Sankalp Confirmed"}
                </p>
                <h3 className="font-serif text-lg font-bold leading-snug">
                  {activeOffering.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCheckout}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Name + Gotra */}
            {checkoutStep === 1 && (
              <form onSubmit={handleProceedToPayment} className="p-5 space-y-4">
                <div className="bg-[#FAF5EB] border border-[#E8DFCE] rounded-xl p-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-[#261612]">{activeOffering.templeName}</p>
                    <p className="text-[#786861]">{activeOffering.deityName}</p>
                  </div>
                  <span className="text-lg font-black text-[#E65100]">
                    ₹{activeOffering.price}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#261612] mb-1">
                    Devotee Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder="Enter name for Sankalp"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8DFCE] bg-white text-sm focus:outline-none focus:border-[#E65100]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-[#261612]">
                      Family Gotra
                    </label>
                    <button
                      type="button"
                      onClick={() => setGotra("Kashyap")}
                      className="text-[11px] font-bold text-[#E65100] hover:underline cursor-pointer"
                    >
                      Don&apos;t know? Select Kashyap
                    </button>
                  </div>
                  <input
                    type="text"
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder="e.g. Bharadwaj, Kashyap"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8DFCE] bg-white text-sm focus:outline-none focus:border-[#E65100]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#261612] mb-1">
                    WhatsApp Number (for Darshan Video)
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8DFCE] bg-white text-sm focus:outline-none focus:border-[#E65100]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] to-[#BF360C] text-white font-bold text-sm rounded-xl shadow-md cursor-pointer"
                >
                  <span>Proceed to Instant UPI (₹{activeOffering.price})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Step 2: Instant UPI QR Payment */}
            {checkoutStep === 2 && (
              <div className="p-5 space-y-4 text-center">
                <div className="bg-[#FAF5EB] border border-[#D4AF37]/60 rounded-2xl p-4 space-y-3">
                  <div className="w-36 h-36 mx-auto bg-white rounded-xl border border-[#E8DFCE] flex flex-col items-center justify-center p-2 shadow-xs">
                    <QrCode className="w-24 h-24 text-[#261612]" />
                    <span className="text-[10px] font-bold text-[#7A1B1B] mt-1">
                      Scan with GPay / PhonePe / Paytm
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <code className="text-xs font-bold bg-white px-3 py-1.5 rounded-lg border border-[#E8DFCE] text-[#261612]">
                      vedatirth.seva@okaxis
                    </code>
                    <button
                      type="button"
                      onClick={copyUpiId}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white border border-[#E8DFCE] text-xs font-bold text-[#7A1B1B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUpi ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#59443D]">
                    Sankalp for <strong>{devoteeName}</strong> ({gotra || "Kashyap"} Gotra) •{" "}
                    <strong className="text-[#E65100]">₹{activeOffering.price}</strong>
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                    className="min-h-[44px] px-4 rounded-xl border border-[#E8DFCE] text-xs font-bold text-[#59443D] cursor-pointer"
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
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#261612]">
                    Chadhava Sankalp Booked!
                  </h4>
                  <p className="text-xs text-[#59443D] mt-1">
                    Booking ID: <strong className="text-[#7A1B1B]">{orderId}</strong>
                  </p>
                </div>
                <p className="text-xs text-[#59443D] bg-[#FAF5EB] p-3 rounded-xl border border-[#E8DFCE]">
                  Our Mandir Acharya will perform <strong>{activeOffering.name}</strong> in the name of{" "}
                  <strong>{devoteeName}</strong> ({gotra || "Kashyap"} Gotra). You will receive darshan proof on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="w-full min-h-[44px] bg-[#7A1B1B] text-white font-bold text-sm rounded-xl cursor-pointer"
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
    <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7]" />}>
      <ChadhavaContent />
    </Suspense>
  );
}
