"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useAccount } from "@/context/AccountContext";
import { ALL_PUJAS, PujaOffering, PujaOfferingPackage, TirthDestination } from "@/data/pujaData";
import { getChadhavaByDestination, ChadhavaOffering } from "@/data/chadhavaData";
import { toast } from "sonner";
import {
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  User,
  Users,
  Heart,
  Phone,
  ArrowRight,
  ArrowLeft,
  Package,
  Check,
  Flame,
  Plus,
  Minus,
  Trash2,
  Edit3,
  ShieldCheck,
  Copy,
  Download,
  AlertCircle,
  Video,
  Sparkles,
} from "lucide-react";

const BOOKING_STEPS = [
  { id: 1, title: "Package", fullTitle: "Select Package" },
  { id: 2, title: "Devotee", fullTitle: "Devotee Info" },
  { id: 3, title: "Family", fullTitle: "Family Members" },
  { id: 4, title: "Sankalp", fullTitle: "Sankalp Details" },
  { id: 5, title: "Chadhava", fullTitle: "Chadhava Offerings" },
  { id: 6, title: "Prasad", fullTitle: "Prasad Delivery" },
  { id: 7, title: "Review", fullTitle: "Booking Review" },
  { id: 8, title: "Payment", fullTitle: "Confirmation & Payment" },
];

const DESTINATION_NAMES: Record<TirthDestination, string> = {
  kashi: "Kashi (Varanasi), UP",
  ayodhya: "Ayodhya Dham, UP",
  vrindavan: "Vrindavan Dham, UP",
  haridwar: "Haridwar, Uttarakhand",
};

const COMMON_GOTRAS = [
  "Kashyap",
  "Bhardwaj",
  "Vashishta",
  "Shandilya",
  "Garg",
  "Gautam",
  "Parashar",
  "Kaushik",
  "Unknown (Kashyap)",
];

const SANKALP_PURPOSES = [
  "Family Wellbeing & Peace",
  "Health & Longevity",
  "Career & Business Growth",
  "Education & Child Blessing",
  "Graha Shanti & Dosh Nivaran",
  "Pitru Shanti",
];

const MUHURAT_SLOTS = [
  { label: "Morning Mangala Aarti", time: "06:00 AM – 08:30 AM" },
  { label: "Madhyahna Bhog Aarti", time: "11:30 AM – 01:00 PM" },
  { label: "Evening Sandhya Aarti", time: "06:30 PM – 08:30 PM" },
];

