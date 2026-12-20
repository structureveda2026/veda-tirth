"use client";

import React, { useState, useEffect, useMemo, useRef, Suspense } from "react";
import Loading from "@/app/loading";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useAccount } from "@/context/AccountContext";
import {
  ALL_PUJAS,
  PujaOffering,
  getPackagePrice,
  getPujaRitualType,
} from "@/data/pujaData";
import { getChadhavaByDestination } from "@/data/chadhavaData";
import { toast } from "sonner";
import {
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  User,
  Users,
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  Check,
  Flame,
  Plus,
  X,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Package,
  Video,
  Info,
} from "lucide-react";

const DRAFT_STORAGE_KEY = "vedatirth_puja_booking_draft_v1";

const TIME_SLOTS = [
  { id: "morning", label: "Morning Mangala (06:00 AM – 08:30 AM)", cutoffHour: 8 },
  { id: "noon", label: "Madhyahna Bhog (11:30 AM – 01:00 PM)", cutoffHour: 13 },
  { id: "evening", label: "Sandhya Aarti (06:30 PM – 08:30 PM)", cutoffHour: 20 },
];

const SANKALP_WISHES = [
  "Sarva Kalyan / General",
  "Health & Longevity",
  "Prosperity & Career",
  "Marriage & Relationships",
  "Peace & Spiritual Growth",
  "Pitru Shanti",
];

