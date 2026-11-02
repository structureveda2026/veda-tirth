"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import {
  X,
  Sparkles,
  Flame,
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
  MapPin,
  ExternalLink,
  Award,
  Check,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  DiyaIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";
import { triggerMarigoldShower } from "@/lib/vedicConfetti";
import { playShankhChime } from "@/lib/vedicAudio";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";

export default function PujaBookingModal() {
  const { isPujaModalOpen, setIsPujaModalOpen, selectedPuja, initialPujaMode } = useCart();

  const [pujaMode, setPujaMode] = useState<"online" | "in-person">("online");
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

  // Common Gotra chips for quick selection
  const commonGotras = ["Kashyap", "Bhardwaj", "Vashishta", "Shandilya", "Garg", "Gautama", "Parashar", "Kashyapa (Unknown)"];

  // Sync mode whenever initialPujaMode or drawer visibility changes
  useEffect(() => {
    if (initialPujaMode) {
      setPujaMode(initialPujaMode);
    }
  }, [initialPujaMode, isPujaModalOpen]);

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    setPreferredDate(d.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetAndClose();
    };
    if (isPujaModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPujaModalOpen]);

  if (!isPujaModalOpen || !selectedPuja) return null;

  const onlinePrice = selectedPuja.onlinePrice || selectedPuja.startingPrice || 2100;
  const inPersonPrice =
    selectedPuja.inPersonPrice || Math.round((selectedPuja.startingPrice || 2100) * 1.6);
  const activePrice = pujaMode === "online" ? onlinePrice : inPersonPrice;

  const [isDownloadingCert, setIsDownloadingCert] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim()) return;

    const prefix = pujaMode === "online" ? "ON" : "IP";
    const generatedId = `TS-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setSankalpId(generatedId);
    setIsSuccess(true);

    // Auspicious celebration: Flower petals & conch chime
    if (typeof window !== "undefined") {
      const soundPref = localStorage.getItem("vedatirth_sound");
      if (soundPref !== "false") {
        playShankhChime();
      }
      triggerMarigoldShower();
    }
  };

  const handleDownloadCertificate = async () => {
    try {
      setIsDownloadingCert(true);
      await downloadSankalpCertificate({
        devoteeName,
        gotra,
        occasion: sankalpPurpose,
        familyMembers,
        templeName: selectedPuja.temple || "Shri Kashi Vishwanath Dham",
        sankalpDate: preferredDate,
        sankalpId: sankalpId || "TS-ON-849201",
      });
    } catch {
      // Graceful fallback
    } finally {
      setIsDownloadingCert(false);
    }
  };

  const resetAndClose = () => {
    setIsPujaModalOpen(false);
    setIsSuccess(false);
    setDevoteeName("");
    setPhone("");
    setFamilyMembers("");
  };

  const getDhamIcon = (dest: string) => {
    if (dest === "kashi") return <TrishulIcon className="w-5 h-5 text-amber-300" />;
    if (dest === "ayodhya") return <BowArrowIcon className="w-5 h-5 text-amber-300" />;
    return <PeacockFeatherIcon className="w-5 h-5 text-amber-300" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      {/* Slide-out Left Workspace Panel on Laptop/Desktop (No centered modal popup!) */}
      <div className="absolute inset-y-0 left-0 max-w-full flex pr-0 sm:pr-10 lg:pr-16">
        <div className="w-screen max-w-full sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl bg-[#FFFDF9] shadow-2xl border-r-2 border-[#D4AF37] flex flex-col h-full overflow-hidden animate-in slide-in-from-left duration-300">
          
          {/* Header Banner - Fixed at Top with Royal Maroon & Gold Gradient */}
          <div className="flex-shrink-0 relative bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] p-3.5 sm:p-5 md:p-6 text-white border-b-2 border-[#D4AF37] shadow-md">
            {/* Prominent Circular Close Button */}
            <button
              type="button"
              onClick={resetAndClose}
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-6 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-[#7A1B1B] hover:bg-amber-100 hover:scale-105 active:scale-95 border-2 border-[#D4AF37] shadow-lg flex items-center justify-center transition cursor-pointer"
              aria-label="Close booking drawer"
              title="Close (बंद करें)"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </button>

            <div className="pr-12 sm:pr-14">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-bold text-amber-200 uppercase tracking-widest bg-black/35 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                  Verified Vedic Temple Sankalp Seva
                </span>
                <span className="text-[11px] font-semibold text-amber-300 bg-amber-900/50 px-2.5 py-0.5 rounded-full border border-amber-400/40">
                  ⚡ 100% Mandir Authenticated
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-black/40 border border-[#D4AF37]/60 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-inner">
                  {getDhamIcon(selectedPuja.destination)}
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-amber-100 leading-tight">
                    {selectedPuja.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {selectedPuja.temple}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#FFFDF9] via-[#FAF7F0] to-[#FFFDF9]">
            {isSuccess ? (
              <div className="p-6 sm:p-10 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center ring-8 ring-emerald-50">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#E65100] uppercase tracking-wider bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200">
                    {pujaMode === "online" ? "Online Puja Confirmed (ऑनलाइन संकल्प सफल)" : "Temple Visit Confirmed (मंदिर दर्शन पंजीकरण सफल)"}
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
                    {pujaMode === "online" ? "Har Har Mahadev! Online Puja Sankalp Booked" : "Ayushman Bhava! Temple Visit Puja Confirmed"}
                  </h4>
                  <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
                    {pujaMode === "online"
                      ? `Pandit ji will recite the sacred Vedic Sankalp for ${devoteeName} (Gotra: ${gotra}) on ${preferredDate}. High-definition video recording link and consecrated prasad box will be dispatched.`
                      : `Your dedicated Pandit Ji will receive ${devoteeName} (${attendeesCount}) at ${selectedPuja.temple} on ${preferredDate}. Complete darshan guidance and priest contact details sent to ${phone}.`}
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

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
                  <button
                    type="button"
                    onClick={handleDownloadCertificate}
                    disabled={isDownloadingCert}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-[#7A1B1B] font-bold text-xs sm:text-sm border-2 border-[#D4AF37] shadow-md transition cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#E65100]" />
                    <span>{isDownloadingCert ? "Generating Certificate..." : "Download Sankalp Patra (आशीर्वाद पत्र)"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="flex-1 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#E65100] to-[#FF6F00] text-white font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition cursor-pointer"
                  >
                    Pranam! Done (पूर्ण)
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="p-4 sm:p-7 md:p-8 space-y-5 sm:space-y-6">
                
                {/* Puja Mode Selector: Online vs In-Person */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                      Choose Puja Mode (पूजा का माध्यम चुनें) *
                    </label>
                    <span className="text-[11px] text-[#7A1B1B] font-bold bg-amber-100/90 px-3 py-1 rounded-md border border-amber-300">
                      Select Online or Temple Visit
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Mode 1: Online Video Sankalp */}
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
                        Pandit ji chants Sankalp with your family Name & Gotra. Full WhatsApp video darshan & home delivered consecrated prasad.
                      </p>
                      <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-600">
                        <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">✓ Live Video Darshan</span>
                        <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">✓ Home Delivered Prasad</span>
                      </div>
                    </div>

                    {/* Mode 2: In-Person Temple Visit */}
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
                        Visit {selectedPuja.temple} in person with dedicated personal Pandit Ji guidance, priority sanctum darshan & in-hand prasad thali.
                      </p>
                      <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-600">
                        <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ Dedicated Priest</span>
                        <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ VIP Sanctum Darshan</span>
                        <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#7A1B1B]">✓ In-Hand Thali</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mode Specific Inclusions Highlight */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-3 bg-gradient-to-r from-amber-50/80 to-orange-50/80 p-2 sm:p-3.5 rounded-2xl border border-amber-200/70 text-center">
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                    {pujaMode === "online" ? (
                      <>
                        <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E65100]" />
                        <span className="text-[11px] sm:text-xs font-bold text-stone-800 leading-tight">Live Video</span>
                        <span className="text-[9px] sm:text-[10px] text-stone-500">On WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A1B1B]" />
                        <span className="text-[11px] sm:text-xs font-bold text-stone-800 leading-tight">Pandit Ji</span>
                        <span className="text-[9px] sm:text-[10px] text-stone-500">At Mandir</span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1 border-x border-amber-300/60">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A1B1B]" />
                    <span className="text-[11px] sm:text-xs font-bold text-stone-800 leading-tight">
                      {pujaMode === "online" ? "Vedic Pandits" : "VIP Darshan"}
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-stone-500">
                      {pujaMode === "online" ? "Certified" : "Sanctum Entry"}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                    <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E65100]" />
                    <span className="text-[11px] sm:text-xs font-bold text-stone-800 leading-tight">
                      {pujaMode === "online" ? "Prasad Box" : "In-Hand Thali"}
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-stone-500">
                      {pujaMode === "online" ? "Home Shipped" : "Consecrated"}
                    </span>
                  </div>
                </div>

                {/* Inputs Grid - Devotee Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Devotee Name */}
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

                  {/* Gotra with Chips */}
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
                    {/* Quick Gotra Chips */}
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

                  {/* WhatsApp Mobile */}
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

                  {/* Date */}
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

                {/* In-Person Specific Attendees Section */}
                {pujaMode === "in-person" && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#7A1B1B]" />
                        Number of Devotees Attending at Dham (दर्शन हेतु श्रद्धालुओं की संख्या) *
                      </label>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        Personal Pandit Included
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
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
                    <p className="text-[11px] text-stone-600 pt-1">
                      ℹ️ Our temple coordinator will contact you on WhatsApp 24 hours prior to coordinate your entry point at {selectedPuja.temple}.
                    </p>
                  </div>
                )}

                {/* Family Members for Chanting */}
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

                {/* Muhurat & Purpose Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {pujaMode === "online" ? "Preferred Muhurat (शुभ समय)" : "Expected Arrival Slot at Temple (आगमन समय)"}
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

                {/* Bottom Actions with Price & Close Button */}
                <div className="pt-4 border-t-2 border-amber-200/70 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                      Total Seva Dakshina ({pujaMode === "online" ? "Online Live Puja" : "In-Person Temple Visit"})
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                        ₹{activePrice}
                      </span>
                      <span className="text-xs text-stone-600 font-medium">
                        {pujaMode === "online"
                          ? "(Vedic Sankalp + WhatsApp Video Darshan + Home Prasad Delivery)"
                          : "(Dedicated Pandit Ji + VIP Sanctum Darshan + In-Hand Prasad Thali)"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="w-1/3 md:w-auto px-5 py-3 rounded-xl border-2 border-stone-300 bg-white hover:bg-stone-100 text-stone-700 font-bold text-sm transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 md:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] hover:from-[#BF360C] hover:to-[#E65100] text-white font-bold px-7 py-3 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition text-sm cursor-pointer whitespace-nowrap"
                    >
                      <span>Confirm {pujaMode === "online" ? "Online Puja" : "In-Person Puja"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