function getTodayInIndia(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

interface FamilyEntry {
  id: string;
  name: string;
  gotra: string;
}

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const pujaParam = searchParams.get("puja");
  const modeParam = searchParams.get("mode");
  const packageParam = searchParams.get("package");
  const chadhavaParam = searchParams.get("chadhava");

  const { devotee, familyMembers: savedFamilyMembers, addresses } = useAccount();

  // Active Step (1 to 8)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState<number>(1);

  // Selected Puja
  const initialPuja = useMemo(() => {
    if (pujaParam) {
      const target = pujaParam.trim().toLowerCase();
      const found = ALL_PUJAS.find(
        (p) =>
          p.id.toLowerCase() === target ||
          p.slug?.toLowerCase() === target ||
          p.aliases?.some((a) => a.toLowerCase() === target)
      );
      if (found) return found;
    }
    return ALL_PUJAS[0];
  }, [pujaParam]);

  const [selectedPujaId, setSelectedPujaId] = useState<string>(initialPuja.id);
  const currentPuja: PujaOffering = useMemo(
    () => ALL_PUJAS.find((p) => p.id === selectedPujaId) || ALL_PUJAS[0],
    [selectedPujaId]
  );

  // Step 1: Mode & Package
  const [pujaMode, setPujaMode] = useState<"online" | "in-person">(
    modeParam === "in-person" ? "in-person" : "online"
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>("");

  useEffect(() => {
    const pkgs = currentPuja.packages || [];
    if (packageParam && pkgs.some((p) => p.id === packageParam)) {
      setSelectedPackageId(packageParam);
    } else if (!pkgs.some((p) => p.id === selectedPackageId)) {
      const rec = pkgs.find((p) => p.recommended) || pkgs[0];
      setSelectedPackageId(rec ? rec.id : "default");
    }
  }, [currentPuja, packageParam, selectedPackageId]);

  const selectedPackage: PujaOfferingPackage = useMemo(() => {
    const found = currentPuja.packages?.find((p) => p.id === selectedPackageId);
    if (found) return found;
    return (
      currentPuja.packages?.[0] || {
        id: "default",
        name: "Standard Sankalp Seva",
        price: currentPuja.onlinePrice || currentPuja.startingPrice,
        description: "Individual Sankalp performed in your family Gotra.",
        features: ["Gotra Sankalp", "Temple Samagri", "Video Recording"],
      }
    );
  }, [currentPuja, selectedPackageId]);

  // Step 2: Devotee Information
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("Kashyap");
  const [customGotra, setCustomGotra] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [devoteeCity, setDevoteeCity] = useState("");
  const [devoteeState, setDevoteeState] = useState("");

  useEffect(() => {
    if (devotee) {
      if (!devoteeName && devotee.fullName) setDevoteeName(devotee.fullName);
      if (!mobile && devotee.phone) setMobile(devotee.phone);
      if (!email && devotee.email) setEmail(devotee.email);
      if (devotee.primaryGotra && gotra === "Kashyap") setGotra(devotee.primaryGotra);
    }
  }, [devotee]);

  // Step 3: Family Members
  const [familyList, setFamilyList] = useState<FamilyEntry[]>([]);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberGotra, setNewMemberGotra] = useState("");

  // Step 4: Sankalp Details
  const [todayDate] = useState(getTodayInIndia);
  const [preferredDate, setPreferredDate] = useState(todayDate);
  const [muhurat, setMuhurat] = useState(MUHURAT_SLOTS[0].label);
  const [sankalpPurpose, setSankalpPurpose] = useState(SANKALP_PURPOSES[0]);
  const [specialPrayer, setSpecialPrayer] = useState("");
  const [additionalInstructions, setAdditionalInstructions] = useState("");

  // Step 5: Chadhava / Offerings (strictly filtered by currentPuja.destination)
  const templeChadhava = useMemo(
    () => getChadhavaByDestination(currentPuja.destination),
    [currentPuja.destination]
  );

  const [chadhavaQuantities, setChadhavaQuantities] = useState<Record<string, number>>(() => {
    if (!chadhavaParam) return {};
    const initial: Record<string, number> = {};
    chadhavaParam.split(",").forEach((id) => {
      const trimmed = id.trim();
      if (trimmed) initial[trimmed] = 1;
    });
    return initial;
  });

  // Reset chadhava selection when switching to a Puja in a different destination
  useEffect(() => {
    setChadhavaQuantities((prev) => {
      const validIds = new Set(templeChadhava.map((c) => c.id));
      const next: Record<string, number> = {};
      Object.entries(prev).forEach(([id, qty]) => {
        if (validIds.has(id) && qty > 0) next[id] = qty;
      });
      return next;
    });
  }, [templeChadhava]);

  const updateChadhavaQty = (item: ChadhavaOffering, delta: number) => {
    setChadhavaQuantities((prev) => {
      const current = prev[item.id] || 0;
      const nextQty = Math.max(0, Math.min(item.maxQuantity, current + delta));
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[item.id];
      } else {
        updated[item.id] = nextQty;
      }
      return updated;
    });
  };

  // Step 6: Prasad Delivery
  const [sameAsDevotee, setSameAsDevotee] = useState(true);
  const [prasadReceiverName, setPrasadReceiverName] = useState("");
  const [prasadMobile, setPrasadMobile] = useState("");
  const [prasadAddress, setPrasadAddress] = useState("");
  const [prasadPincode, setPrasadPincode] = useState("");
  const [prasadCity, setPrasadCity] = useState("");
  const [prasadState, setPrasadState] = useState("");

  useEffect(() => {
    if (addresses && addresses.length > 0 && !prasadAddress) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      if (def) {
        setPrasadAddress(def.streetAddress + (def.landmark ? `, ${def.landmark}` : ""));
        setPrasadPincode(def.pincode || "");
        setPrasadCity(def.city || "");
        setPrasadState(def.state || "");
      }
    }
  }, [addresses]);

  useEffect(() => {
    if (sameAsDevotee) {
      if (devoteeName) setPrasadReceiverName(devoteeName);
      if (mobile) setPrasadMobile(mobile);
      if (devoteeCity && !prasadCity) setPrasadCity(devoteeCity);
      if (devoteeState && !prasadState) setPrasadState(devoteeState);
    }
  }, [sameAsDevotee, devoteeName, mobile, devoteeCity, devoteeState]);

  // Calculations
  const packagePrice =
    pujaMode === "online"
      ? selectedPackage.price
      : currentPuja.inPersonPrice || selectedPackage.price + 1500;

  const selectedChadhavaItems = useMemo(() => {
    return templeChadhava
      .filter((item) => (chadhavaQuantities[item.id] || 0) > 0)
      .map((item) => ({
        ...item,
        quantity: chadhavaQuantities[item.id],
        lineTotal: item.price * chadhavaQuantities[item.id],
      }));
  }, [templeChadhava, chadhavaQuantities]);

  const chadhavaTotal = selectedChadhavaItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryCharges = 0; // Included when Prasad is part of the Puja
  const finalTotal = packagePrice + chadhavaTotal + deliveryCharges;

  const resolvedGotra = gotra === "custom" ? customGotra.trim() || "Kashyap" : gotra;

  // Step Validation
  const validateStep = (step: number): boolean => {
    if (step === 2) {
      if (!devoteeName.trim()) {
        toast.error("Please enter the Primary Devotee's full name.");
        return false;
      }
      if (gotra === "custom" && !customGotra.trim()) {
        toast.error("Please enter your Gotra or select 'Unknown (Kashyap)'.");
        return false;
      }
      if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
        toast.error("Please enter a valid 10-digit Indian mobile number.");
        return false;
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        toast.error("Please enter a valid email address or leave it blank.");
        return false;
      }
      if (!devoteeCity.trim() || !devoteeState.trim()) {
        toast.error("Please enter your City and State.");
        return false;
      }
    }

    if (step === 4) {
      if (!preferredDate) {
        toast.error("Please select a preferred Puja date.");
        return false;
      }
      if (!sankalpPurpose.trim()) {
        toast.error("Please select or enter your Puja Sankalp purpose.");
        return false;
      }
    }

    if (step === 6 && currentPuja.includesPrasad) {
      if (!prasadReceiverName.trim()) {
        toast.error("Please enter the Prasad receiver's name.");
        return false;
      }
      if (!/^[6-9]\d{9}$/.test(prasadMobile.trim())) {
        toast.error("Please enter a valid 10-digit mobile number for Prasad delivery.");
        return false;
      }
      if (!prasadAddress.trim()) {
        toast.error("Please enter the full delivery address for Prasad.");
        return false;
      }
      if (!/^\d{6}$/.test(prasadPincode.trim())) {
        toast.error("Please enter a valid 6-digit PIN code.");
        return false;
      }
      if (!prasadCity.trim() || !prasadState.trim()) {
        toast.error("Please enter delivery City and State.");
        return false;
      }
    }

    return true;
  };

  const goToStep = (targetStep: number) => {
    if (targetStep > currentStep) {
      for (let s = currentStep; s < targetStep; s++) {
        if (!validateStep(s)) return;
      }
    }
    setCurrentStep(targetStep);
    setMaxVisitedStep((prev) => Math.max(prev, targetStep));
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAddFamilyMember = () => {
    if (!newMemberName.trim()) {
      toast.error("Enter a family member's name.");
      return;
    }
    setFamilyList((prev) => [
      ...prev,
      {
        id: `fam-${Date.now()}`,
        name: newMemberName.trim(),
        gotra: newMemberGotra.trim() || resolvedGotra,
      },
    ]);
    setNewMemberName("");
    setNewMemberGotra("");
  };

  const handleRemoveFamilyMember = (id: string) => {
    setFamilyList((prev) => prev.filter((m) => m.id !== id));
  };

  const buildBookingPayload = () => ({
    puja: {
      id: currentPuja.id,
      title: currentPuja.title,
      temple: currentPuja.temple,
      destination: currentPuja.destination,
      mode: pujaMode,
      preferredDate,
      muhurat,
    },
    package: {
      id: selectedPackage.id,
      name: selectedPackage.name,
      price: packagePrice,
    },
    devotee: {
      name: devoteeName.trim(),
      gotra: resolvedGotra,
      mobile: mobile.trim(),
      email: email.trim() || null,
      city: devoteeCity.trim(),
      state: devoteeState.trim(),
    },
    familyMembers: familyList.map(({ name, gotra: memberGotra }) => ({
      name,
      gotra: memberGotra,
    })),
    sankalp: {
      purpose: sankalpPurpose.trim(),
      specialPrayer: specialPrayer.trim() || null,
      additionalInstructions: additionalInstructions.trim() || null,
    },
    chadhava: selectedChadhavaItems.map((c) => ({
      id: c.id,
      name: c.name,
      quantity: c.quantity,
      unitPrice: c.price,
      lineTotal: c.lineTotal,
    })),
    prasadDelivery: currentPuja.includesPrasad
      ? {
          included: true,
          receiverName: prasadReceiverName.trim(),
          mobile: prasadMobile.trim(),
          address: prasadAddress.trim(),
          pincode: prasadPincode.trim(),
          city: prasadCity.trim(),
          state: prasadState.trim(),
        }
      : { included: false },
    pricing: {
      packagePrice,
      chadhavaTotal,
      deliveryCharges,
      finalTotal,
      currency: "INR",
    },
  });

  const handleCopySummary = () => {
    const payload = buildBookingPayload();
    navigator.clipboard?.writeText(JSON.stringify(payload, null, 2));
    toast.success("Booking summary copied to clipboard.");
  };

  const handleDownloadSummary = () => {
    const payload = buildBookingPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vedatirth-booking-summary-${currentPuja.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#261612]">
      <Navbar />

      {/* Top Breadcrumb & Progress Header */}
      <div className="bg-[#FAF5EB] border-b border-amber-200/70 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
            <nav className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[#E65100]">Home</Link>
              <span>/</span>
              <Link href="/all-pujas" className="hover:text-[#E65100]">Pujas</Link>
              <span>/</span>
              <Link href={`/pujas/${currentPuja.id}`} className="hover:text-[#E65100] truncate max-w-[160px]">
                {currentPuja.title}
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#7A1B1B]">Booking</span>
            </nav>
            <span className="text-xs font-semibold text-[#7A1B1B]">
              Step {currentStep} of {BOOKING_STEPS.length}: {BOOKING_STEPS[currentStep - 1].fullTitle}
            </span>
          </div>

          {/* 8-Step Progress Indicator (Desktop) */}
          <div className="hidden md:grid grid-cols-8 gap-1.5">
            {BOOKING_STEPS.map((step) => {
              const isCurrent = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              const isClickable = step.id <= maxVisitedStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && goToStep(step.id)}
                  className={`flex flex-col items-center p-2 rounded-lg border text-center transition ${
                    isCurrent
                      ? "bg-[#7A1B1B] text-white border-[#7A1B1B] shadow-xs"
                      : isCompleted
                      ? "bg-white text-emerald-800 border-emerald-300 hover:border-emerald-500"
                      : "bg-white/60 text-stone-400 border-stone-200 cursor-not-allowed"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center mb-1 ${
                      isCurrent
                        ? "bg-[#D4AF37] text-[#261612]"
                        : isCompleted
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-stone-100 text-stone-500"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3 h-3" /> : step.id}
                  </span>
                  <span className="text-[11px] font-semibold leading-tight truncate w-full">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Progress Bar */}
          <div className="md:hidden space-y-1.5">
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E65100] transition-all duration-300"
                style={{ width: `${(currentStep / BOOKING_STEPS.length) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium text-stone-600">
              <span>{BOOKING_STEPS[currentStep - 1].fullTitle}</span>
              <span>{Math.round((currentStep / BOOKING_STEPS.length) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: Active Step Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200/90 shadow-xs p-5 sm:p-7 space-y-6">
            {/* STEP 1: SELECT PACKAGE */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                      Step 1: Select Puja & Package
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                      Choose your preferred participation mode and Sankalp package.
                    </p>
                  </div>
                  <Link
                    href="/all-pujas"
                    className="text-xs font-semibold text-[#E65100] hover:underline shrink-0"
                  >
                    Change Puja
                  </Link>
                </div>

                {/* Selected Puja Switcher */}
                <div className="p-4 rounded-xl bg-[#FAF6EE] border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img
                    src={currentPuja.image}
                    alt={currentPuja.title}
                    className="w-full sm:w-24 h-32 sm:h-20 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[11px] font-semibold text-[#7A1B1B] uppercase tracking-wider">
                      {currentPuja.deity}
                    </p>
                    <h2 className="font-serif text-base sm:text-lg font-bold text-[#261612]">
                      {currentPuja.title}
                    </h2>
                    <p className="text-xs text-stone-600 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                      <span>{currentPuja.temple} • {DESTINATION_NAMES[currentPuja.destination]}</span>
                    </p>
                  </div>
                </div>

                {/* Quick Puja Selector */}
                <div className="space-y-1.5">
                  <label htmlFor="puja-select" className="text-xs font-semibold text-stone-700 block">
                    Selected Puja Ritual
                  </label>
                  <select
                    id="puja-select"
                    value={selectedPujaId}
                    onChange={(e) => setSelectedPujaId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-[#261612] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    {ALL_PUJAS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} — {p.temple} (₹{p.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mode Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Participation Mode
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPujaMode("online")}
                      className={`p-3.5 rounded-xl border text-left transition flex items-start gap-3 ${
                        pujaMode === "online"
                          ? "bg-amber-50/70 border-[#E65100] ring-1 ring-[#E65100]"
                          : "bg-white border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      <Video className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-[#261612]">Online Sankalp Seva</p>
                        <p className="text-xs text-stone-500 mt-0.5">
                          Performed on your behalf with video recording shared via WhatsApp.
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPujaMode("in-person")}
                      className={`p-3.5 rounded-xl border text-left transition flex items-start gap-3 ${
                        pujaMode === "in-person"
                          ? "bg-amber-50/70 border-[#E65100] ring-1 ring-[#E65100]"
                          : "bg-white border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      <MapPin className="w-5 h-5 text-[#7A1B1B] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-[#261612]">In-Person Temple Visit</p>
                        <p className="text-xs text-stone-500 mt-0.5">
                          Attend in person at the temple with coordinated priest assistance.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Packages List */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Select Puja Package
                  </label>
                  <div className="space-y-3">
                    {(currentPuja.packages || []).map((pkg) => {
                      const isSelected = selectedPackage.id === pkg.id;
                      const displayPrice =
                        pujaMode === "online"
                          ? pkg.price
                          : currentPuja.inPersonPrice || pkg.price + 1500;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPackageId(pkg.id)}
                          className={`w-full text-left p-4 rounded-xl border transition ${
                            isSelected
                              ? "bg-amber-50/80 border-[#E65100] ring-2 ring-[#E65100]/25"
                              : "bg-white border-stone-200 hover:border-amber-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-serif text-base font-bold text-[#261612]">
                                  {pkg.name}
                                </span>
                                {pkg.recommended && (
                                  <span className="text-[10px] font-bold bg-[#E65100] text-white px-2 py-0.5 rounded">
                                    Recommended
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-stone-600">{pkg.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-lg font-bold text-[#E65100]">
                                ₹{displayPrice.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>

                          {pkg.features && pkg.features.length > 0 && (
                            <ul className="mt-3 pt-3 border-t border-stone-200/70 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {pkg.features.map((feat, idx) => (
                                <li key={idx} className="flex items-center gap-1.5 text-xs text-stone-700">
                                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: DEVOTEE INFORMATION */}
            {currentStep === 2 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 2: Devotee Information
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Enter the primary devotee details for the Sankalp recitation and booking updates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Primary Devotee Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={devoteeName}
                      onChange={(e) => setDevoteeName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Mobile Number (WhatsApp) <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Email Address <span className="text-stone-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      City <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={devoteeCity}
                      onChange={(e) => setDevoteeCity(e.target.value)}
                      placeholder="e.g. Pune"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      State <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={devoteeState}
                      onChange={(e) => setDevoteeState(e.target.value)}
                      placeholder="e.g. Maharashtra"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Gotra Selector */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Family Gotra <span className="text-red-600">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_GOTRAS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGotra(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                          gotra === g
                            ? "bg-[#7A1B1B] text-white border-[#7A1B1B]"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:border-amber-300"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setGotra("custom")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                        gotra === "custom"
                          ? "bg-[#7A1B1B] text-white border-[#7A1B1B]"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:border-amber-300"
                      }`}
                    >
                      Other Gotra
                    </button>
                  </div>

                  {gotra === "custom" && (
                    <input
                      type="text"
                      value={customGotra}
                      onChange={(e) => setCustomGotra(e.target.value)}
                      placeholder="Enter your family Gotra"
                      className="mt-2 w-full sm:w-80 px-3.5 py-2 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: FAMILY MEMBERS */}
            {currentStep === 3 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 3: Family Members for Sankalp
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Add family members whose names should be included during the Sankalp chanting (optional).
                  </p>
                </div>

                {/* Quick add from saved account members */}
                {savedFamilyMembers && savedFamilyMembers.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-amber-200/80 space-y-2">
                    <p className="text-xs font-semibold text-[#7A1B1B]">
                      Quick Add from Saved Family Profile:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {savedFamilyMembers.map((m) => {
                        const alreadyAdded = familyList.some(
                          (f) => f.name.toLowerCase() === m.name.toLowerCase()
                        );
                        return (
                          <button
                            key={m.id}
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() =>
                              setFamilyList((prev) => [
                                ...prev,
                                { id: `saved-${m.id}-${Date.now()}`, name: m.name, gotra: resolvedGotra },
                              ])
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                              alreadyAdded
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default"
                                : "bg-white text-stone-700 border-stone-300 hover:border-[#E65100]"
                            }`}
                          >
                            {alreadyAdded ? `✓ ${m.name}` : `+ ${m.name} (${m.relationship})`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Add Family Member Form */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-5 space-y-1">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Member Name
                    </label>
                    <input
                      type="text"
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      placeholder="e.g. Sunita Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Gotra <span className="text-stone-400 font-normal">(Defaults to {resolvedGotra})</span>
                    </label>
                    <input
                      type="text"
                      value={newMemberGotra}
                      onChange={(e) => setNewMemberGotra(e.target.value)}
                      placeholder={resolvedGotra}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="button"
                      onClick={handleAddFamilyMember}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#7A1B1B] hover:bg-[#581010] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Member</span>
                    </button>
                  </div>
                </div>

                {/* Added Members List */}
                {familyList.length === 0 ? (
                  <div className="p-6 rounded-xl border border-dashed border-stone-300 text-center text-xs text-stone-500">
                    No additional family members added yet. You can add members above or continue with just the primary devotee.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {familyList.map((member, index) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-stone-50 border border-stone-200"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold flex items-center justify-center">
                            {index + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#261612]">{member.name}</p>
                            <p className="text-xs text-stone-500">Gotra: {member.gotra}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFamilyMember(member.id)}
                          aria-label={`Remove ${member.name}`}
                          className="text-stone-400 hover:text-red-600 p-1.5 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: SANKALP DETAILS */}
            {currentStep === 4 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 4: Sankalp & Schedule Details
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Specify your preferred date, Muhurat, and personal Sankalp intention.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Preferred Puja Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      min={todayDate}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Preferred Muhurat Slot
                    </label>
                    <select
                      value={muhurat}
                      onChange={(e) => setMuhurat(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      {MUHURAT_SLOTS.map((slot) => (
                        <option key={slot.label} value={slot.label}>
                          {slot.label} ({slot.time})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Puja Purpose / Sankalp <span className="text-red-600">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SANKALP_PURPOSES.map((purpose) => (
                      <button
                        key={purpose}
                        type="button"
                        onClick={() => setSankalpPurpose(purpose)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                          sankalpPurpose === purpose
                            ? "bg-[#7A1B1B] text-white border-[#7A1B1B]"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:border-amber-300"
                        }`}
                      >
                        {purpose}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Special Prayer or Intention <span className="text-stone-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={specialPrayer}
                    onChange={(e) => setSpecialPrayer(e.target.value)}
                    placeholder="Share any specific prayer or family occasion you would like remembered in the Sankalp..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Additional Instructions <span className="text-stone-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={additionalInstructions}
                    onChange={(e) => setAdditionalInstructions(e.target.value)}
                    placeholder="Pronunciation notes, preferred language, or special requests..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>
            )}

            {/* STEP 5: CHADHAVA / OFFERINGS */}
            {currentStep === 5 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 5: Temple Chadhava Offerings
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Select optional sacred offerings specific to{" "}
                    <strong className="text-[#7A1B1B]">{DESTINATION_NAMES[currentPuja.destination]}</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {templeChadhava.map((item) => {
                    const qty = chadhavaQuantities[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition ${
                          qty > 0
                            ? "bg-amber-50/70 border-[#E65100] ring-1 ring-[#E65100]/30"
                            : "bg-white border-stone-200"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-semibold text-stone-500 uppercase">
                              {item.category}
                            </span>
                            <h3 className="text-sm font-bold text-[#261612] leading-snug">
                              {item.name}
                            </h3>
                            <p className="text-xs text-stone-500 mt-0.5 line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                          <span className="text-base font-bold text-[#E65100]">
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateChadhavaQty(item, 1)}
                              className="px-3.5 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-amber-100 text-[#7A1B1B] border border-amber-300 text-xs font-semibold transition"
                            >
                              + Add Offering
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 bg-white border border-[#E65100] rounded-lg px-2 py-1">
                              <button
                                type="button"
                                onClick={() => updateChadhavaQty(item, -1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="p-0.5 text-[#E65100] hover:bg-amber-50 rounded"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-bold w-5 text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateChadhavaQty(item, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="p-0.5 text-[#E65100] hover:bg-amber-50 rounded"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: PRASAD DELIVERY */}
            {currentStep === 6 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 6: Prasad Delivery Details
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    {currentPuja.includesPrasad
                      ? "Provide the Indian delivery address where the sanctified Prasad box should be shipped."
                      : "Physical Prasad delivery is not included with this ritual."}
                  </p>
                </div>

                {!currentPuja.includesPrasad ? (
                  <div className="p-5 rounded-xl bg-[#FAF6EE] border border-amber-200 flex items-start gap-3">
                    <Package className="w-5 h-5 text-[#7A1B1B] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#261612]">
                        No Shipping Address Required
                      </p>
                      <p className="text-xs sm:text-sm text-stone-600">
                        This Puja is a temple Sankalp and video seva without physical Prasad dispatch. Click Continue to review your booking.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsDevotee}
                        onChange={(e) => setSameAsDevotee(e.target.checked)}
                        className="rounded border-stone-300 text-[#E65100] focus:ring-[#D4AF37]"
                      />
                      <span>Receiver is same as Primary Devotee ({devoteeName || "Devotee"})</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          Receiver Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={prasadReceiverName}
                          onChange={(e) => setPrasadReceiverName(e.target.value)}
                          placeholder="Full name of receiver"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          Receiver Mobile Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={prasadMobile}
                          onChange={(e) => setPrasadMobile(e.target.value.replace(/\D/g, ""))}
                          placeholder="10-digit mobile number"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          Full Delivery Address <span className="text-red-600">*</span>
                        </label>
                        <textarea
                          rows={2}
                          value={prasadAddress}
                          onChange={(e) => setPrasadAddress(e.target.value)}
                          placeholder="House/Flat No., Building, Street, Locality, Landmark"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          PIN Code <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          value={prasadPincode}
                          onChange={(e) => setPrasadPincode(e.target.value.replace(/\D/g, ""))}
                          placeholder="6-digit PIN code"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          City <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={prasadCity}
                          onChange={(e) => setPrasadCity(e.target.value)}
                          placeholder="City"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="text-xs font-semibold text-stone-700 block">
                          State <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={prasadState}
                          onChange={(e) => setPrasadState(e.target.value)}
                          placeholder="State"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 7: BOOKING REVIEW */}
            {currentStep === 7 && (
              <div className="space-y-5">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 7: Review Your Booking
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Verify all details carefully before proceeding. Click Edit on any section to make changes.
                  </p>
                </div>

                {/* Puja & Package */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Puja & Package
                    </h3>
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  <p className="font-serif text-base font-bold text-[#261612]">{currentPuja.title}</p>
                  <p className="text-xs text-stone-600">{currentPuja.temple}</p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-semibold text-[#7A1B1B]">
                      {selectedPackage.name} ({pujaMode === "online" ? "Online Sankalp" : "In-Person"})
                    </span>
                    <span className="font-bold text-[#261612]">₹{packagePrice.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Devotee & Family */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Devotee & Family
                    </h3>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" /> Edit Devotee
                      </button>
                      <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" /> Edit Family
                      </button>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 text-stone-700">
                    <p><strong>Primary Devotee:</strong> {devoteeName} (Gotra: {resolvedGotra})</p>
                    <p><strong>Contact:</strong> {mobile}{email ? ` • ${email}` : ""}</p>
                    <p><strong>Location:</strong> {devoteeCity}, {devoteeState}</p>
                    {familyList.length > 0 && (
                      <p>
                        <strong>Family Members:</strong>{" "}
                        {familyList.map((m) => `${m.name} (${m.gotra})`).join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                {/* Sankalp Details */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Sankalp & Schedule
                    </h3>
                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  <div className="text-xs space-y-1 text-stone-700">
                    <p><strong>Date & Muhurat:</strong> {preferredDate} • {muhurat}</p>
                    <p><strong>Sankalp Purpose:</strong> {sankalpPurpose}</p>
                    {specialPrayer && <p><strong>Special Prayer:</strong> {specialPrayer}</p>}
                    {additionalInstructions && <p><strong>Instructions:</strong> {additionalInstructions}</p>}
                  </div>
                </div>

                {/* Chadhava */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Chadhava Offerings
                    </h3>
                    <button
                      type="button"
                      onClick={() => goToStep(5)}
                      className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  {selectedChadhavaItems.length === 0 ? (
                    <p className="text-xs text-stone-500">No additional Chadhava offerings selected.</p>
                  ) : (
                    <div className="space-y-1.5 text-xs">
                      {selectedChadhavaItems.map((c) => (
                        <div key={c.id} className="flex justify-between text-stone-700">
                          <span>{c.name} × {c.quantity}</span>
                          <span className="font-semibold">₹{c.lineTotal.toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Prasad Delivery */}
                {currentPuja.includesPrasad && (
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                        Prasad Delivery Address
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToStep(6)}
                        className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" /> Edit
                      </button>
                    </div>
                    <div className="text-xs text-stone-700 space-y-0.5">
                      <p className="font-semibold">{prasadReceiverName} ({prasadMobile})</p>
                      <p>{prasadAddress}</p>
                      <p>{prasadCity}, {prasadState} – {prasadPincode}</p>
                    </div>
                  </div>
                )}

                {/* Total Breakdown */}
                <div className="p-4 rounded-xl bg-[#FAF6EE] border border-amber-300 space-y-2 text-sm">
                  <div className="flex justify-between text-xs text-stone-600">
                    <span>Puja Package ({selectedPackage.name})</span>
                    <span>₹{packagePrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs text-stone-600">
                    <span>Chadhava Offerings</span>
                    <span>₹{chadhavaTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs text-stone-600">
                    <span>Prasad Delivery</span>
                    <span>{currentPuja.includesPrasad ? "Included (₹0)" : "Not applicable"}</span>
                  </div>
                  <div className="pt-2 border-t border-amber-200 flex justify-between font-bold text-base text-[#261612]">
                    <span>Final Payable Total</span>
                    <span className="text-[#E65100]">₹{finalTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 8: CONFIRMATION / PAYMENT (FRONTEND-READY HANDOFF) */}
            {currentStep === 8 && (
              <div className="space-y-6">
                <div className="border-b border-stone-100 pb-4">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Step 8: Payment & Booking Submission
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Your booking details are complete and ready for payment gateway handoff.
                  </p>
                </div>

                {/* Honest Backend/Payment Status Notice */}
                <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" />
                  <div className="space-y-1.5 text-xs sm:text-sm text-stone-800">
                    <p className="font-bold text-[#7A1B1B]">
                      Payment Gateway & Backend Persistence Pending Integration
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      This frontend booking journey is complete and validated. Live online payment (UPI/Card) and order confirmation require connecting the NestJS backend APIs (<code className="bg-white px-1 py-0.5 rounded border border-amber-200">POST /api/bookings</code>, <code className="bg-white px-1 py-0.5 rounded border border-amber-200">POST /api/payments/create-order</code>, <code className="bg-white px-1 py-0.5 rounded border border-amber-200">POST /api/payments/verify</code>). No simulated payment or placeholder order ID has been generated.
                    </p>
                  </div>
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-3">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <span className="text-xs font-semibold text-stone-500 uppercase">Booking Summary</span>
                    <span className="text-lg font-bold text-[#E65100]">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="text-xs text-stone-700 space-y-1">
                    <p><strong>Puja:</strong> {currentPuja.title} ({currentPuja.temple})</p>
                    <p><strong>Package:</strong> {selectedPackage.name}</p>
                    <p><strong>Primary Devotee:</strong> {devoteeName} • Gotra: {resolvedGotra}</p>
                    <p><strong>Schedule:</strong> {preferredDate} • {muhurat}</p>
                    {selectedChadhavaItems.length > 0 && (
                      <p>
                        <strong>Chadhava:</strong>{" "}
                        {selectedChadhavaItems.map((c) => `${c.name} (×${c.quantity})`).join(", ")}
                      </p>
                    )}
                    {currentPuja.includesPrasad && (
                      <p>
                        <strong>Prasad Delivery:</strong> {prasadReceiverName}, {prasadCity} – {prasadPincode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Export / Copy Actions for Handoff */}
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 rounded-lg bg-[#7A1B1B] hover:bg-[#581010] text-white text-xs font-semibold flex items-center gap-2 transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Booking Payload (JSON)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="px-4 py-2.5 rounded-lg bg-[#FAF6EE] hover:bg-amber-100 text-[#7A1B1B] border border-amber-300 text-xs font-semibold flex items-center gap-2 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Booking Summary</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(7)}
                    className="px-4 py-2.5 rounded-lg bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 text-xs font-semibold transition"
                  >
                    Back to Review
                  </button>
                </div>
              </div>
            )}

            {/* Step Navigation Footer */}
            {currentStep < 8 && (
              <div className="pt-5 border-t border-stone-200 flex items-center justify-between gap-3">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(currentStep - 1)}
                    className="px-4 py-2.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <Link
                    href={`/pujas/${currentPuja.id}`}
                    className="px-4 py-2.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Puja Details</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => goToStep(currentStep + 1)}
                  className="px-6 py-2.5 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-xs transition"
                >
                  <span>
                    {currentStep === 7 ? "Proceed to Payment Step" : "Save & Continue"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Sticky Live Booking Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 bg-white rounded-2xl border border-amber-200/90 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 className="font-serif text-base font-bold text-[#261612]">
                Booking Summary
              </h2>
              <span className="text-[11px] font-semibold text-[#7A1B1B] bg-amber-50 px-2 py-0.5 rounded">
                {pujaMode === "online" ? "Online Sankalp" : "In-Person"}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={currentPuja.image}
                alt={currentPuja.title}
                className="w-14 h-14 rounded-lg object-cover border border-stone-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-serif text-sm font-bold text-[#261612] leading-snug">
                  {currentPuja.title}
                </p>
                <p className="text-[11px] text-stone-500 mt-0.5 truncate">
                  {currentPuja.temple}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
              <div className="flex justify-between text-stone-700">
                <span>{selectedPackage.name}</span>
                <span className="font-semibold">₹{packagePrice.toLocaleString("en-IN")}</span>
              </div>

              {selectedChadhavaItems.map((item) => (
                <div key={item.id} className="flex justify-between text-stone-600">
                  <span className="truncate pr-2">{item.name} × {item.quantity}</span>
                  <span className="font-medium shrink-0">₹{item.lineTotal.toLocaleString("en-IN")}</span>
                </div>
              ))}

              <div className="flex justify-between text-stone-600">
                <span>Prasad Delivery</span>
                <span>{currentPuja.includesPrasad ? "Included" : "N/A"}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-200 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-stone-600">Total Dakshina</span>
              <span className="text-xl font-bold text-[#E65100]">
                ₹{finalTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="pt-2 border-t border-stone-100 space-y-1.5 text-[11px] text-stone-500">
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Performed in your family Gotra</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                <span>Support: 1800-VEDA-TIRTH</span>
              </p>
            </div>
          </aside>
        </div>
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function PujaBookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center text-stone-600 text-sm font-serif">
          Loading Puja Booking...
        </div>
      }
    >
      <PujaBookingContent />
    </Suspense>
  );
}
