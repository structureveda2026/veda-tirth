"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAccount } from "@/context/AccountContext";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";
import { toast } from "sonner";
import {
  ShieldCheck,
  Sparkles,
  Flame,
  Package,
  Truck,
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  ExternalLink,
  Award,
  Video,
  ChevronRight,
  PhoneCall,
  Clock,
  Compass,
} from "lucide-react";
import {
  DiyaIcon,
  KalashIcon,
  TrishulIcon,
  BajrangFlagIcon,
  BowArrowIcon,
} from "@/components/icons/VedicIcons";

export default function AccountOverviewPage() {
  const { devotee, familyMembers, addresses, orders, isAuthenticated, isLoaded, login, getOrderById, getOrdersByPhone } = useAccount();

  const [phoneInput, setPhoneInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [lookupInput, setLookupInput] = useState("");
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phoneInput.replace(/\D/g, "");
    if (cleaned.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    setOtpSent(true);
    toast.success(`OTP sent to +91 ${cleaned.slice(-10)} (Demo OTP: 123456)`);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(phoneInput, otpInput);
    if (ok) {
      toast.success("Phone verified! Welcome to your Veda Tirth Devotee Account.");
    } else {
      toast.error("Please enter a valid 4-6 digit OTP");
    }
  };

  const handleGuestLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const query = lookupInput.trim();
    if (!query) return;
    const byId = getOrderById(query);
    if (byId) {
      setLookupResult(`Found Order ${byId.orderId}: ${byId.templeName} — Status: ${byId.currentStatus}`);
      return;
    }
    const byPhone = getOrdersByPhone(query);
    if (byPhone.length > 0) {
      setLookupResult(`Found ${byPhone.length} booking(s) for ${query}. Latest: ${byPhone[0].orderId} (${byPhone[0].currentStatus})`);
      return;
    }
    setLookupResult("No bookings found for this Order ID or Phone Number.");
  };

  if (isLoaded && !isAuthenticated) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Phone-Number OTP Login */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] p-6 space-y-4 shadow-xs">
          <div>
            <span className="text-[13px] font-bold uppercase tracking-wider text-[#E65100]">
              Devotee Login
            </span>
            <h2 className="font-sans text-2xl font-bold text-[#111111] mt-1">
              Sign in with Mobile OTP
            </h2>
            <p className="text-[13px] text-[#555555] mt-1">
              Access your Sankalp videos, family Gotra registry, and Prasad orders.
            </p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] text-sm focus:outline-none focus:border-[#E65100]"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[46px] rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm cursor-pointer"
              >
                Send Verification OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Enter 6-Digit OTP (sent to {phoneInput})
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 123456"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] text-sm tracking-widest font-bold focus:outline-none focus:border-[#E65100]"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="min-h-[44px] px-4 rounded-xl border border-[#E5E5E5] text-[13px] font-bold text-[#555555] cursor-pointer"
                >
                  Change Number
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[46px] rounded-xl bg-[#C62828] text-white font-bold text-sm cursor-pointer"
                >
                  Verify &amp; Sign In
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Clean Guest Order Tracking Lookup */}
        <div className="bg-[#FAF5EB] rounded-2xl border border-[#D9A441]/60 p-6 space-y-4">
          <div>
            <span className="text-[13px] font-bold uppercase tracking-wider text-[#C62828]">
              No Login Needed
            </span>
            <h2 className="font-sans text-2xl font-bold text-[#111111] mt-1">
              Guest Order &amp; Sankalp Lookup
            </h2>
            <p className="text-[13px] text-[#555555] mt-1">
              Check your Puja video or Prasad dispatch status using your Order ID or Phone Number.
            </p>
          </div>

          <form onSubmit={handleGuestLookup} className="space-y-3">
            <input
              type="text"
              required
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Enter Order ID (e.g. VT-...) or 10-digit Phone"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E5E5] bg-white text-sm focus:outline-none focus:border-[#E65100]"
            />
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#C62828] hover:bg-[#FFFFFF] text-[#111111] font-bold text-sm cursor-pointer"
            >
              Track Booking Status
            </button>
          </form>

          {lookupResult && (
            <div className="p-3.5 rounded-xl bg-white border border-[#D9A441] text-[13px] font-semibold text-[#111111]">
              {lookupResult}
            </div>
          )}

          <div className="pt-2 border-t border-[#E5E5E5]">
            <Link
              href="/track-order"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#E65100] hover:underline"
            >
              <span>Open Full Live Order Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Compute spiritual metrics from live state
  const totalPujas = orders.filter((o) => o.orderType === "puja").length;
  const totalPrasads = orders.filter((o) => o.orderType === "prasad").length;
  const activeOrders = orders.filter(
    (o) => o.currentStepIndex < 4 && !o.currentStatus.toLowerCase().includes("delivered")
  );
  const mostRecentActive = activeOrders[0] || orders[0];

  const handleDownloadSampleCertificate = async () => {
    try {
      toast.info("Generating high-resolution Gold-Foil Sankalp Certificate...");
      await downloadSankalpCertificate({
        devoteeName: devotee?.fullName || "Vedic Devotee",
        gotra: devotee?.primaryGotra || "Kashyap",
        occasion: "Samastha Parivar Arogya, Shanti & Lakshmi Kalyan",
        familyMembers: familyMembers.map((m) => m.name).join(", "),
        templeName: "Shri Kashi Vishwanath Jyotirlinga Dham",
        sankalpDate: "Auspicious Kartika Maas 2026",
        sankalpId: "VT-SANKALP-99210",
      });
      toast.success("Gold-Foil Blessing Certificate downloaded successfully!");
    } catch {
      toast.error("Failed to generate certificate. Please try again.");
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 1. Devotee Profile Details Card */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[13px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100/80 px-2.5 py-0.5 rounded-[8px] border border-amber-300">
                यजमान प्रोफाइल • Devotee Profile
              </span>
              <span className="text-[13px] text-stone-500">
                Member Since: {devotee?.memberSince || "Kartika Maas 2024"}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-sans text-[#111111] mt-1">
              {devotee?.fullName || "Vedic Devotee"}
            </h2>
            <p className="text-[13px] text-stone-600 mt-0.5">
              WhatsApp: +91 {devotee?.phone || "Not linked"} {devotee?.email ? `• Email: ${devotee.email}` : ""}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/account/family-gotra"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-[#C62828] text-[13px] font-bold border border-[#D9A441]/50 transition-all shadow-sm whitespace-nowrap"
            >
              <span>Edit Gotra & Lineage (गोत्र विवरण)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Devotee Vedic Lineage Snapshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4">
          <div className="p-3 rounded-xl bg-[#FFFFFF] border border-amber-200/60">
            <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
              Primary Gotra (गोत्र)
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <Flame className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="text-[13px] sm:text-sm font-bold text-[#C62828] truncate">
                {devotee?.primaryGotra || "Kashyap"}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#FFFFFF] border border-amber-200/60">
            <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
              Kuldevi (कुलदेवी)
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <DiyaIcon className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
              <span className="text-[13px] sm:text-sm font-bold text-[#C62828] truncate">
                {devotee?.kuldevi || "Maa Durga"}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#FFFFFF] border border-amber-200/60">
            <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
              Janma Nakshatra (नक्षत्र)
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="text-[13px] sm:text-sm font-bold text-[#111111] truncate">
                {devotee?.nakshatra || "Rohini"}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#FFFFFF] border border-amber-200/60">
            <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
              Janma Rashi (राशि)
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <Sparkles className="w-4 h-4 text-[#D9A441] shrink-0" />
              <span className="text-[13px] sm:text-sm font-bold text-[#111111] truncate">
                {devotee?.rashi || "Vrishabha (Taurus)"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Spiritual Stats 4-Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#555555] uppercase tracking-wider">
              Pujas Consecrated
            </span>
            <span className="w-8 h-8 rounded-[8px] bg-[#FAF5EB] border border-[#E5E5E5] text-[#C62828] flex items-center justify-center">
              <Flame className="w-4 h-4 text-[#C62828]" />
            </span>
          </div>
          <div className="text-[22px] sm:text-[24px] font-bold font-sans text-[#111111]">
            {totalPujas} <span className="text-[13px] font-sans font-medium text-[#555555]">Pujas</span>
          </div>
          <p className="text-[13px] text-[#555555] mt-1">
            Archana recited in sanctum
          </p>
        </div>

        <div className="p-4 rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#555555] uppercase tracking-wider">
              Prasad Blessings
            </span>
            <span className="w-8 h-8 rounded-[8px] bg-[#FAF5EB] border border-[#E5E5E5] text-[#111111] flex items-center justify-center">
              <Package className="w-4 h-4 text-[#D9A441]" />
            </span>
          </div>
          <div className="text-[22px] sm:text-[24px] font-bold font-sans text-[#111111]">
            {totalPrasads} <span className="text-[13px] font-sans font-medium text-[#555555]">Parcels</span>
          </div>
          <p className="text-[13px] text-[#555555] mt-1">
            Satvik pure ghee mahaprasad
          </p>
        </div>

        <div className="p-4 rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#555555] uppercase tracking-wider">
              Active Deliveries
            </span>
            <span className="w-8 h-8 rounded-[8px] bg-[#ECFDF5] border border-[#166534]/20 text-[#166534] flex items-center justify-center">
              <Truck className="w-4 h-4 text-[#166534]" />
            </span>
          </div>
          <div className="text-[22px] sm:text-[24px] font-bold font-sans text-[#111111]">
            {activeOrders.length} <span className="text-[13px] font-sans font-medium text-[#166534]">In Transit</span>
          </div>
          <p className="text-[13px] text-[#555555] mt-1">
            Priority Air dispatch
          </p>
        </div>

        <div className="p-4 rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#555555] uppercase tracking-wider">
              Family Enrolled
            </span>
            <span className="w-8 h-8 rounded-[8px] bg-[#FAF5EB] border border-[#E5E5E5] text-[#111111] flex items-center justify-center">
              <Users className="w-4 h-4 text-[#111111]" />
            </span>
          </div>
          <div className="text-[22px] sm:text-[24px] font-bold font-sans text-[#111111]">
            {familyMembers.length} <span className="text-[13px] font-sans font-medium text-[#555555]">Members</span>
          </div>
          <p className="text-[13px] text-[#555555] mt-1">
            In annual Sankalp registry
          </p>
        </div>
      </div>

      {/* 3. Active Order Live Status Card */}
      {mostRecentActive && (
        <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] shadow-[0_2px_8px_rgba(17,17,17,0.04)] p-4 sm:p-5">
          <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#D9A441]/30">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-[8px] bg-amber-500 animate-pulse" />
              <h3 className="text-[13px] sm:text-sm font-bold uppercase tracking-wider text-[#C62828]">
                Active Temple Consignment Status • सक्रिय प्रेषण
              </h3>
            </div>
            <span className="text-[13px] font-mono font-bold text-stone-700 bg-white/90 px-2 py-0.5 rounded-md border border-stone-200">
              {mostRecentActive.orderId}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3.5">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-stone-600">
                  {mostRecentActive.templeName}
                </span>
                <span className="text-[13px] text-stone-300">•</span>
                <span className="text-[13px] text-stone-500">
                  {mostRecentActive.orderDate}
                </span>
              </div>
              <h4 className="text-base font-bold text-[#111111] mt-0.5">
                {mostRecentActive.items[0]?.name || "Sanctified Temple Offering"}
              </h4>
              <p className="text-[13px] text-stone-600 mt-1">
                Yajman: <strong>{mostRecentActive.devoteeName}</strong> • Gotra: <strong>{mostRecentActive.gotra}</strong>
              </p>

              {/* Status Pill & Courier */}
              <div className="flex items-center flex-wrap gap-2 mt-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-[13px] font-bold bg-amber-100 text-amber-900 border border-amber-300 whitespace-nowrap">
                  <Truck className="w-3.5 h-3.5 text-amber-700" />
                  {mostRecentActive.currentStatus}
                </span>
                <span className="text-[13px] text-stone-600">
                  Courier: <strong className="break-words">{mostRecentActive.courierName}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between items-start md:items-end border-t md:border-t-0 md:border-l border-[#D9A441]/30 pt-3 md:pt-0 md:pl-4">
              <div className="text-left md:text-right">
                <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
                  Estimated Sanctum Arrival
                </span>
                <span className="text-[13px] sm:text-sm font-bold text-emerald-800 block mt-0.5">
                  {mostRecentActive.estimatedDelivery}
                </span>
                <span className="text-[13px] text-stone-500">
                  Seal: {mostRecentActive.tamperSealId}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-3 w-full md:w-auto">
                <Link
                  href={`/track-order?id=${mostRecentActive.orderId}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-amber-100 text-[13px] font-bold shadow-sm hover:opacity-95 whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Track Live Dispatch</span>
                </Link>
                <Link
                  href="/account/orders"
                  className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 text-[13px] font-semibold whitespace-nowrap shadow-sm"
                >
                  View All Orders
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Quick Action Grid */}
      <div>
        <h3 className="text-[13px] font-bold uppercase tracking-wider text-stone-500 mb-2.5">
          Sacred Seva Quick Navigation • त्वरित सेवाएं
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Link
            href="/account/orders"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D9A441] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-[#C62828] flex items-center justify-center transition-colors">
                <Package className="w-5 h-5 text-[#B33925]" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
                  Past Orders & Video Proofs
                </h4>
                <p className="text-[13px] text-stone-500">
                  All pujas, prasad orders & certificates
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#B33925] group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/account/family-gotra"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D9A441] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-[#C62828] flex items-center justify-center transition-colors">
                <Users className="w-5 h-5 text-[#B33925]" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
                  Family Gotra & Kuldevi
                </h4>
                <p className="text-[13px] text-stone-500">
                  Manage lineage, members & Nakshatra
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#B33925] group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/account/addresses"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D9A441] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-[#C62828] flex items-center justify-center transition-colors">
                <MapPin className="w-5 h-5 text-[#B33925]" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
                  Saved Delivery Addresses
                </h4>
                <p className="text-[13px] text-stone-500">
                  Home, mandir & sacred altar locations
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#B33925] group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/all-pujas"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D9A441] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-[#C62828] flex items-center justify-center transition-colors">
                <Flame className="w-5 h-5 text-amber-600" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
                  Book Live Vedic Puja
                </h4>
                <p className="text-[13px] text-stone-500">
                  Rudrabhishek, Aarti & personalized rituals
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#B33925] group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/prasad"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D9A441] hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-[#C62828] flex items-center justify-center transition-colors">
                <DiyaIcon className="w-5 h-5 text-[#D9A441]" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
                  Order Consecrated Prasad
                </h4>
                <p className="text-[13px] text-stone-500">
                  Kashi, Ayodhya, Vrindavan & Haridwar
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#B33925] group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <a
            href="https://wa.me/919876543210?text=Namaste%2C+I+need+assistance+with+my+VedaTirth+Devotee+Account"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-emerald-50 group-hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors">
                <PhoneCall className="w-5 h-5 text-emerald-600" />
              </span>
              <div>
                <h4 className="text-[13px] sm:text-sm font-bold text-[#111111] group-hover:text-emerald-700 transition-colors whitespace-nowrap">
                  24x7 Devotee WhatsApp Helpdesk
                </h4>
                <p className="text-[13px] text-stone-500">
                  Instant guidance from Mandir Sevadars
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-emerald-600 transition-colors shrink-0" />
          </a>
        </div>
      </div>

      {/* 5. Gold-Foil Sankalp Certificate Download Card */}
      <div className="rounded-2xl bg-[#FFFFFF] text-[#111111] p-4 sm:p-5 shadow-lg border border-[#D9A441]/50">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#D9A441] to-amber-200 text-[#C62828] flex items-center justify-center shrink-0 shadow">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold font-sans text-amber-100">
                Gold-Foil Sankalp Blessing Certificate • आशीर्वाद पत्र
              </h4>
              <p className="text-[13px] text-amber-200/80 mt-0.5 max-w-lg">
                High-resolution 1200x800 HTML5 Canvas certificate with certified Mandir seal, gotra recitation details, and Vedic blessings.
              </p>
            </div>
          </div>

          <button
            onClick={handleDownloadSampleCertificate}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#FFD21F] text-[#4A0E0E] text-[13px] font-bold hover:brightness-105 transition-all shadow-md whitespace-nowrap"
          >
            <Award className="w-3.5 h-3.5 text-[#4A0E0E]" />
            <span className="whitespace-nowrap">Download Certificate (डाउनलोड)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
