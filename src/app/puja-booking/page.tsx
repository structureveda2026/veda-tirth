"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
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
import { PageHero, StickyCTA, CardGridSkeleton, formatINR } from "@/components/page";
import { BookingStep1Puja } from "@/components/puja-booking/BookingStep1Puja";
import { BookingStep2Devotee } from "@/components/puja-booking/BookingStep2Devotee";
import { BookingStep3Addons } from "@/components/puja-booking/BookingStep3Addons";
import { BookingStep4Review } from "@/components/puja-booking/BookingStep4Review";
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
  { num: 1, label: "Puja & Date" },
  { num: 2, label: "Devotee Details" },
  { num: 3, label: "Prasad & Add-ons" },
  { num: 4, label: "Review & Submit" },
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
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function getIndiaHour(): number {
  return Number(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23",
  }).format(new Date()));
}

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const { isAuthenticated, devotee, familyMembers: savedFamily, addresses, addOrder } = useAccount();

  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState("");
  const [cashfreeTestOpen, setCashfreeTestOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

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
  const currentHour = getIndiaHour();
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

  const finalizeBooking = (paidViaCashfree: boolean) => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      const orderId = `VT-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedOrderId(orderId);

      addOrder({
        orderId,
        orderType: "puja",
        paymentStatus: paidViaCashfree ? "paid" : "pending",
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
        currentStatus: paidViaCashfree ? "Paid via Cashfree (Test) • Sankalp Confirmed" : "Request Received",
        currentStatusHindi: paidViaCashfree ? "भुगतान सफल • संकल्प पक्का" : "अनुरोध प्राप्त",
        currentStepIndex: paidViaCashfree ? 2 : 1,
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

      setIsProcessingPayment(false);
      setCashfreeTestOpen(false);
      setBookingConfirmed(true);
      toast.success(
        paidViaCashfree
          ? `Cashfree Test Payment Successful! Booking ${orderId}`
          : "Booking request submitted! Our team will contact you on WhatsApp."
      );
    }, 500);
  };

  const handleConfirmBooking = () => {
    setCashfreeTestOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title={bookingConfirmed ? "Puja Request Received" : "Request Your Sacred Puja"}
        description={
          bookingConfirmed
            ? selectedPuja.temple
            : `Experience divine blessings at ${selectedPuja.temple}`
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pujas", href: "/all-pujas" },
          { label: "Book Puja", href: "/puja-booking" },
        ]}
        imageSrc={selectedPuja.image || "/hero_kashi_ghat_sunset.jpg"}
        imageAlt={selectedPuja.title}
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
        <div className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 py-7 md:py-10 flex-1">
          {/* Connected Step Indicator */}
          <nav aria-label="Booking progress" className="mb-7">
            <ol className="grid grid-cols-4 gap-2 sm:gap-4 max-w-4xl mx-auto">
              {STEP_LABELS.map((s, idx) => {
                const done = step > s.num;
                const active = step === s.num;
                return (
                  <li key={s.num} className="relative flex flex-col items-center text-center">
                    {idx < STEP_LABELS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block absolute top-4 left-[calc(50%+20px)] right-[calc(-50%+20px)] h-[2px] ${
                          done ? "bg-[#7E0F15]" : "bg-[#E7CCA0]"
                        }`}
                      />
                    )}
                    <button
                      type="button"
                      disabled={s.num > step}
                      onClick={() => {
                        if (s.num < step) setStep(s.num as 1 | 2 | 3 | 4);
                      }}
                      className="group relative z-10 flex flex-col items-center gap-1.5 focus-visible:outline-none disabled:cursor-default"
                    >
                      <span
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold border transition-colors ${
                          active
                            ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.28)]"
                            : done
                            ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                            : "bg-[#FFFBF3] text-[#6B5A4A] border-[#D9C29A]"
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" aria-hidden="true" /> : s.num}
                      </span>
                      <span
                        className={`text-[11px] sm:text-xs font-semibold leading-tight ${
                          active ? "text-[#7E0F15]" : done ? "text-[#2A1A12]" : "text-[#6B5A4A]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-7 space-y-6 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
              {/* Selected Puja Quick Banner */}
              <div className="rounded-xl border border-[#EFE0C4] bg-[#FFF8EB] p-3.5 flex items-center gap-3.5">
                <img
                  src={selectedPuja.image}
                  alt={selectedPuja.title}
                  className="w-20 h-16 sm:w-24 sm:h-20 rounded-lg object-cover border border-[#EBD7B0] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] truncate">
                    {selectedPuja.title}
                  </p>
                  <p className="text-xs text-[#5A4634] truncate">{selectedPuja.temple}</p>
                </div>
              </div>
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
                  packageDakshina={packageDakshina}
                  chadhavaTotal={chadhavaTotal}
                />
              )}

              {/* Desktop Navigation Controls */}
              <div className="hidden lg:flex items-center justify-between gap-3 pt-4 border-t border-[#EFE0C4]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                    className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-sm font-semibold text-[#7E0F15] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <p className="text-xs text-[#6B5A4A]">Estimated total</p>
                    <p className="text-lg font-bold text-[#7E0F15] tabular-nums">{formatINR(totalDakshina)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.24)] transition-colors"
                  >
                    <span>{step === 4 ? "Submit Booking Request" : "Continue"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          <StickyCTA
            label={step === 4 ? "Submit Request" : "Continue"}
            price={totalDakshina}
            priceLabel={`Estimated total · Step ${step} of 4`}
            onAction={handleContinue}
            secondaryLabel={step > 1 ? "Back" : undefined}
            onSecondaryAction={step > 1 ? () => setStep((s) => (s - 1) as 1 | 2 | 3 | 4) : undefined}
          />
        </div>
      )}

      {cashfreeTestOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          onClick={() => {
            if (!isProcessingPayment) setCashfreeTestOpen(false);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#EBD7B0] bg-[#FFFDF8] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#FCECD2] border-b border-[#EBD7B0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#7E0F15]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#2A1A12]">Cashfree Payments • Sandbox Test</p>
                  <p className="text-xs text-[#5A4634]">VedaTirth Puja Dakshina</p>
                </div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#7E0F15] text-white">
                TEST MODE
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-[#FFF8EB] border border-[#EBD1A7] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5A4634]">Total Dakshina</span>
                <span className="text-lg font-bold text-[#7E0F15] tabular-nums">
                  {formatINR(totalDakshina)}
                </span>
              </div>

              <div className="text-xs text-[#5A4634] space-y-1">
                <p>
                  <strong className="text-[#2A1A12]">Puja:</strong> {selectedPuja.title}
                </p>
                <p>
                  <strong className="text-[#2A1A12]">Devotee:</strong> {devoteeName} ({devoteePhone})
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={() => finalizeBooking(true)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-full bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                >
                  {isProcessingPayment ? "Verifying Cashfree Payment..." : "Simulate Payment Success (Paid)"}
                </button>
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={() => finalizeBooking(false)}
                  className="w-full min-h-[40px] py-2 px-4 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FCECD2] text-xs font-semibold text-[#7E0F15] transition cursor-pointer"
                >
                  Submit Request &amp; Pay Later
                </button>
              </div>
            </div>
          </div>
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
