"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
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
import { PageHero, StickyCTA, CardGridSkeleton } from "@/components/page";
import { BookingStep1Puja } from "@/components/puja-booking/BookingStep1Puja";
import { BookingStep2Devotee } from "@/components/puja-booking/BookingStep2Devotee";
import { BookingStep3Addons } from "@/components/puja-booking/BookingStep3Addons";
import { BookingStep4Review } from "@/components/puja-booking/BookingStep4Review";
import { BookingSummaryCard } from "@/components/puja-booking/BookingSummaryCard";
import { BookingSuccessView } from "@/components/puja-booking/BookingSuccessView";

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

const STEP_LABELS = [
  { num: 1, label: "Puja & Slot" },
  { num: 2, label: "Sankalp" },
  { num: 3, label: "Prasad & Add-ons" },
  { num: 4, label: "Review" },
] as const;

function formatBookingDate(dateStr: string): string {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return dateStr;
  const [, y, m, d] = match;
  const dateObj = new Date(Number(y), Number(m) - 1, Number(d));
  if (Number.isNaN(dateObj.getTime())) return dateStr;
  return dateObj.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    weekday: "long",
  });
}

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const { isAuthenticated, devotee, familyMembers: savedFamily, addresses, addOrder } = useAccount();

  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState("");

  const [mode, setMode] = useState<"online" | "in-person">("online");
  const [selectedPujaId, setSelectedPujaId] = useState<string>(ALL_PUJAS[0].id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>("");
  const [pujaDate, setPujaDate] = useState<string>("");
  const [pujaSlot, setPujaSlot] = useState<string>("");

  const [devoteeName, setDevoteeName] = useState("");
  const [devoteePhone, setDevoteePhone] = useState("");
  const [devoteeEmail, setDevoteeEmail] = useState("");
  const [gotra, setGotra] = useState("");
  const [familyMemberInput, setFamilyMemberInput] = useState("");
  const [familyList, setFamilyList] = useState<string[]>([]);
  const [sankalpWish, setSankalpWish] = useState(SANKALP_WISHES[0]);

  const [ancestorName, setAncestorName] = useState("");
  const [ancestorRelation, setAncestorRelation] = useState("");
  const [ancestorTithi, setAncestorTithi] = useState("");

  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");

  const [selectedChadhavaIds, setSelectedChadhavaIds] = useState<string[]>([]);
  const [wantPrasadShipping, setWantPrasadShipping] = useState<boolean>(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [attendeeCount, setAttendeeCount] = useState<number>(2);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (qMode === "online" || qMode === "in-person") setMode(qMode);
    if (qPkg) setSelectedPackageId(qPkg);
    if (qChadhava) setSelectedChadhavaIds(qChadhava.split(",").filter(Boolean));

    setHydrated(true);
  }, [searchParams]);

  useEffect(() => {
    if (ritualType === "pitru" && sankalpWish !== "Pitru Shanti") {
      setSankalpWish("Pitru Shanti");
    }
  }, [ritualType, sankalpWish]);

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

  useEffect(() => {
    if (!hydrated || bookingConfirmed) return;
    try {
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          step, mode, selectedPujaId, selectedPackageId, pujaDate, pujaSlot,
          devoteeName, devoteePhone, devoteeEmail, gotra, familyList, sankalpWish,
          ancestorName, ancestorRelation, ancestorTithi, birthDate, birthTime, birthPlace,
          selectedChadhavaIds, wantPrasadShipping, recipientName, recipientPhone,
          addressLine, city, pincode, attendeeCount,
        })
      );
    } catch {
      // ignore
    }
  }, [
    hydrated, bookingConfirmed, step, mode, selectedPujaId, selectedPackageId,
    pujaDate, pujaSlot, devoteeName, devoteePhone, devoteeEmail, gotra, familyList,
    sankalpWish, ancestorName, ancestorRelation, ancestorTithi, birthDate, birthTime,
    birthPlace, selectedChadhavaIds, wantPrasadShipping, recipientName, recipientPhone,
    addressLine, city, pincode, attendeeCount,
  ]);

  const todayIso = getTodayIso();
  const currentHour = new Date().getHours();
  const isSlotDisabled = (_slotId: string, cutoffHour: number) =>
    ritualType !== "festival" && pujaDate === todayIso && currentHour >= cutoffHour;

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
      if (!pujaDate) nextErrors.pujaDate = "Please select a puja date";
      else if (pujaDate < todayIso) nextErrors.pujaDate = "Past dates cannot be selected";
    }
    if (!pujaSlot) nextErrors.pujaSlot = "Please select a muhurat slot";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!devoteeName.trim()) nextErrors.devoteeName = "Enter devotee name";
    if (!/^[6-9]\d{9}$/.test(devoteePhone.replace(/\D/g, ""))) {
      nextErrors.devoteePhone = "Enter valid 10-digit Indian mobile number";
    }
    const trimmedGotra = gotra.trim();
    if (trimmedGotra) {
      if (!/^[A-Za-z\s]+$/.test(trimmedGotra)) nextErrors.gotra = "Gotra must contain letters and spaces only";
      else if (trimmedGotra.length > 30) nextErrors.gotra = "Gotra must be 30 characters or fewer";
    }
    if (ritualType === "pitru") {
      if (!ancestorName.trim()) nextErrors.ancestorName = "Enter ancestor name";
      if (!ancestorRelation.trim()) nextErrors.ancestorRelation = "Enter relation";
    }
    if (ritualType === "dosh") {
      if (!birthDate) nextErrors.birthDate = "Enter birth date";
      if (!birthPlace.trim()) nextErrors.birthPlace = "Enter birth place";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  };

  const needsPrasadAddress = Boolean(selectedPuja.includesPrasad) && (mode === "online" || wantPrasadShipping);

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (needsPrasadAddress) {
      if (!recipientName.trim()) nextErrors.recipientName = "Enter recipient name";
      if (!/^[6-9]\d{9}$/.test(recipientPhone.replace(/\D/g, ""))) {
        nextErrors.recipientPhone = "Enter valid 10-digit mobile number";
      }
      if (!addressLine.trim()) nextErrors.addressLine = "Enter delivery address";
      if (!city.trim()) nextErrors.city = "Enter city";
      if (!/^\d{6}$/.test(pincode.trim())) nextErrors.pincode = "Enter valid 6-digit pincode";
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
    else if (step === 4) handleConfirmBooking();
  };

  const addFamilyMember = () => {
    const trimmed = familyMemberInput.trim();
    if (!trimmed) return;
    if (familyList.some((m) => m.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("This family member is already added");
      return;
    }
    setFamilyList((prev) => [...prev, trimmed]);
    setFamilyMemberInput("");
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
      orderDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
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
        ritualType === "festival" ? selectedPuja.fixedFestivalDate || "Festival Tithi" : pujaDate,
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
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title={bookingConfirmed ? "Sankalp Confirmed" : `Book ${selectedPuja.title}`}
        hindiEyebrow="॥ पूजा संकल्प बुकिंग ॥"
        description={selectedPuja.temple}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pujas", href: "/all-pujas" },
          { label: "Book Puja", href: "/puja-booking" },
        ]}
      />

      {bookingConfirmed ? (
        <BookingSuccessView
          orderId={confirmedOrderId}
          pujaTitle={selectedPuja.title}
          templeName={selectedPuja.temple}
          devoteeName={devoteeName}
          totalDakshina={totalDakshina}
        />
      ) : (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex-1">
          {/* Progress Stepper */}
          <nav aria-label="Booking progress" className="mb-8">
            <ol className="grid grid-cols-4 gap-2 sm:gap-4 max-w-3xl">
              {STEP_LABELS.map((s) => {
                const done = step > s.num;
                const active = step === s.num;
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      disabled={s.num > step}
                      onClick={() => {
                        if (s.num < step) setStep(s.num as 1 | 2 | 3 | 4);
                      }}
                      className={`w-full text-left p-2.5 sm:p-3 rounded-[10px] border transition-colors ${
                        active
                          ? "border-[#7E0F15] bg-[#FBEFD6]"
                          : done
                          ? "border-[#B8893A] bg-white"
                          : "border-[#F1DDBB] bg-white/60 opacity-70"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7E0F15]">
                        {done ? <Check className="w-3.5 h-3.5" /> : <span>Step {s.num}</span>}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-[#2A1A12] truncate mt-0.5">
                        {s.label}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-7 rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-7 space-y-6">
              {step === 1 && (
                <BookingStep1Puja
                  isPreselectedPuja={isPreselectedPuja}
                  selectedPuja={selectedPuja}
                  selectedPujaId={selectedPujaId}
                  onSelectPuja={setSelectedPujaId}
                  mode={mode}
                  onSelectMode={setMode}
                  packages={packages}
                  selectedPackage={selectedPackage}
                  onSelectPackage={setSelectedPackageId}
                  ritualType={ritualType}
                  pujaDate={pujaDate}
                  onChangeDate={setPujaDate}
                  todayIso={todayIso}
                  pujaSlot={pujaSlot}
                  onChangeSlot={setPujaSlot}
                  timeSlots={TIME_SLOTS}
                  isSlotDisabled={isSlotDisabled}
                  errors={errors}
                />
              )}

              {step === 2 && (
                <BookingStep2Devotee
                  devoteeName={devoteeName}
                  onChangeName={setDevoteeName}
                  devoteePhone={devoteePhone}
                  onChangePhone={setDevoteePhone}
                  devoteeEmail={devoteeEmail}
                  onChangeEmail={setDevoteeEmail}
                  gotra={gotra}
                  onChangeGotra={setGotra}
                  familyList={familyList}
                  familyMemberInput={familyMemberInput}
                  onChangeFamilyInput={setFamilyMemberInput}
                  onAddFamilyMember={addFamilyMember}
                  onRemoveFamilyMember={(name) =>
                    setFamilyList((prev) => prev.filter((m) => m !== name))
                  }
                  savedFamily={savedFamily}
                  onQuickAddSavedMember={(m) => {
                    const entry = `${m.name} (${m.relationship})`;
                    if (!familyList.includes(entry)) setFamilyList((prev) => [...prev, entry]);
                  }}
                  sankalpWish={sankalpWish}
                  onChangeSankalpWish={setSankalpWish}
                  sankalpWishes={SANKALP_WISHES}
                  ritualType={ritualType}
                  ancestorName={ancestorName}
                  onChangeAncestorName={setAncestorName}
                  ancestorRelation={ancestorRelation}
                  onChangeAncestorRelation={setAncestorRelation}
                  ancestorTithi={ancestorTithi}
                  onChangeAncestorTithi={setAncestorTithi}
                  birthDate={birthDate}
                  onChangeBirthDate={setBirthDate}
                  birthTime={birthTime}
                  onChangeBirthTime={setBirthTime}
                  birthPlace={birthPlace}
                  onChangeBirthPlace={setBirthPlace}
                  errors={errors}
                />
              )}

              {step === 3 && (
                <BookingStep3Addons
                  templeChadhava={templeChadhava}
                  selectedChadhavaIds={selectedChadhavaIds}
                  onToggleChadhava={(id) =>
                    setSelectedChadhavaIds((prev) =>
                      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                    )
                  }
                  includesPrasad={Boolean(selectedPuja.includesPrasad)}
                  mode={mode}
                  wantPrasadShipping={wantPrasadShipping}
                  onTogglePrasadShipping={setWantPrasadShipping}
                  needsPrasadAddress={needsPrasadAddress}
                  onCopySameAsDevotee={() => {
                    setRecipientName(devoteeName);
                    setRecipientPhone(devoteePhone);
                    toast.success("Copied devotee name & phone");
                  }}
                  recipientName={recipientName}
                  onChangeRecipientName={setRecipientName}
                  recipientPhone={recipientPhone}
                  onChangeRecipientPhone={setRecipientPhone}
                  addressLine={addressLine}
                  onChangeAddressLine={setAddressLine}
                  city={city}
                  onChangeCity={setCity}
                  pincode={pincode}
                  onChangePincode={setPincode}
                  attendeeCount={attendeeCount}
                  onChangeAttendeeCount={setAttendeeCount}
                  errors={errors}
                />
              )}

              {step === 4 && (
                <BookingStep4Review
                  puja={selectedPuja}
                  mode={mode}
                  selectedPackage={selectedPackage}
                  formattedDate={formatBookingDate(pujaDate)}
                  pujaSlot={pujaSlot}
                  devoteeName={devoteeName}
                  devoteePhone={devoteePhone}
                  gotra={gotra}
                  familyList={familyList}
                  sankalpWish={sankalpWish}
                  needsPrasadAddress={needsPrasadAddress}
                  addressSummary={`${recipientName}, ${addressLine}, ${city} - ${pincode}`}
                  totalDakshina={totalDakshina}
                />
              )}

              {/* Desktop Navigation Controls */}
              <div className="hidden lg:flex items-center justify-between gap-3 pt-4 border-t border-[#F1DDBB]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                    className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-sm font-semibold text-[#7E0F15]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold transition-colors"
                >
                  <span>{step === 4 ? "Confirm Puja Booking" : "Continue"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <BookingSummaryCard
                puja={selectedPuja}
                mode={mode}
                selectedPackage={selectedPackage}
                packageDakshina={packageDakshina}
                chadhavaCount={selectedChadhavaIds.length}
                chadhavaTotal={chadhavaTotal}
                totalDakshina={totalDakshina}
                pujaDate={formatBookingDate(pujaDate)}
                pujaSlot={pujaSlot}
              />
            </aside>
          </div>

          <StickyCTA
            label={step === 4 ? "Confirm Booking" : "Continue"}
            price={totalDakshina}
            priceLabel={`Step ${step} of 4`}
            onAction={handleContinue}
          />
        </div>
      )}

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}

export default function PujaBookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF9EF] p-6 max-w-7xl mx-auto">
          <CardGridSkeleton count={3} cols={3} />
        </div>
      }
    >
      <PujaBookingContent />
    </Suspense>
  );
}
