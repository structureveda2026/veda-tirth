"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import TrackOrderModal from "@/components/TrackOrderModal";
import CheckoutModal from "@/components/CheckoutModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import MobileStickyBar from "@/components/MobileStickyBar";
import { ACTIVE_PUJAS, PujaPreviewItem } from "@/data/tirthData";
import {
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  ShieldCheck,
  User,
  Users,
  Heart,
  Phone,
  ArrowRight,
  Package,
  Award,
  Check,
  Flame,
  Star,
  ChevronRight,
  SunMedium,
} from "lucide-react";
import {
  BowArrowIcon,
  TrishulIcon,
  PeacockFeatherIcon,
  DiyaIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const pujaParam = searchParams.get("puja");
  const modeParam = searchParams.get("mode");

  const [selectedPujaIndex, setSelectedPujaIndex] = useState(0);

  useEffect(() => {
    if (pujaParam) {
      const idx = ACTIVE_PUJAS.findIndex((p) => p.id === pujaParam);
      if (idx !== -1) {
        setSelectedPujaIndex(idx);
      }
    }
  }, [pujaParam]);

  const currentPuja = ACTIVE_PUJAS[selectedPujaIndex] || ACTIVE_PUJAS[0];

  const [pujaMode, setPujaMode] = useState<"online" | "in-person">("online");

  useEffect(() => {
    if (modeParam === "online" || modeParam === "in-person") {
      setPujaMode(modeParam);
    }
  }, [modeParam]);

  const [attendeesCount, setAttendeesCount] = useState("2 Devotees (दंपति दर्शन)");
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("Kashyap");
  const [phone, setPhone] = useState("");
  const [familyMembers, setFamilyMembers] = useState("");
  const [preferredDate, setPreferredDate] = useState("2026-11-01");
  const [muhurat, setMuhurat] = useState("Morning Mangala Aarti (प्रातः मंगला मुहूर्त 06:00 - 08:30 AM)");
  const [sankalpPurpose, setSankalpPurpose] = useState("Family Wellbeing & Peace (पारिवारिक सुख-शांति)");
  const [isSuccess, setIsSuccess] = useState(false);
  const [sankalpId, setSankalpId] = useState("");

  const commonGotras = ["Kashyap", "Bhardwaj", "Vashishta", "Shandilya", "Garg", "Gautama", "Parashar", "Kashyapa (Unknown)"];

  const onlinePrice = currentPuja.onlinePrice || currentPuja.startingPrice || 2100;
  const inPersonPrice =
    currentPuja.inPersonPrice || Math.round((currentPuja.startingPrice || 2100) * 1.6);
  const activePrice = pujaMode === "online" ? onlinePrice : inPersonPrice;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim()) return;

    const prefix = pujaMode === "online" ? "ON" : "IP";
    const generatedId = `TS-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setSankalpId(generatedId);
    setIsSuccess(true);
  };

  const getDhamIcon = (dest: string) => {
    if (dest === "kashi") return <TrishulIcon className="w-5 h-5 text-amber-400" />;
    if (dest === "ayodhya") return <BowArrowIcon className="w-5 h-5 text-amber-400" />;
    return <PeacockFeatherIcon className="w-5 h-5 text-amber-400" />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF7]">
      <Navbar />

      {/* Hero Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#581010] text-white pt-8 pb-10 border-b-2 border-[#D4AF37] relative overflow-hidden"
      >
        {/* Subtle Mandala Watermark */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-[#D4AF37]/50 text-amber-200 text-xs font-bold uppercase tracking-widest shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Verified Vedic Temple Sankalp Seva • 100% Mandir Authenticated</span>
              </div>

              <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-100 tracking-tight leading-tight">
                {currentPuja.title}
              </h1>

              <p className="text-amber-200/90 text-sm sm:text-base flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                {currentPuja.temple}
              </p>
            </div>

            {/* Puja Switcher Pills */}
            <div className="overflow-x-auto no-scrollbar bg-amber-950/60 p-1.5 sm:p-2 rounded-2xl border border-[#D4AF37]/40 flex flex-nowrap sm:flex-row gap-1.5 sm:gap-2 max-w-full">
              {ACTIVE_PUJAS.map((puja, idx) => (
                <button
                  key={puja.id}
                  onClick={() => {
                    setSelectedPujaIndex(idx);
                    setIsSuccess(false);
                  }}
                  className={`px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 sm:gap-2 cursor-pointer flex-shrink-0 whitespace-nowrap ${
                    selectedPujaIndex === idx
                      ? "bg-[#D4AF37] text-[#480D0D] shadow-md scale-102"
                      : "text-amber-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {getDhamIcon(puja.destination)}
                  <span className="truncate">{puja.destination === "ayodhya" ? "Ayodhya Ram Lalla" : puja.destination === "kashi" ? "Kashi Vishwanath" : "Vrindavan"}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Two-Column Booking Experience */}
      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 pb-24 lg:pb-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 Cols): The Complete Dedicated Puja Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-[#FFFDF9] rounded-3xl border-2 border-[#D4AF37]/60 shadow-xl overflow-hidden"
          >
            {/* Form Header Title */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-[#7A1B1B]/10 via-amber-50 to-[#7A1B1B]/10 border-b border-amber-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#E65100] uppercase tracking-wider block">
                  Vedic Booking Registry
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                  Devotee Sankalp & Puja Details
                </h2>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                ⚡ Instant Confirmation
              </span>
            </div>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success-box"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-6 sm:p-10 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center ring-8 ring-emerald-50">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#E65100] uppercase tracking-wider bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200">
                      {pujaMode === "online" ? "Online Puja Confirmed (ऑनलाइन संकल्प सफल)" : "Temple Visit Confirmed (मंदिर दर्शन पंजीकरण सफल)"}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
                      {pujaMode === "online" ? "Har Har Mahadev! Online Puja Sankalp Booked" : "Ayushman Bhava! Temple Visit Puja Confirmed"}
                    </h3>
                    <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
                      {pujaMode === "online"
                        ? `Pandit ji will recite the sacred Vedic Sankalp for ${devoteeName} (Gotra: ${gotra}) on ${preferredDate}. High-definition video recording link and consecrated prasad box will be dispatched.`
                        : `Your dedicated Pandit Ji will receive ${devoteeName} (${attendeesCount}) at ${currentPuja.temple} on ${preferredDate}. Complete darshan guidance and priest contact details sent to ${phone}.`}
                    </p>
                  </div>

                  {/* Devotee Consecrated Receipt Card */}
                  <div className="bg-[#FAF5EB] p-5 sm:p-6 rounded-2xl border-2 border-[#D4AF37]/60 text-left space-y-3.5 max-w-lg mx-auto shadow-md">
                    <div className="flex justify-between items-center border-b border-amber-200/80 pb-2.5 text-xs">
                      <span className="text-stone-500 font-medium">Sankalp Reference ID</span>
                      <span className="font-mono font-bold text-[#7A1B1B] text-base">{sankalpId}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-amber-200/80 pb-2.5 text-xs">
                      <span className="text-stone-500 font-medium">Puja Mode</span>
                      <span className="font-bold text-[#7A1B1B] text-sm">
                        {pujaMode === "online" ? "🌐 Online Live Video Sankalp" : "🏛️ In-Person Temple Visit"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b border-amber-200/80 pb-2.5 text-xs">
                      <span className="text-stone-500 font-medium">Devotee & Gotra</span>
                      <span className="font-bold text-stone-800 text-sm">
                        {devoteeName} ({gotra})
                      </span>
                    </div>
                    {pujaMode === "in-person" && (
                      <div className="flex justify-between items-center border-b border-amber-200/80 pb-2.5 text-xs">
                        <span className="text-stone-500 font-medium">Attending Devotees</span>
                        <span className="font-bold text-[#7A1B1B] text-sm">{attendeesCount}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center border-b border-amber-200/80 pb-2.5 text-xs">
                      <span className="text-stone-500 font-medium">Scheduled Date & Time</span>
                      <span className="font-bold text-stone-800 text-sm">{preferredDate} • {muhurat.split("(")[0]}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pt-1">
                      <span className="text-stone-500 font-medium">Total Seva Dakshina</span>
                      <span className="font-black text-[#E65100] text-xl">₹{activePrice}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="w-full px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#E65100] to-[#FF6F00] text-white font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition cursor-pointer"
                    >
                      Book Another Puja (अन्य पूजा बुक करें)
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleBooking}
                  className="p-5 sm:p-7 space-y-6"
                >
                  {/* Puja Mode Selector: Online vs In-Person */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                        Choose Puja Mode (पूजा का माध्यम चुनें) *
                      </label>
                      <span className="text-[11px] text-[#7A1B1B] font-bold bg-amber-100/90 px-3 py-1 rounded-md border border-amber-300">
                        Online Video vs Dham Darshan
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Mode 1: Online */}
                      <div
                        onClick={() => setPujaMode("online")}
                        className={`p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                          pujaMode === "online"
                            ? "border-[#E65100] bg-orange-50/95 shadow-md ring-2 ring-[#E65100]/25"
                            : "border-stone-200 bg-white hover:border-amber-300 hover:bg-stone-50/50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#E65100]">
                            <Video className="w-4 h-4" /> Online Puja (दूरस्थ संकल्प)
                          </span>
                          <span className="text-lg font-black text-[#E65100]">₹{onlinePrice}</span>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed mb-3">
                          Pandit ji chants Sankalp with your family Name & Gotra. Live WhatsApp video darshan & home-delivered consecrated prasad.
                        </p>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-600">
                          <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">✓ Live Video Link</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">✓ Home Delivery Prasad</span>
                        </div>
                      </div>

                      {/* Mode 2: In-Person */}
                      <div
                        onClick={() => setPujaMode("in-person")}
                        className={`p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                          pujaMode === "in-person"
                            ? "border-[#7A1B1B] bg-amber-50/95 shadow-md ring-2 ring-[#7A1B1B]/25"
                            : "border-stone-200 bg-white hover:border-amber-300 hover:bg-stone-50/50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1B1B]">
                            <ShieldCheck className="w-4 h-4 text-[#7A1B1B]" /> In-Person Temple Visit (धाम दर्शन)
                          </span>
                          <span className="text-lg font-black text-[#7A1B1B]">₹{inPersonPrice}</span>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed mb-3">
                          Visit {currentPuja.temple} in person with dedicated personal Pandit Ji guidance, priority sanctum darshan & in-hand prasad thali.
                        </p>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-600">
                          <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ Dedicated Priest</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ VIP Darshan</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ In-Hand Thali</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-[#E65100]" />
                        Primary Devotee Name (मुख्य यजमान का नाम) *
                      </label>
                      <input
                        type="text"
                        required
                        value={devoteeName}
                        onChange={(e) => setDevoteeName(e.target.value)}
                        placeholder="e.g. Ramesh Chandra Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Gotra (गोत्र) *
                      </label>
                      <input
                        type="text"
                        required
                        value={gotra}
                        onChange={(e) => setGotra(e.target.value)}
                        placeholder="e.g. Kashyap, Bhardwaj, Vashishta"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white"
                      />
                      <div className="flex items-center gap-1 flex-wrap pt-1 text-[10px]">
                        {commonGotras.slice(0, 5).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGotra(g)}
                            className="px-2 py-0.5 rounded bg-amber-50 hover:bg-amber-100 text-[#7A1B1B] font-semibold border border-amber-200 transition cursor-pointer"
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        WhatsApp Mobile (दर्शन लिंक एवं सूचना हेतु) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#E65100]" />
                        {pujaMode === "online" ? "Sankalp Date (पूजा की शुभ तिथि) *" : "Temple Visit Date (मंदिर आगमन तिथि) *"}
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white"
                      />
                    </div>
                  </div>

                  {/* In-Person Attendees Selection */}
                  {pujaMode === "in-person" && (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-[#7A1B1B]" />
                          Number of Devotees Attending at Dham *
                        </label>
                        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          Personal Priest Included
                        </span>
                      </div>
                      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-1">
                        {[
                          "1 Devotee (एकल दर्शन)",
                          "2 Devotees (दंपति दर्शन)",
                          "3 to 4 Devotees (परिवार दर्शन)",
                          "5+ Devotees (विस्तृत परिवार)",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setAttendeesCount(opt)}
                            className={`p-2.5 rounded-xl border text-xs font-bold transition text-left cursor-pointer ${
                              attendeesCount === opt
                                ? "bg-[#7A1B1B] text-white border-[#7A1B1B] shadow-sm"
                                : "bg-white text-stone-700 border-amber-200 hover:border-amber-400"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Family Members */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-600" />
                      Family Members for Sankalp Chanting (परिवार के सदस्यों के नाम)
                    </label>
                    <input
                      type="text"
                      value={familyMembers}
                      onChange={(e) => setFamilyMembers(e.target.value)}
                      placeholder="e.g. Sunita (Wife), Aarav (Son), Ananya (Daughter)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white"
                    />
                  </div>

                  {/* Muhurat & Purpose */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {pujaMode === "online" ? "Preferred Muhurat (शुभ समय)" : "Expected Arrival Slot at Temple"}
                      </label>
                      <select
                        value={muhurat}
                        onChange={(e) => setMuhurat(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-xs font-medium bg-white cursor-pointer"
                      >
                        <option>Morning Mangala Aarti (प्रातः मंगला मुहूर्त 06:00 - 08:30 AM)</option>
                        <option>Madhyahna Bhog Aarti (मध्याह्न भोग आरती 11:30 - 01:00 PM)</option>
                        <option>Evening Sandhya Aarti (संध्या आरती 06:30 - 08:30 PM)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
                        Sankalp Purpose (संकल्प उद्देश्य)
                      </label>
                      <select
                        value={sankalpPurpose}
                        onChange={(e) => setSankalpPurpose(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-xs font-medium bg-white cursor-pointer"
                      >
                        <option>Family Wellbeing & Peace (पारिवारिक सुख-शांति एवं समृद्धि)</option>
                        <option>Health & Recovery (आरोग्य एवं दीर्घायु लाभ)</option>
                        <option>Business & Job Growth (व्यापार एवं आजीविका में उन्नति)</option>
                        <option>Birthday / Anniversary Blessing (जन्मदिन / वैवाहिक वर्षगांठ संकल्प)</option>
                        <option>Graha Shanti & Dosh Nivaran (दोष निवारण एवं ग्रह शांति)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Action Box */}
                  <div className="pt-4 border-t-2 border-amber-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                        Total Seva Dakshina ({pujaMode === "online" ? "Online Live Puja" : "In-Person Temple Visit"})
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                          ₹{activePrice}
                        </span>
                        <span className="text-xs text-stone-600 font-medium">
                          {pujaMode === "online" ? "All-Inclusive with Prasad Courier" : "Personal Priest + Sanctum Darshan"}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] hover:from-[#BF360C] hover:to-[#E65100] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition text-sm cursor-pointer whitespace-nowrap"
                    >
                      <span>Confirm & Book {pujaMode === "online" ? "Online Puja" : "Temple Darshan"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column (5 Cols): Sacred Temple Inclusions & Trust Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Deity & Temple Image Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-white border-2 border-[#D4AF37]/50 shadow-xl group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={currentPuja.image}
                  alt={currentPuja.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-amber-100/90 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37] uppercase tracking-wide">
                    {currentPuja.tag || "Sacred Vedic Seva"}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-devanagari text-amber-200 text-sm font-bold">
                    "ॐ नमो भगवते वासुदेवाय नमः"
                  </p>
                  <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                    {currentPuja.title}
                  </h3>
                </div>
              </div>

              {/* Inclusions List */}
              <div className="p-5 space-y-4 bg-gradient-to-b from-[#FFFDF9] to-[#FAF6EE]">
                <h4 className="font-serif text-sm font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#E65100]" />
                  What You Receive with this Puja:
                </h4>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{currentPuja.description}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Consecrated Temple Mahaprasad box with pure Desi Ghee sweets</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Pure Gangajal vial & energized Raksha Sutra touched to deity lotus feet</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Personalized Gotra & Name Certificate blessed by Chief Priest</span>
                  </div>
                </div>

                {/* 3 Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-amber-200/70 text-center">
                  <div className="bg-white p-2 rounded-xl border border-amber-100">
                    <ShieldCheck className="w-4 h-4 text-[#7A1B1B] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">Matha Priest</span>
                    <span className="text-[9px] text-stone-500">Certified</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-amber-100">
                    <Video className="w-4 h-4 text-[#E65100] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">WhatsApp Video</span>
                    <span className="text-[9px] text-stone-500">Live Recording</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-amber-100">
                    <Package className="w-4 h-4 text-[#7A1B1B] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">Prasad Shipped</span>
                    <span className="text-[9px] text-stone-500">Within 24 Hrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Devotee Reverence Quote */}
            <div className="bg-white p-5 rounded-3xl border border-amber-200 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-stone-600 italic leading-relaxed">
                "We participated remotely in the Shri Ram Lalla Sahasranama Archana from Bangalore. Seeing our names and Gotra being recited at the Ayodhya sanctum on WhatsApp brought divine tears to our eyes. Prasad arrived fresh within 3 days!"
              </p>
              <div className="text-[11px] font-bold text-[#7A1B1B]">
                — Smt. Sunita & Rajeshwar Rao, Verified Devotees
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <VedicFooter />

      {/* Interactive Drawers & Modals */}
      <CartDrawer />
      <TrackOrderModal />
      <ProductDetailModal />
      <CheckoutModal />
      <MobileStickyBar />
    </div>
  );
}

export default function PujaBookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FCFBF7] flex items-center justify-center text-stone-500 text-sm">Loading Sacred Temple Seva...</div>}>
      <PujaBookingContent />
    </Suspense>
  );
}