function formatBookingDate(dateStr: string): string {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return dateStr;
  const [, y, m, d] = match;
  const dateObj = new Date(Number(y), Number(m) - 1, Number(d));
  if (Number.isNaN(dateObj.getTime())) return dateStr;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}, ${days[dateObj.getDay()]}`;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const { isAuthenticated, devotee, familyMembers: savedFamily, addresses, addOrder } = useAccount();

  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState("");

  // Mode & Puja & Package
  const [mode, setMode] = useState<"online" | "in-person">("online");
  const [selectedPujaId, setSelectedPujaId] = useState<string>(ALL_PUJAS[0].id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>("");

  // Step 1: Date & Slot
  const [pujaDate, setPujaDate] = useState<string>("");
  const [pujaSlot, setPujaSlot] = useState<string>("");

  // Step 2: Devotee, Family, Sankalp + Pitru/Dosh fields
  const [devoteeName, setDevoteeName] = useState("");
  const [devoteePhone, setDevoteePhone] = useState("");
  const [devoteeEmail, setDevoteeEmail] = useState("");
  const [gotra, setGotra] = useState("");
  const [familyMemberInput, setFamilyMemberInput] = useState("");
  const [familyList, setFamilyList] = useState<string[]>([]);
  const [sankalpWish, setSankalpWish] = useState(SANKALP_WISHES[0]);

  // Pitru fields
  const [ancestorName, setAncestorName] = useState("");
  const [ancestorRelation, setAncestorRelation] = useState("");
  const [ancestorTithi, setAncestorTithi] = useState("");

  // Dosh fields
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");

  // Step 3: Chadhava + Prasad / In-Person Visit
  const [selectedChadhavaIds, setSelectedChadhavaIds] = useState<string[]>([]);
  const [wantPrasadShipping, setWantPrasadShipping] = useState<boolean>(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [attendeeCount, setAttendeeCount] = useState<number>(2);

  // Inline Errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLDivElement>(null);

  const selectedPuja: PujaOffering = useMemo(
    () => ALL_PUJAS.find((p) => p.id === selectedPujaId || p.slug === selectedPujaId) || ALL_PUJAS[0],
    [selectedPujaId]
  );

  const ritualType = useMemo(() => getPujaRitualType(selectedPuja), [selectedPuja]);

  const packages = selectedPuja.packages || [];
  const selectedPackage = useMemo(
    () => packages.find((p) => p.id === selectedPackageId) || packages.find((p) => p.recommended) || packages[0],
    [packages, selectedPackageId]
  );

  const templeChadhava = useMemo(
    () => getChadhavaByDestination(selectedPuja.destination),
    [selectedPuja.destination]
  );

  const chadhavaTotal = useMemo(
    () =>
      selectedChadhavaIds.reduce((sum, id) => {
        const found = templeChadhava.find((c) => c.id === id);
        return sum + (found ? found.price : 0);
      }, 0),
    [selectedChadhavaIds, templeChadhava]
  );

  const packageDakshina = selectedPackage ? getPackagePrice(selectedPackage, mode) : 0;
  const totalDakshina = packageDakshina + chadhavaTotal;

  const isPreselectedPuja = Boolean(searchParams.get("puja"));

  // Hydrate from sessionStorage & URL query params
  useEffect(() => {
    let loadedDraft: Record<string, unknown> | null = null;
    try {
      const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) loadedDraft = JSON.parse(raw);
    } catch {
      // ignore
    }

    const qPuja = searchParams.get("puja");
    const qMode = searchParams.get("mode");
    const qPkg = searchParams.get("package");
    const qChadhava = searchParams.get("chadhava");

    if (loadedDraft && (!qPuja || loadedDraft.selectedPujaId === qPuja)) {
      if (typeof loadedDraft.step === "number" && loadedDraft.step >= 1 && loadedDraft.step <= 4) {
        setStep(loadedDraft.step as 1 | 2 | 3 | 4);
      }
      if (loadedDraft.mode === "online" || loadedDraft.mode === "in-person") setMode(loadedDraft.mode);
      if (typeof loadedDraft.selectedPujaId === "string") setSelectedPujaId(loadedDraft.selectedPujaId);
      if (typeof loadedDraft.selectedPackageId === "string") setSelectedPackageId(loadedDraft.selectedPackageId);
      if (typeof loadedDraft.pujaDate === "string") setPujaDate(loadedDraft.pujaDate);
      if (typeof loadedDraft.pujaSlot === "string") setPujaSlot(loadedDraft.pujaSlot);
      if (typeof loadedDraft.devoteeName === "string") setDevoteeName(loadedDraft.devoteeName);
      if (typeof loadedDraft.devoteePhone === "string") setDevoteePhone(loadedDraft.devoteePhone);
      if (typeof loadedDraft.devoteeEmail === "string") setDevoteeEmail(loadedDraft.devoteeEmail);
      if (typeof loadedDraft.gotra === "string") setGotra(loadedDraft.gotra);
      if (Array.isArray(loadedDraft.familyList)) setFamilyList(loadedDraft.familyList as string[]);
      if (typeof loadedDraft.sankalpWish === "string") setSankalpWish(loadedDraft.sankalpWish);
      if (typeof loadedDraft.ancestorName === "string") setAncestorName(loadedDraft.ancestorName);
      if (typeof loadedDraft.ancestorRelation === "string") setAncestorRelation(loadedDraft.ancestorRelation);
      if (typeof loadedDraft.ancestorTithi === "string") setAncestorTithi(loadedDraft.ancestorTithi);
      if (typeof loadedDraft.birthDate === "string") setBirthDate(loadedDraft.birthDate);
      if (typeof loadedDraft.birthTime === "string") setBirthTime(loadedDraft.birthTime);
      if (typeof loadedDraft.birthPlace === "string") setBirthPlace(loadedDraft.birthPlace);
      if (Array.isArray(loadedDraft.selectedChadhavaIds)) setSelectedChadhavaIds(loadedDraft.selectedChadhavaIds as string[]);
      if (typeof loadedDraft.wantPrasadShipping === "boolean") setWantPrasadShipping(loadedDraft.wantPrasadShipping);
      if (typeof loadedDraft.recipientName === "string") setRecipientName(loadedDraft.recipientName);
      if (typeof loadedDraft.recipientPhone === "string") setRecipientPhone(loadedDraft.recipientPhone);
      if (typeof loadedDraft.addressLine === "string") setAddressLine(loadedDraft.addressLine);
      if (typeof loadedDraft.city === "string") setCity(loadedDraft.city);
      if (typeof loadedDraft.pincode === "string") setPincode(loadedDraft.pincode);
      if (typeof loadedDraft.attendeeCount === "number") setAttendeeCount(loadedDraft.attendeeCount);
    }

    if (qPuja) {
      const found = ALL_PUJAS.find((p) => p.id === qPuja || p.slug === qPuja);
      if (found) setSelectedPujaId(found.id);
    }
    if (qMode === "online" || qMode === "in-person") {
      setMode(qMode);
    }
    if (qPkg) {
      setSelectedPackageId(qPkg);
    }
    if (qChadhava) {
      setSelectedChadhavaIds(qChadhava.split(",").filter(Boolean));
    }

    setHydrated(true);
  }, [searchParams]);

  // Set default Sankalp wish for Pitru pujas
  useEffect(() => {
    if (ritualType === "pitru" && sankalpWish !== "Pitru Shanti") {
      setSankalpWish("Pitru Shanti");
    }
  }, [ritualType]);

  // Prefill ONLY from logged-in user's own profile & saved address (never hardcoded demo data)
  useEffect(() => {
    if (!hydrated || !isAuthenticated || !devotee) return;
    setDevoteeName((prev) => prev || devotee.fullName);
    setDevoteePhone((prev) => prev || devotee.phone);
    setGotra((prev) => prev || devotee.primaryGotra || "");
    if (addresses.length > 0) {
      const defAddr = addresses.find((a) => a.isDefault) || addresses[0];
      if (defAddr) {
        setRecipientName((prev) => prev || defAddr.fullName);
        setRecipientPhone((prev) => prev || defAddr.phone);
        setAddressLine((prev) => prev || defAddr.streetAddress);
        setCity((prev) => prev || defAddr.city);
        setPincode((prev) => prev || defAddr.pincode);
      }
    }
  }, [hydrated, isAuthenticated, devotee, addresses]);

  // Persist draft in sessionStorage
  useEffect(() => {
    if (!hydrated || bookingConfirmed) return;
    try {
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          step,
          mode,
          selectedPujaId,
          selectedPackageId,
          pujaDate,
          pujaSlot,
          devoteeName,
          devoteePhone,
          devoteeEmail,
          gotra,
          familyList,
          sankalpWish,
          ancestorName,
          ancestorRelation,
          ancestorTithi,
          birthDate,
          birthTime,
          birthPlace,
          selectedChadhavaIds,
          wantPrasadShipping,
          recipientName,
          recipientPhone,
          addressLine,
          city,
          pincode,
          attendeeCount,
        })
      );
    } catch {
      // ignore
    }
  }, [
    hydrated,
    bookingConfirmed,
    step,
    mode,
    selectedPujaId,
    selectedPackageId,
    pujaDate,
    pujaSlot,
    devoteeName,
    devoteePhone,
    devoteeEmail,
    gotra,
    familyList,
    sankalpWish,
    ancestorName,
    ancestorRelation,
    ancestorTithi,
    birthDate,
    birthTime,
    birthPlace,
    selectedChadhavaIds,
    wantPrasadShipping,
    recipientName,
    recipientPhone,
    addressLine,
    city,
    pincode,
    attendeeCount,
  ]);

  const todayIso = getTodayIso();
  const currentHour = new Date().getHours();

  const isSlotDisabled = (slotId: string, cutoffHour: number) => {
    if (ritualType === "festival") return false;
    if (pujaDate === todayIso) {
      return currentHour >= cutoffHour;
    }
    return false;
  };

  const focusFirstError = (newErrors: Record<string, string>) => {
    const firstKey = Object.keys(newErrors)[0];
    if (!firstKey) return;
    setTimeout(() => {
      const el = document.getElementById(`field-${firstKey}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
    }, 50);
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (ritualType !== "festival") {
      if (!pujaDate) {
        nextErrors.pujaDate = "Please select a puja date / कृपया पूजा की तिथि चुनें";
      } else if (pujaDate < todayIso) {
        nextErrors.pujaDate = "Past dates cannot be selected / पुरानी तिथि मान्य नहीं है";
      }
    }
    if (!pujaSlot) {
      nextErrors.pujaSlot = "Please select a muhurat slot / कृपया मुहूर्त समय चुनें";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!devoteeName.trim()) {
      nextErrors.devoteeName = "Enter devotee name / कृपया यजमान का नाम लिखें";
    }
    const cleanPhone = devoteePhone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.devoteePhone = "Enter valid 10-digit Indian mobile / 10 अंकों का मान्य मोबाइल नंबर लिखें";
    }
    const trimmedGotra = gotra.trim();
    if (trimmedGotra) {
      if (!/^[A-Za-z\s]+$/.test(trimmedGotra)) {
        nextErrors.gotra = "Gotra must contain letters and spaces only";
      } else if (trimmedGotra.length > 30) {
        nextErrors.gotra = "Gotra must be 30 characters or fewer";
      }
    }
    if (ritualType === "pitru") {
      if (!ancestorName.trim()) {
        nextErrors.ancestorName = "Enter ancestor name / पूर्वज का नाम लिखें";
      }
      if (!ancestorRelation.trim()) {
        nextErrors.ancestorRelation = "Enter relation / संबंध लिखें";
      }
    }
    if (ritualType === "dosh") {
      if (!birthDate) {
        nextErrors.birthDate = "Enter birth date / जन्म तिथि लिखें";
      }
      if (!birthPlace.trim()) {
        nextErrors.birthPlace = "Enter birth place / जन्म स्थान लिखें";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const needsPrasadAddress =
    selectedPuja.includesPrasad && (mode === "online" || wantPrasadShipping);

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (needsPrasadAddress) {
      if (!recipientName.trim()) {
        nextErrors.recipientName = "Enter recipient name / प्राप्तकर्ता का नाम लिखें";
      }
      const cleanRPhone = recipientPhone.replace(/\D/g, "");
      if (!/^[6-9]\d{9}$/.test(cleanRPhone)) {
        nextErrors.recipientPhone = "Enter valid 10-digit mobile / 10 अंकों का मान्य नंबर लिखें";
      }
      if (!addressLine.trim()) {
        nextErrors.addressLine = "Enter delivery address / पूरा पता लिखें";
      }
      if (!city.trim()) {
        nextErrors.city = "Enter city / शहर का नाम लिखें";
      }
      if (!/^\d{6}$/.test(pincode.trim())) {
        nextErrors.pincode = "Enter valid 6-digit PIN / 6 अंकों का पिन कोड लिखें";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setStep(4);
  };

  const addFamilyMember = () => {
    const trimmed = familyMemberInput.trim();
    if (!trimmed) return;
    const exists = familyList.some((m) => m.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      toast.error("Duplicate family member / यह नाम पहले से जुड़ा है");
      return;
    }
    setFamilyList((prev) => [...prev, trimmed]);
    setFamilyMemberInput("");
  };

  const copySameAsDevotee = () => {
    setRecipientName(devoteeName);
    setRecipientPhone(devoteePhone);
    toast.success("Copied devotee name & phone");
  };

  const toggleChadhava = (id: string) => {
    setSelectedChadhavaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmBooking = () => {
    const orderId = `VT-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderId(orderId);

    addOrder({
      orderId,
      orderType: "puja",
      templeName: selectedPuja.temple,
      templeHindi: selectedPuja.hindiTitle,
      deityName: selectedPuja.deity,
      templeImage: selectedPuja.image,
      orderDate: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      devoteeName: devoteeName.trim(),
      devoteePhone: devoteePhone.trim(),
      gotra: gotra.trim() || "Kashyap",
      occasion: sankalpWish,
      destinationCity: needsPrasadAddress ? city.trim() : selectedPuja.destination,
      destinationPincode: needsPrasadAddress ? pincode.trim() : "000000",
      address: needsPrasadAddress
        ? `${addressLine.trim()}, ${city.trim()} - ${pincode.trim()}`
        : `In-Person Temple Visit (${selectedPuja.temple})`,
      currentStatus: "Request Received",
      currentStatusHindi: "अनुरोध प्राप्त",
      currentStepIndex: 1,
      courierName: mode === "online" ? "WhatsApp & Prasad Courier" : "In-Person Temple Seva",
      awbNumber: orderId,
      courierTrackingUrl: "/track-order",
      estimatedDelivery:
        ritualType === "festival"
          ? selectedPuja.fixedFestivalDate || "Festival Tithi"
          : pujaDate,
      tamperSealId: `SEAL-${orderId}`,
      amount: totalDakshina,
      pujaMode: mode,
      sankalpTierName: selectedPackage?.name,
      muhuratSlot: pujaSlot,
      familyMembersList: familyList,
      items: [
        {
          name: `${selectedPuja.title} (${selectedPackage?.name || "Sankalp"})`,
          hindiName: selectedPuja.hindiTitle,
          quantity: 1,
          weight: mode === "online" ? "Online Sankalp" : `In-Person (${attendeeCount} Devotees)`,
          image: selectedPuja.image,
        },
      ],
    });

    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }

    setBookingConfirmed(true);
    toast.success("Booking request submitted! Our team will contact you on WhatsApp.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* Compact Top Header */}
      <section className="bg-[#FFFFFF] text-[#111111] py-5 border-b border-[#EAEAEA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {isPreselectedPuja && (
              <img
                src={selectedPuja.image}
                alt={selectedPuja.title}
                className="w-12 h-12 rounded-[10px] object-cover border border-[#EAEAEA] shrink-0"
              />
            )}
            <div>
              <p className="text-[14px] font-semibold text-[#C62828] uppercase tracking-wider">
                {mode === "online" ? "Online Sankalp" : "In-Person Mandir Seva"}
              </p>
              <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
                {selectedPuja.title}
              </h1>
              <p className="text-[14px] text-[#555555] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C62828]" />
                <span>{selectedPuja.temple}</span>
              </p>
            </div>
          </div>

          {!isPreselectedPuja && (
            <div className="sm:w-64">
              <select
                aria-label="Select Puja"
                value={selectedPuja.id}
                onChange={(e) => {
                  setSelectedPujaId(e.target.value);
                  setSelectedPackageId("");
                  setErrors({});
                }}
                className="w-full min-h-[44px] rounded-[10px] bg-[#FFFFFF] border border-[#EAEAEA] text-[#111111] text-[14px] font-semibold px-3 py-2 focus:outline-none focus:border-[#111111]"
              >
                {ALL_PUJAS.map((p) => (
                  <option key={p.id} value={p.id} className="text-[#111111]">
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </section>

      {/* 4-Step Progress Bar */}
      {!bookingConfirmed && (
        <div className="bg-[#FFF8DB] border-b border-[#EAEAEA] py-3">
          <div className="max-w-4xl mx-auto px-4">
            {/* Mobile Compact Progress Indicator */}
            <div className="md:hidden space-y-2">
              <div className="flex items-center justify-between text-[14px] font-semibold text-[#111111]">
                <span>
                  Step {step} of 4 ·{" "}
                  {step === 1
                    ? "Package & Date"
                    : step === 2
                    ? "Devotee & Sankalp"
                    : step === 3
                    ? mode === "in-person"
                      ? "Visit & Chadhava"
                      : "Chadhava & Prasad"
                    : "Review & Pay"}
                </span>
                <span className="text-[#555555]">{Math.round((step / 4) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-[#FFFFFF] rounded-[4px] border border-[#EAEAEA] overflow-hidden">
                <div
                  className="h-full bg-[#FFD21F] transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Desktop 4-Step Bar */}
            <div className="hidden md:grid grid-cols-4 gap-3">
              {[
                { id: 1, label: "1. Package & Date" },
                { id: 2, label: "2. Devotee & Sankalp" },
                { id: 3, label: mode === "in-person" ? "3. Visit & Chadhava" : "3. Chadhava & Prasad" },
                { id: 4, label: "4. Review & Pay" },
              ].map((s) => {
                const active = step === s.id;
                const done = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (s.id < step) setStep(s.id as 1 | 2 | 3 | 4);
                    }}
                    className={`min-h-[44px] px-2.5 py-2 rounded-[10px] text-[14px] font-semibold flex items-center justify-center gap-1 border transition ${
                      active
                        ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                        : done
                        ? "bg-[#FFF8DB] text-[#111111] border-[#E5E5E5] cursor-pointer"
                        : "bg-[#FFFFFF] text-[#555555] border-[#EAEAEA]"
                    }`}
                  >
                    {done && <Check className="w-3 h-3 shrink-0" />}
                    <span className="truncate">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main ref={formRef} className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-28 md:pb-10">
        {bookingConfirmed ? (
          <div className="bg-white rounded-2xl border-2 border-[#D9A441] p-6 sm:p-8 text-center space-y-5 shadow-md max-w-2xl mx-auto">
            <div className="w-14 h-14 mx-auto rounded-[8px] bg-[#FFF8DB] text-[#111111] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="font-sans text-2xl font-semibold text-[#111111]">
                Puja Request Received
              </h2>
              <p className="text-sm text-[#555555] mt-1">
                Reference ID: <strong className="text-[#C62828]">{confirmedOrderId}</strong>
              </p>
              {(pujaDate || selectedPuja.fixedFestivalDate) && (
                <p className="text-sm text-[#555555] mt-1">
                  Date:{" "}
                  <strong className="text-[#111111]">
                    {ritualType === "festival"
                      ? selectedPuja.fixedFestivalDate || "Fixed Panchang Tithi"
                      : formatBookingDate(pujaDate)}
                  </strong>
                  {pujaSlot ? ` · ${pujaSlot}` : ""}
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] font-medium text-[#111111] flex items-start gap-2.5 text-left">
              <Info className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
              <span>
                Online payment coming soon, our team will contact you on WhatsApp ({devoteePhone}) to complete your Dakshina and confirm your Muhurat.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                href="/track-order"
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#C62828] text-white font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Track Request</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="min-h-[44px] px-6 py-2.5 rounded-xl border border-[#EAEAEA] text-[#555555] font-bold text-sm inline-flex items-center justify-center"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Form Column */}
            <div className="lg:col-span-8 space-y-5">
              {/* STEP 1: PACKAGE + DATE/SLOT */}
              {step === 1 && (
                <div className="space-y-5">
                  {/* Mode Switcher */}
                  <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 space-y-2.5">
                    <label className="block text-[14px] font-bold text-[#111111] uppercase tracking-wider">
                      Participation Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setMode("online")}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-[14px] sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer ${
                          mode === "online"
                            ? "bg-[#FFF8DB] border-[#111111] text-[#C62828]"
                            : "bg-white border-[#EAEAEA] text-[#555555]"
                        }`}
                      >
                        <Video className="w-4 h-4 shrink-0" />
                        <span>Online Sankalp</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode("in-person")}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-[14px] sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer ${
                          mode === "in-person"
                            ? "bg-[#FFF8DB] border-[#111111] text-[#C62828]"
                            : "bg-white border-[#EAEAEA] text-[#555555]"
                        }`}
                      >
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>In-Person Mandir</span>
                      </button>
                    </div>
                  </div>

                  {/* Package Selection */}
                  <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-3">
                    <h2 className="font-sans text-lg font-bold text-[#111111]">
                      Select Package ({mode === "online" ? "Online" : "In-Person"})
                    </h2>
                    <div className="space-y-2.5">
                      {packages.map((pkg) => {
                        const isSelected = selectedPackage?.id === pkg.id;
                        const pkgPrice = getPackagePrice(pkg, mode);
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition cursor-pointer flex items-start justify-between gap-3 ${
                              isSelected
                                ? "bg-[#FFF8DB] border-[#111111] shadow-xs"
                                : "bg-white border-[#EAEAEA] hover:border-[#D9A441]"
                            }`}
                          >
                            <div className="space-y-1">
                              <p className="font-bold text-sm sm:text-base text-[#111111]">
                                {pkg.name}
                              </p>
                              <p className="text-[14px] text-[#555555]">{pkg.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-[14px] text-[#555555] block uppercase font-semibold">
                                Dakshina
                              </span>
                              <span className="text-lg font-black text-[#111111]">
                                ₹{pkgPrice.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date & Muhurat Slot */}
                  <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-4">
                    <h2 className="font-sans text-lg font-bold text-[#111111]">
                      Select Puja Date &amp; Slot
                    </h2>

                    {ritualType === "festival" ? (
                      <div className="p-3.5 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/60 text-[14px] sm:text-sm">
                        <p className="font-bold text-[#C62828]">
                          Fixed Festival Date:{" "}
                          {selectedPuja.fixedFestivalDate || "Fixed Panchang Tithi (Confirmed on WhatsApp)"}
                        </p>
                        <p className="text-[14px] text-[#555555] mt-0.5">
                          Festival pujas are performed only on the designated Panchang tithi.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="field-pujaDate"
                          className="block text-[14px] font-bold text-[#111111] mb-1.5"
                        >
                          Preferred Puja Date *
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="field-pujaDate"
                            type="date"
                            min={todayIso}
                            value={pujaDate}
                            onChange={(e) => {
                              setPujaDate(e.target.value);
                              setPujaSlot("");
                              setErrors((prev) => ({ ...prev, pujaDate: "" }));
                            }}
                            className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm focus:outline-none focus:border-[#111111]"
                          />
                        </div>
                        {errors.pujaDate && (
                          <p className="text-[14px] text-red-700 font-semibold mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.pujaDate}</span>
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="block text-[14px] font-bold text-[#111111] mb-1.5">
                        Select Muhurat Slot *
                      </label>
                      <div id="field-pujaSlot" tabIndex={-1} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const disabled = isSlotDisabled(slot.id, slot.cutoffHour);
                          const isSelected = pujaSlot === slot.label;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={disabled}
                              onClick={() => {
                                setPujaSlot(slot.label);
                                setErrors((prev) => ({ ...prev, pujaSlot: "" }));
                              }}
                              className={`min-h-[48px] p-3 rounded-xl border text-left text-[14px] font-bold transition ${
                                disabled
                                  ? "bg-[#FFFFFF] text-[#555555] border-[#EAEAEA] cursor-not-allowed line-through"
                                  : isSelected
                                  ? "bg-[#FFF8DB] border-[#111111] text-[#C62828] cursor-pointer"
                                  : "bg-white border-[#EAEAEA] text-[#111111] hover:border-[#D9A441] cursor-pointer"
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5 mb-1 text-[#C62828]" />
                              <span>{slot.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.pujaSlot && (
                        <p className="text-[14px] text-red-700 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pujaSlot}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: DEVOTEE + FAMILY + SANKALP */}
              {step === 2 && (
                <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFF8DB] pb-3">
                    <h2 className="font-sans text-lg sm:text-xl font-bold text-[#111111]">
                      Devotee, Family &amp; Sankalp
                    </h2>
                    {!isAuthenticated && (
                      <Link
                        href="/account/login"
                        className="text-[14px] font-bold text-[#111111] underline hover:text-[#C62828]"
                      >
                        Booking as Guest • Login →
                      </Link>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="field-devoteeName" className="block text-[14px] font-bold mb-1">
                        Primary Devotee Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="field-devoteeName"
                          type="text"
                          value={devoteeName}
                          onChange={(e) => {
                            setDevoteeName(e.target.value);
                            setErrors((prev) => ({ ...prev, devoteeName: "" }));
                          }}
                          placeholder="Full Name"
                          className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                      {errors.devoteeName && (
                        <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.devoteeName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="field-devoteePhone" className="block text-[14px] font-bold mb-1">
                        Mobile / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="field-devoteePhone"
                          type="tel"
                          maxLength={10}
                          value={devoteePhone}
                          onChange={(e) => {
                            setDevoteePhone(e.target.value.replace(/\D/g, ""));
                            setErrors((prev) => ({ ...prev, devoteePhone: "" }));
                          }}
                          placeholder="10-digit Indian mobile"
                          className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                      {errors.devoteePhone && (
                        <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.devoteePhone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="field-devoteeEmail" className="block text-[14px] font-bold mb-1">
                        Email (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="field-devoteeEmail"
                          type="email"
                          value={devoteeEmail}
                          onChange={(e) => setDevoteeEmail(e.target.value)}
                          placeholder="Optional email for receipt"
                          className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="field-gotra" className="text-[14px] font-medium text-[#555555]">
                          Family Gotra
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setGotra("Kashyap");
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.gotra;
                              return next;
                            });
                          }}
                          className="text-[14px] font-medium text-[#111111] underline hover:text-[#C62828] cursor-pointer"
                        >
                          Don&apos;t know? Select Kashyap
                        </button>
                      </div>
                      <input
                        id="field-gotra"
                        type="text"
                        value={gotra}
                        maxLength={31}
                        onChange={(e) => {
                          const val = e.target.value;
                          setGotra(val);
                          const trimmed = val.trim();
                          setErrors((prev) => {
                            const next = { ...prev };
                            if (trimmed && !/^[A-Za-z\s]+$/.test(trimmed)) {
                              next.gotra = "Gotra must contain letters and spaces only";
                            } else if (trimmed.length > 30) {
                              next.gotra = "Gotra must be 30 characters or fewer";
                            } else {
                              delete next.gotra;
                            }
                            return next;
                          });
                        }}
                        placeholder="e.g. Kashyap, Bharadwaj"
                        className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm focus:outline-none ${
                          errors.gotra ? "border-[#C62828]" : "border-[#EAEAEA] focus:border-[#111111]"
                        }`}
                      />
                      {errors.gotra && (
                        <p className="text-[14px] text-[#C62828] mt-1">{errors.gotra}</p>
                      )}
                    </div>
                  </div>

                  {/* Saved Family Profile (ONLY for logged-in users with saved members) */}
                  {isAuthenticated && savedFamily.length > 0 && (
                    <div className="p-3 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] space-y-2">
                      <p className="text-[14px] font-bold text-[#C62828]">
                        Add from Your Saved Family Profile:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {savedFamily.map((fm) => (
                          <button
                            key={fm.id}
                            type="button"
                            onClick={() => {
                              if (!familyList.some((m) => m.toLowerCase() === fm.name.toLowerCase())) {
                                setFamilyList((prev) => [...prev, fm.name]);
                              }
                            }}
                            className="min-h-[36px] px-3 py-1 rounded-[8px] bg-white border border-[#D9A441] text-[14px] font-semibold text-[#111111] cursor-pointer"
                          >
                            + {fm.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Family Members Chips (with duplicate check) */}
                  <div>
                    <label className="block text-[14px] font-bold mb-1">
                      Additional Family Members (Optional)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Users className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={familyMemberInput}
                          onChange={(e) => setFamilyMemberInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addFamilyMember();
                            }
                          }}
                          placeholder="Add family member name"
                          className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={addFamilyMember}
                        className="min-h-[44px] px-4 rounded-xl bg-[#FFF8DB] border border-[#D9A441] text-[#C62828] font-bold text-[14px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                    {familyList.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {familyList.map((member) => (
                          <span
                            key={member}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#FFF9EE] border border-[#D9A441] text-[14px] font-semibold"
                          >
                            <span>{member}</span>
                            <button
                              type="button"
                              onClick={() => setFamilyList((prev) => prev.filter((m) => m !== member))}
                              className="text-[#C62828] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Dynamic Pitru Puja Fields */}
                  {ritualType === "pitru" && (
                    <div className="p-4 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/60 space-y-3">
                      <h3 className="text-sm font-bold text-[#C62828]">
                        Pitru Tarpan / Ancestor Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="field-ancestorName" className="block text-[14px] font-bold mb-1">
                            Ancestor Name *
                          </label>
                          <input
                            id="field-ancestorName"
                            type="text"
                            value={ancestorName}
                            onChange={(e) => {
                              setAncestorName(e.target.value);
                              setErrors((prev) => ({ ...prev, ancestorName: "" }));
                            }}
                            placeholder="e.g. Late Shri ..."
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                          {errors.ancestorName && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.ancestorName}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="field-ancestorRelation" className="block text-[14px] font-bold mb-1">
                            Relation *
                          </label>
                          <input
                            id="field-ancestorRelation"
                            type="text"
                            value={ancestorRelation}
                            onChange={(e) => {
                              setAncestorRelation(e.target.value);
                              setErrors((prev) => ({ ...prev, ancestorRelation: "" }));
                            }}
                            placeholder="Father / Grandfather"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                          {errors.ancestorRelation && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.ancestorRelation}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="field-ancestorTithi" className="block text-[14px] font-bold mb-1">
                            Death Tithi (Optional)
                          </label>
                          <input
                            id="field-ancestorTithi"
                            type="text"
                            value={ancestorTithi}
                            onChange={(e) => setAncestorTithi(e.target.value)}
                            placeholder="e.g. Amavasya / Shukla Paksha"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Dosh Puja Fields */}
                  {ritualType === "dosh" && (
                    <div className="p-4 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/60 space-y-3">
                      <h3 className="text-sm font-bold text-[#C62828]">
                        Kundali / Birth Details for Dosh Nivaran
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="field-birthDate" className="block text-[14px] font-bold mb-1">
                            Birth Date *
                          </label>
                          <input
                            id="field-birthDate"
                            type="date"
                            value={birthDate}
                            onChange={(e) => {
                              setBirthDate(e.target.value);
                              setErrors((prev) => ({ ...prev, birthDate: "" }));
                            }}
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                          {errors.birthDate && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.birthDate}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="field-birthTime" className="block text-[14px] font-bold mb-1">
                            Birth Time (Optional)
                          </label>
                          <input
                            id="field-birthTime"
                            type="time"
                            value={birthTime}
                            onChange={(e) => setBirthTime(e.target.value)}
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="field-birthPlace" className="block text-[14px] font-bold mb-1">
                            Birth Place *
                          </label>
                          <input
                            id="field-birthPlace"
                            type="text"
                            value={birthPlace}
                            onChange={(e) => {
                              setBirthPlace(e.target.value);
                              setErrors((prev) => ({ ...prev, birthPlace: "" }));
                            }}
                            placeholder="City, State"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#EAEAEA] bg-white text-sm"
                          />
                          {errors.birthPlace && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.birthPlace}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sankalp Objective */}
                  <div>
                    <label className="block text-[14px] font-bold mb-1.5">
                      Sankalp Objective / Purpose
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SANKALP_WISHES.map((wish) => (
                        <button
                          key={wish}
                          type="button"
                          onClick={() => setSankalpWish(wish)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-[14px] font-bold border transition cursor-pointer ${
                            sankalpWish === wish
                              ? "bg-[#FFF8DB] border-[#111111] text-[#C62828]"
                              : "bg-white border-[#EAEAEA] text-[#555555]"
                          }`}
                        >
                          {wish}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: CHADHAVA + PRASAD ADDRESS / IN-PERSON VISIT INFO */}
              {step === 3 && (
                <div className="space-y-5">
                  {/* Optional Chadhava Add-ons */}
                  {templeChadhava.length > 0 && (
                    <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-3">
                      <h2 className="font-sans text-lg font-bold text-[#111111]">
                        Optional Temple Chadhava
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {templeChadhava.slice(0, 4).map((item) => {
                          const checked = selectedChadhavaIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleChadhava(item.id)}
                              className={`min-h-[56px] p-3 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer transition ${
                                checked
                                  ? "bg-[#FFF8DB] border-[#111111]"
                                  : "bg-white border-[#EAEAEA] hover:border-[#D9A441]"
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-[14px] font-bold text-[#111111] truncate">{item.name}</p>
                                <p className="text-[14px] text-[#555555] truncate">{item.category}</p>
                              </div>
                              <span className="text-[14px] font-black text-[#111111] shrink-0">
                                +₹{item.price}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Mode-Aware In-Person Visit Info */}
                  {mode === "in-person" && (
                    <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-4">
                      <h2 className="font-sans text-lg font-bold text-[#111111]">
                        In-Person Temple Visit Info
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] bg-[#FFF8DB] p-4 rounded-xl border border-[#EAEAEA]">
                        <div>
                          <span className="font-bold text-[#C62828] block">Meeting Point / Address</span>
                          <span className="text-[#555555]">
                            {selectedPuja.visitInfo?.meetingPoint ||
                              `${selectedPuja.temple} (Exact gate details shared by coordinator)`}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-[#C62828] block">Reporting Time</span>
                          <span className="text-[#555555]">
                            {selectedPuja.visitInfo?.reportingTime ||
                              "30 mins before selected Muhurat slot"}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-[#C62828] block">ID Required</span>
                          <span className="text-[#555555]">
                            {selectedPuja.visitInfo?.idRequired ||
                              "Valid Government Photo ID (Aadhaar / Passport)"}
                          </span>
                        </div>
                        <div>
                          <label htmlFor="field-attendees" className="font-bold text-[#C62828] block mb-1">
                            Number of Attendees
                          </label>
                          <input
                            id="field-attendees"
                            type="number"
                            min={1}
                            max={15}
                            value={attendeeCount}
                            onChange={(e) => setAttendeeCount(Math.max(1, Number(e.target.value) || 1))}
                            className="w-24 min-h-[36px] px-2.5 py-1 rounded-lg border border-[#EAEAEA] bg-white text-sm font-bold"
                          />
                        </div>
                      </div>

                      {selectedPuja.includesPrasad && (
                        <label className="flex items-center gap-2.5 text-[14px] font-bold text-[#111111] cursor-pointer pt-1">
                          <input
                            type="checkbox"
                            checked={wantPrasadShipping}
                            onChange={(e) => setWantPrasadShipping(e.target.checked)}
                            className="w-4 h-4 accent-[#111111]"
                          />
                          <span>Also ship Prasad box to my home address</span>
                        </label>
                      )}
                    </div>
                  )}

                  {/* Prasad Delivery Address (Empty by default; only prefilled if logged in user has saved address) */}
                  {needsPrasadAddress && (
                    <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                          <Package className="w-4 h-4 text-[#C62828]" />
                          <span>Prasad Delivery Address</span>
                        </h2>
                        <button
                          type="button"
                          onClick={copySameAsDevotee}
                          className="text-[14px] font-bold text-[#111111] underline hover:text-[#C62828] cursor-pointer"
                        >
                          Same as devotee (Name &amp; Phone)
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="field-recipientName" className="block text-[14px] font-bold mb-1">
                            Recipient Name *
                          </label>
                          <input
                            id="field-recipientName"
                            type="text"
                            value={recipientName}
                            onChange={(e) => {
                              setRecipientName(e.target.value);
                              setErrors((prev) => ({ ...prev, recipientName: "" }));
                            }}
                            placeholder="Recipient Full Name"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm"
                          />
                          {errors.recipientName && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.recipientName}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="field-recipientPhone" className="block text-[14px] font-bold mb-1">
                            Delivery Mobile *
                          </label>
                          <input
                            id="field-recipientPhone"
                            type="tel"
                            maxLength={10}
                            value={recipientPhone}
                            onChange={(e) => {
                              setRecipientPhone(e.target.value.replace(/\D/g, ""));
                              setErrors((prev) => ({ ...prev, recipientPhone: "" }));
                            }}
                            placeholder="10-digit mobile"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm"
                          />
                          {errors.recipientPhone && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.recipientPhone}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="field-addressLine" className="block text-[14px] font-bold mb-1">
                          House / Street / Locality *
                        </label>
                        <input
                          id="field-addressLine"
                          type="text"
                          value={addressLine}
                          onChange={(e) => {
                            setAddressLine(e.target.value);
                            setErrors((prev) => ({ ...prev, addressLine: "" }));
                          }}
                          placeholder="Full street address"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm"
                        />
                        {errors.addressLine && (
                          <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.addressLine}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="field-city" className="block text-[14px] font-bold mb-1">
                            City *
                          </label>
                          <input
                            id="field-city"
                            type="text"
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              setErrors((prev) => ({ ...prev, city: "" }));
                            }}
                            placeholder="City"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm"
                          />
                          {errors.city && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.city}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="field-pincode" className="block text-[14px] font-bold mb-1">
                            6-Digit PIN Code *
                          </label>
                          <input
                            id="field-pincode"
                            type="text"
                            maxLength={6}
                            value={pincode}
                            onChange={(e) => {
                              setPincode(e.target.value.replace(/\D/g, ""));
                              setErrors((prev) => ({ ...prev, pincode: "" }));
                            }}
                            placeholder="6-digit PIN"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EAEAEA] text-sm"
                          />
                          {errors.pincode && (
                            <p className="text-[14px] text-red-700 font-semibold mt-1">{errors.pincode}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: REVIEW & PAY */}
              {step === 4 && (
                <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 sm:p-6 space-y-5">
                  <h2 className="font-sans text-xl font-bold text-[#111111]">
                    Review Your Sankalp Booking
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] sm:text-sm bg-[#FFF8DB] p-4 rounded-xl border border-[#EAEAEA]">
                    <div className="space-y-1.5">
                      <p className="font-bold text-[#C62828] uppercase text-[14px]">Puja &amp; Schedule</p>
                      <p><strong>Puja:</strong> {selectedPuja.title}</p>
                      <p><strong>Mode:</strong> {mode === "online" ? "Online Sankalp" : `In-Person (${attendeeCount} attendees)`}</p>
                      <p><strong>Package:</strong> {selectedPackage?.name}</p>
                      <p>
                        <strong>Date:</strong>{" "}
                        {ritualType === "festival"
                          ? selectedPuja.fixedFestivalDate || "Fixed Panchang Tithi"
                          : formatBookingDate(pujaDate)}
                      </p>
                      <p><strong>Slot:</strong> {pujaSlot}</p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-bold text-[#C62828] uppercase text-[14px]">Devotee &amp; Sankalp</p>
                      <p><strong>Name:</strong> {devoteeName}</p>
                      <p><strong>Mobile:</strong> {devoteePhone}</p>
                      <p><strong>Email:</strong> {devoteeEmail.trim() || "Not provided"}</p>
                      <p><strong>Gotra:</strong> {gotra.trim() || "Kashyap"}</p>
                      <p><strong>Purpose:</strong> {sankalpWish}</p>
                      {familyList.length > 0 && (
                        <p><strong>Family:</strong> {familyList.join(", ")}</p>
                      )}
                    </div>
                  </div>

                  {ritualType === "pitru" && (
                    <div className="text-[14px] bg-[#FFF8DB] p-3 rounded-xl border border-[#EAEAEA]">
                      <strong>Pitru Details:</strong> {ancestorName} ({ancestorRelation})
                      {ancestorTithi ? ` • Tithi: ${ancestorTithi}` : ""}
                    </div>
                  )}

                  {ritualType === "dosh" && (
                    <div className="text-[14px] bg-[#FFF8DB] p-3 rounded-xl border border-[#EAEAEA]">
                      <strong>Birth Details:</strong> {birthDate} {birthTime ? `at ${birthTime}` : ""} • {birthPlace}
                    </div>
                  )}

                  {needsPrasadAddress && (
                    <div className="text-[14px] bg-white p-3.5 rounded-xl border border-[#EAEAEA]">
                      <strong>Prasad Delivery:</strong> {recipientName} ({recipientPhone}) — {addressLine}, {city} - {pincode}
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#111111] font-medium flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <span>
                      Online payment coming soon, our team will contact you on WhatsApp to confirm your Sankalp and share payment details.
                    </span>
                  </div>
                </div>
              )}

              {/* Desktop Navigation Buttons */}
              <div className="hidden md:flex items-center justify-between pt-2">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-bold text-[#555555] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="min-h-[46px] px-7 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#f2c40e] text-[#111111] font-semibold text-[16px] inline-flex items-center gap-2 transition cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="min-h-[46px] px-7 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#f2c40e] text-[#111111] font-semibold text-[16px] inline-flex items-center gap-2 transition cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-[#111111]" />
                    <span>Confirm Booking Request (₹{totalDakshina.toLocaleString("en-IN")})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Booking Summary (Single Pricing Source) */}
            <aside className="lg:col-span-4 bg-[#FFF8DB] rounded-2xl border border-[#D9A441]/70 p-5 space-y-4 lg:sticky lg:top-20">
              <h3 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D9A441]" />
                <span>Booking Summary</span>
              </h3>

              <div className="bg-white rounded-xl p-3.5 border border-[#EAEAEA] text-[14px] space-y-1.5">
                <p className="font-semibold text-[#C62828]">{selectedPuja.title}</p>
                <p className="text-[#555555]">{selectedPackage?.name}</p>
                <p className="text-[#555555]">
                  Mode: {mode === "online" ? "Online Sankalp" : "In-Person Mandir"}
                </p>
                {(pujaDate || (ritualType === "festival" && selectedPuja.fixedFestivalDate)) && (
                  <p className="text-[#555555]">
                    Date:{" "}
                    {ritualType === "festival"
                      ? selectedPuja.fixedFestivalDate
                      : formatBookingDate(pujaDate)}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 text-[14px] border-t border-[#EAEAEA] pt-3">
                {chadhavaTotal > 0 && (
                  <>
                    <div className="flex justify-between text-[#555555]">
                      <span>Package Dakshina</span>
                      <span>₹{packageDakshina.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-[#555555]">
                      <span>Chadhava Add-ons</span>
                      <span>₹{chadhavaTotal.toLocaleString("en-IN")}</span>
                    </div>
                  </>
                )}
                <div className={`flex justify-between font-bold text-[18px] text-[#111111] ${chadhavaTotal > 0 ? "pt-2 border-t border-[#EAEAEA]" : ""}`}>
                  <span>Total Dakshina</span>
                  <span className="text-[#111111]">₹{totalDakshina.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <p className="text-[14px] text-[#555555] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                <span>Includes Puja Samagri &amp; Purohit Dakshina</span>
              </p>
            </aside>
          </div>
        )}
      </main>

      {/* Sticky Chadhava Selection Bar (Desktop + Mobile when 1+ Chadhava selected on Step 3) */}
      {!bookingConfirmed && step === 3 && selectedChadhavaIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] border-t border-[#EAEAEA] px-4 py-3 shadow-[0_-4px_16px_rgba(17,17,17,0.08)]">
          <div className="flex items-center justify-between gap-3 max-w-5xl mx-auto">
            <span className="text-[14px] sm:text-[15px] font-semibold text-[#111111]">
              {selectedChadhavaIds.length} selected · Total ₹{chadhavaTotal.toLocaleString("en-IN")}
            </span>
            <button
              type="button"
              onClick={handleContinue}
              className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#f2c40e] text-[#111111] text-[16px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Bar (Total + Continue/Confirm) */}
      {!bookingConfirmed && !(step === 3 && selectedChadhavaIds.length > 0) && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] border-t border-[#EAEAEA] px-4 py-2.5 shadow-[0_-4px_16px_rgba(17,17,17,0.08)]">
          <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
            <div>
              <span className="text-[14px] text-[#555555] font-medium block">
                Total Dakshina
              </span>
              <span className="text-[18px] font-bold text-[#111111]">
                ₹{totalDakshina.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}
                  className="min-h-[44px] px-3.5 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] text-[14px] font-semibold cursor-pointer"
                >
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={step < 4 ? handleContinue : handleConfirmBooking}
                className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#f2c40e] text-[#111111] text-[16px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{step < 4 ? "Continue" : "Confirm"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function PujaBookingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <PujaBookingContent />
    </Suspense>
  );
}
