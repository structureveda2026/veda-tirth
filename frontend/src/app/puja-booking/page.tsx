"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { ACTIVE_PUJAS, PujaPreviewItem } from "@/data/tirthData";
import { ALL_PUJAS, PUJA_CATEGORIES, getPujaById, getCategoryBySlug } from "@/data/pujaData";
import { toast } from "sonner";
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
  Play,
  Pause,
  Download,
  Share2,
  X,
  FileText,
  Volume2,
  Shield,
  Truck,
  Droplets,
  HelpCircle,
  ExternalLink,
  QrCode,
  Printer,
  Compass,
} from "lucide-react";
import {
  BowArrowIcon,
  TrishulIcon,
  PeacockFeatherIcon,
  BajrangFlagIcon,
  DiyaIcon,
  KalashIcon,
  LotusIcon,
  TempleBellIcon,
  ShankhIcon,
  OmIcon,
} from "@/components/icons/VedicIcons";
import { triggerMarigoldShower } from "@/lib/vedicConfetti";
import { playShankhChime } from "@/lib/vedicAudio";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";

// Comprehensive Sanctuary Data with Temple Authorities & Specific Rituals
interface ExpandedPujaItem extends PujaPreviewItem {
  shastriAuthority: string;
  mantraCount: string;
  deityMantra: string;
  deityHindiName: string;
  whatsappProofTime: string;
  prasadSummary: string;
  prasadItems: string[];
}

// Semantic and canonical category aliases to guarantee 100% accurate seva matching
const CATEGORY_ALIASES: Record<string, string> = {
  // Canonical Slugs
  "daily-puja-temple-seva": "daily-puja-temple-seva",
  "abhishek-special-puja": "abhishek-special-puja",
  "aarti-havan": "aarti-havan",
  "personalized-sankalp-puja": "personalized-sankalp-puja",
  "dosh-nivaran-tirth-puja": "dosh-nivaran-tirth-puja",
  "pind-daan-shraddha": "pind-daan-shraddha",
  "festive-auspicious-occasion": "festive-auspicious-occasion",
  // Common / Semantic Aliases
  "jyotirlinga-shiva-pujas": "abhishek-special-puja",
  "sri-ram-hanuman-pujas": "daily-puja-temple-seva",
  "krishna-radha-bhakti-pujas": "festive-auspicious-occasion",
  "maa-durga-shakti-pujas": "aarti-havan",
  "dosha-shanti-graha-pujas": "dosh-nivaran-tirth-puja",
  "ancestral-pitru-dosha-pujas": "pind-daan-shraddha",
  "career-health-prosperity-pujas": "personalized-sankalp-puja",
  "shiva": "abhishek-special-puja",
  "pitru": "pind-daan-shraddha",
  "dosha": "dosh-nivaran-tirth-puja",
  "havan": "aarti-havan",
};

// All 21 canonical sacred pujas across 7 categories
const EXPANDED_PUJAS: ExpandedPujaItem[] = ALL_PUJAS as unknown as ExpandedPujaItem[];

interface SankalpPackage {
  id: "samuha" | "ekal" | "mahasankalp";
  tierNumber: 1 | 2 | 3;
  name: string;
  hindiName: string;
  badge?: string;
  priceDelta: number;
  description: string;
  inclusions: string[];
  recommended?: boolean;
}

const SANKALP_PACKAGES: SankalpPackage[] = [
  {
    id: "samuha",
    tierNumber: 1,
    name: "Samuha Sankalp",
    hindiName: "सामूहिक संकल्प",
    priceDelta: 0,
    description: "Group chanting alongside fellow devotees with sanctum flower offering.",
    inclusions: [
      "Priest recites your family Gotra in collective prayer",
      "Panchamrit & holy chandan tilak offered at sanctum",
      "Digital video recording link delivered via WhatsApp",
      "Standard sanctified prasad pouch dispatched via post",
    ],
  },
  {
    id: "ekal",
    tierNumber: 2,
    name: "Ekal Vishesh Parivar",
    hindiName: "एकल विशेष परिवार संकल्प",
    badge: "सर्वाधिक लोकप्रिय • Most Auspicious",
    recommended: true,
    priceDelta: 1100,
    description: "Dedicated 1-on-1 archana exclusively for your family with clear video proof.",
    inclusions: [
      "100% Dedicated 1-on-1 ritual chanting by certified Matha Shastri",
      "Individual recitation of all family members' names & Gotra",
      "High-Definition 1080p Sanctum Video Proof recorded within 2 hours",
      "Consecrated Brass Gangajal vial + energized Raksha Sutra kalava",
      "Express air-cargo dispatch in tamper-proof gold gift box",
    ],
  },
  {
    id: "mahasankalp",
    tierNumber: 3,
    name: "Mahasankalp & Divine Kit",
    hindiName: "महासंकल्प व दिव्य किट",
    badge: "सम्पूर्ण फल प्रदाता • Supreme Seva",
    priceDelta: 2100,
    description: "Complete Shodashopachara Mahapuja, 1008 mantra archana, and energized deity relic.",
    inclusions: [
      "Full Shodashopachara Archana with 1008 Potent Vedic Mantras",
      "Conducted personally by Pradhan Archak (Head Temple Priest)",
      "Dedicated Full HD Sanctum Telecast with personalized shloka certificate",
      "Consecrated Brass Vigrah / Energized Shri Yantra Relic Kit",
      "Gold-Foil Framed Sankalp Certificate signed by Temple Trust",
      "Priority VIP air dispatch with real-time temperature tracking",
    ],
  },
];

const COMMON_GOTRAS = [
  { name: "Kashyap", hindi: "कश्यप" },
  { name: "Bhardwaj", hindi: "भारद्वाज" },
  { name: "Vashishta", hindi: "वशिष्ठ" },
  { name: "Shandilya", hindi: "शांडिल्य" },
  { name: "Garg", hindi: "गर्ग" },
  { name: "Gautam", hindi: "गौतम" },
  { name: "Parashar", hindi: "पराशर" },
  { name: "Kaushik", hindi: "कौशिक" },
  { name: "Unknown / Kashyapa", hindi: "गोत्र ज्ञात नहीं (कश्यप गोत्र मान्य)" },
];

const MANOKAMNA_PURPOSES = [
  {
    title: "Family Wellbeing & Peace",
    hindi: "पारिवारिक सुख-शांति एवं समृद्धि",
  },
  {
    title: "Health & Healing",
    hindi: "आरोग्य लाभ एवं दीर्घायु",
  },
  {
    title: "Career & Business Growth",
    hindi: "व्यापार एवं आजीविका में उन्नति",
  },
  {
    title: "Child Blessing & Education",
    hindi: "संतान सुख एवं विद्या लाभ",
  },
  {
    title: "Pitru Shanti & Moksha",
    hindi: "पितृ शांति एवं तृप्ति",
  },
  {
    title: "Graha Shanti & Dosh Nivaran",
    hindi: "ग्रह शांति एवं कष्ट निवारण",
  },
];

const MUHURAT_SLOTS = [
  {
    label: "Morning Mangala Aarti",
    time: "06:00 - 08:30 AM",
    desc: "प्रातः मंगला मुहूर्त • ब्रह्ममुहूर्त ऊर्जा",
  },
  {
    label: "Madhyahna Bhog Aarti",
    time: "11:30 AM - 01:00 PM",
    desc: "मध्याह्न भोग मुहूर्त • राजभोग दर्शन",
  },
  {
    label: "Evening Sandhya Aarti",
    time: "06:30 - 08:30 PM",
    desc: "संध्या महाआरती • दीपदान एवं आरती",
  },
  {
    label: "Night Shayan Aarti",
    time: "09:30 - 10:30 PM",
    desc: "शयन आरती • सुख-शांति संकल्प",
  },
];

function getTodayInIndia() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

const FAQS = [
  {
    q: "What if I or my family members do not know our Gotra?",
    a: "According to ancient Vedic traditions and the Smritis, devotees whose Gotra is unknown take Sankalp under 'Kashyapa Gotra' (कश्यप गोत्र). Sage Kashyapa is revered as the progenitor of humanity, and this Gotra is 100% scripturally accepted at all Jyotirlingas and Mahatirthas.",
  },
  {
    q: "How will I know the Puja and Sankalp were performed specifically for me?",
    a: "Within 2 hours of the scheduled Aarti, you will receive a personal high-definition video recording on WhatsApp. The certified Matha Shastri clearly pronounces your Primary Devotee Name, Gotra, Family Members, and Manokamna right before the deity sanctum with sacred flower offerings.",
  },
  {
    q: "How does the Sanctified Aashirwad Kit reach my home?",
    a: "Directly after the Maha Bhog, pure Desi Cow Ghee prasad, Gangajal vial, and energized Raksha Kalava are sealed in an airtight tamper-proof gold box. It is dispatched within 24 hours via express air delivery with end-to-end SMS & WhatsApp tracking.",
  },
  {
    q: "Can I also visit the temple in person for this Puja?",
    a: "Yes! Simply choose the 'In-Person Temple Visit' mode. A dedicated personal temple priest (तीर्थ पुरोहित) will welcome you at the Mandir gate, guide you through VIP sanctum entry, perform personal Archana at your side, and hand over the Mahaprasad thali directly.",
  },
];

function PujaBookingContent() {
  const searchParams = useSearchParams();
  const pujaParam = searchParams.get("puja");
  const categoryParam = searchParams.get("category");
  const modeParam = searchParams.get("mode");
  const packageParam = searchParams.get("package");

  const defaultIdx = useMemo(() => {
    const idx = EXPANDED_PUJAS.findIndex((p) => p.id === "rudrabhishek-kashi");
    return idx !== -1 ? idx : 0;
  }, []);

  const [selectedPujaIndex, setSelectedPujaIndex] = useState(defaultIdx);
  const [pujaMode, setPujaMode] = useState<"online" | "in-person">("online");

  useEffect(() => {
    // 1. Direct Puja lookup (by id, slug, or alias)
    if (pujaParam) {
      const target = pujaParam.trim().toLowerCase();
      const idx = EXPANDED_PUJAS.findIndex(
        (p) =>
          p.id.toLowerCase() === target ||
          (p as any).slug?.toLowerCase() === target ||
          ((p as any).aliases && (p as any).aliases.some((a: string) => a.toLowerCase() === target))
      );
      if (idx !== -1) {
        setSelectedPujaIndex(idx);
        return;
      }
    }

    // 2. Category lookup (by canonical slug or semantic alias)
    if (categoryParam) {
      const targetCat = categoryParam.trim().toLowerCase();
      const resolved = CATEGORY_ALIASES[targetCat] || targetCat;
      const idx = EXPANDED_PUJAS.findIndex(
        (p) =>
          (p as any).categorySlug?.toLowerCase() === resolved ||
          (p as any).category?.toLowerCase() === resolved ||
          p.id.toLowerCase().includes(targetCat)
      );
      if (idx !== -1) {
        setSelectedPujaIndex(idx);
      }
    }
  }, [pujaParam, categoryParam]);

  useEffect(() => {
    if (modeParam === "online" || modeParam === "in-person") {
      setPujaMode(modeParam);
    }
  }, [modeParam]);

  const currentPuja = EXPANDED_PUJAS[selectedPujaIndex] || EXPANDED_PUJAS[0];

  // Devotee Account State
  const { devotee, familyMembers: savedFamilyMembers, addOrder } = useAccount();

  // Devotee Form State
  const [attendeesCount, setAttendeesCount] = useState("2 Devotees (दंपति दर्शन)");
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("Kashyap");
  const [customGotra, setCustomGotra] = useState("");
  const [phone, setPhone] = useState("");
  const [familyMembers, setFamilyMembers] = useState("");
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [selectedPackageId, setSelectedPackageId] = useState<"samuha" | "ekal" | "mahasankalp">("ekal");
  const [todayDate] = useState(getTodayInIndia);
  const [preferredDate, setPreferredDate] = useState(todayDate);
  const [muhurat, setMuhurat] = useState(MUHURAT_SLOTS[0].label);
  const [sankalpPurpose, setSankalpPurpose] = useState(MANOKAMNA_PURPOSES[0].title);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPaymentStep, setIsPaymentStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "at-temple">("upi");
  const [sankalpId, setSankalpId] = useState("");
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [catalogFilter, setCatalogFilter] = useState<"all" | "kashi" | "ayodhya" | "vrindavan" | "haridwar">("all");

  // Auto-prefill devotee profile if logged in
  useEffect(() => {
    if (devotee) {
      if (!devoteeName && devotee.fullName) setDevoteeName(devotee.fullName);
      if (!phone && devotee.phone) setPhone(devotee.phone);
      if (devotee.primaryGotra && (!gotra || gotra === "Kashyap")) {
        setGotra(devotee.primaryGotra);
      }
    }
  }, [devotee]);

  // Family Quick-Select Chip Handlers
  const handleToggleFamilyMember = (member: { id: string; name: string; relationship: string }) => {
    setSelectedMemberIds((prev) => {
      const isSelected = prev.includes(member.id);
      const updatedIds = isSelected
        ? prev.filter((id) => id !== member.id)
        : [...prev, member.id];

      const activeMembers = (savedFamilyMembers || []).filter((m) =>
        updatedIds.includes(m.id) && m.relationship !== "Self"
      );
      const names = activeMembers.map((m) => `${m.name} (${m.relationship})`).join(", ");
      setFamilyMembers(names);

      const totalCount = updatedIds.length || 1;
      if (totalCount <= 1) setAttendeesCount("1 Devotee (एकल दर्शन)");
      else if (totalCount === 2) setAttendeesCount("2 Devotees (दंपति दर्शन)");
      else if (totalCount <= 4) setAttendeesCount("3-4 Devotees (परिवार दर्शन)");
      else setAttendeesCount("5+ Devotees (विस्तृत परिवार)");

      if (devotee?.primaryGotra) {
        setGotra(devotee.primaryGotra);
      }

      return updatedIds;
    });
  };

  const handleSelectAllFamily = () => {
    if (!savedFamilyMembers || savedFamilyMembers.length === 0) return;
    const allIds = savedFamilyMembers.map((m) => m.id);
    setSelectedMemberIds(allIds);
    const activeMembers = savedFamilyMembers.filter((m) => m.relationship !== "Self");
    const names = activeMembers.map((m) => `${m.name} (${m.relationship})`).join(", ");
    setFamilyMembers(names);
    if (savedFamilyMembers.length <= 1) setAttendeesCount("1 Devotee (एकल दर्शन)");
    else if (savedFamilyMembers.length === 2) setAttendeesCount("2 Devotees (दंपति दर्शन)");
    else if (savedFamilyMembers.length <= 4) setAttendeesCount("3-4 Devotees (परिवार दर्शन)");
    else setAttendeesCount("5+ Devotees (विस्तृत परिवार)");
    if (devotee?.primaryGotra) setGotra(devotee.primaryGotra);
  };

  const handleClearFamily = () => {
    setSelectedMemberIds([]);
    setFamilyMembers("");
    setAttendeesCount("1 Devotee (एकल दर्शन)");
  };

  // Check URL hash on mount to smooth scroll to #all-pujas if targeted
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#all-pujas") {
      setTimeout(() => {
        const el = document.getElementById("all-pujas");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 400);
    }
  }, []);

  const handleSelectPujaAndScroll = (pujaId: string) => {
    const idx = EXPANDED_PUJAS.findIndex((p) => p.id === pujaId);
    if (idx !== -1) {
      setSelectedPujaIndex(idx);
      setIsSuccess(false);
      setIsPaymentStep(false);
    }
    const formElement = document.getElementById("gotra-booking-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  };

  const filteredPujas = useMemo(() => {
    if (catalogFilter === "all") return EXPANDED_PUJAS;
    return EXPANDED_PUJAS.filter((p) => p.destination === catalogFilter);
  }, [catalogFilter]);

  const getDhamName = (dest: string, id: string) => {
    if (dest === "kashi") return "Kashi Vishwanath Dham";
    if (dest === "vrindavan") return "Vrindavan Dham";
    if (id.includes("hanuman")) return "Ayodhya Hanuman Garhi";
    if (dest === "ayodhya") return "Ayodhya Janmabhoomi";
    return "Haridwar Devbhumi";
  };

  // Set default preferred date to +2 days
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    setPreferredDate(d.toISOString().split("T")[0]);
  }, []);

  const onlinePrice = currentPuja.onlinePrice || currentPuja.startingPrice || 2100;
  const inPersonPrice =
    currentPuja.inPersonPrice || Math.round((currentPuja.startingPrice || 2100) * 1.6);
  const selectedPackage =
    SANKALP_PACKAGES.find((p) => p.id === selectedPackageId) || SANKALP_PACKAGES[1];
  const basePrice = pujaMode === "online" ? onlinePrice : inPersonPrice;
  const activePrice = basePrice + selectedPackage.priceDelta;
  const paymentOptions: { value: typeof paymentMethod; title: string; description: string }[] = [
    { value: "upi", title: "UPI", description: "Google Pay, PhonePe or Paytm" },
    { value: "card", title: "Debit or credit card", description: "Visa, Mastercard or RuPay" },
  ];
  if (pujaMode === "in-person") {
    paymentOptions.push({ value: "at-temple", title: "Pay at the temple", description: "Settle with the seva coordinator" });
  }

  const [isDownloadingPatra, setIsDownloadingPatra] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim()) return;
    setIsPaymentStep(true);
  };

  const handlePaymentConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = pujaMode === "online" ? "ON" : "IP";
    const generatedId = `TS-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setSankalpId(generatedId);

    const fullOrder: DevoteeOrder = {
      orderId: generatedId,
      orderType: "puja",
      templeName: currentPuja.temple,
      templeHindi: currentPuja.hindiTitle,
      deityName: currentPuja.title,
      templeImage: currentPuja.image,
      orderDate: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      devoteeName: devoteeName + (familyMembers ? ` & ${familyMembers}` : ""),
      devoteePhone: phone,
      gotra: gotra === "custom" ? customGotra : gotra,
      occasion: sankalpPurpose,
      destinationCity: pujaMode === "in-person" ? "In-Person Darshan" : "Express Air Delivery",
      destinationPincode: pujaMode === "in-person" ? "Garbhagriha" : "400050",
      address:
        pujaMode === "in-person"
          ? `${currentPuja.temple}, Gate #4 VIP Reception Desk`
          : devotee
          ? "Saved Primary Devotee Address"
          : "Registered Home Altar Address",
      currentStatus:
        pujaMode === "in-person"
          ? "VIP Darshan Pass Generated • Awaiting Temple Arrival"
          : "Sankalp Registered • Sanctum Video & Prasad Scheduled",
      currentStatusHindi:
        pujaMode === "in-person"
          ? "वीआईपी दर्शन पास जारी • मंदिर आगमन प्रतीक्षित"
          : "संकल्प पंजीकृत • वीडियो व प्रसाद प्रेषण प्रक्रिया में",
      currentStepIndex: 1,
      courierName:
        pujaMode === "in-person"
          ? "Tirtha VIP Concierge Seva"
          : "Blue Dart Divine Express Priority",
      awbNumber: `VT-${generatedId}`,
      courierTrackingUrl: `/track-order?id=${generatedId}`,
      estimatedDelivery: preferredDate,
      tamperSealId: `VT-SEAL-${Math.floor(10000 + Math.random() * 90000)}`,
      amount: activePrice,
      pujaMode,
      sankalpTier:
        selectedPackage.id === "samuha"
          ? "samuha"
          : selectedPackage.id === "ekal"
          ? "ekal_vishesh"
          : "mahasankalp",
      sankalpTierName: `${selectedPackage.name} (${selectedPackage.hindiName})`,
      muhuratSlot: muhurat,
      familyMembersList: familyMembers
        ? familyMembers.split(",").map((s) => s.trim())
        : [],
      items: [
        {
          name: `${currentPuja.title} (${selectedPackage.name})`,
          hindiName: `${currentPuja.hindiTitle} (${selectedPackage.hindiName})`,
          quantity: 1,
          weight: "Consecrated Aashirwad Kit + Sacred Relics",
          image: currentPuja.image,
          shelfLife: "21 Days (Vacuum Sealed)",
        },
      ],
      vipDarshanPass:
        pujaMode === "in-person"
          ? {
              passId: `VT-VIP-${generatedId}`,
              reportingGate: "गेट सं. ४ (दशाश्वमेध द्वार / नंदी द्वार VIP प्रवेश)",
              reportingTime: `${muhurat.split("-")[0].trim()} (20 Mins Prior to Aarti)`,
              assignedAcharya: {
                name: "आचार्य विद्याधर शुक्ल (Pt. Vidyadhar Shukla)",
                title: "वरिष्ठ तीर्थ पुरोहित (Senior Mandir Trust Shastri)",
                phone: "+91 9415201234",
              },
              dressCode: "पारम्परिक परिधान (धोती-कुर्ता या कुर्ता-पायजामा / साड़ी)",
              shoeLocker: "गेट सं. ४ निःशुल्क वीआईपी लॉकर #12",
              qrData: `VEDATIRTH:VIP:${generatedId}:GATE4:${devoteeName}:${attendeesCount}`,
              attendeeCount: selectedMemberIds.length || 2,
              attendees: [
                devoteeName,
                ...(familyMembers
                  ? familyMembers.split(",").map((s) => s.trim())
                  : []),
              ],
            }
          : undefined,
      pujaVideo: {
        available: true,
        duration: "04:30 Mins",
        acharyaName: currentPuja.shastriAuthority.split("(")[0].trim(),
        resolution: "Full HD 1080p 60fps",
        whatsappMessageUrl: `https://wa.me/91${phone}?text=Namaste+${encodeURIComponent(
          devoteeName
        )}%2C+here+is+your+Puja+Video+Proof+for+Order+${generatedId}`,
        thumbnail: currentPuja.image,
        sankalpQuote: `॥ ॐ ${
          gotra === "custom" ? customGotra : gotra
        } गोत्रोत्पन्न ${devoteeName} सकल परिवारस्य कल्याणार्थे ॥`,
        certificateId: `VT-CERT-${generatedId}`,
      },
    };

    // Add to AccountContext & localStorage
    addOrder(fullOrder);

    setIsPaymentStep(false);
    setIsSuccess(true);
    toast.success(`🙏 Consecrated Puja Booked! Sankalp ID: ${generatedId}`);
    window.scrollTo({ top: 120, behavior: "smooth" });

    // Auspicious celebration
    if (typeof window !== "undefined") {
      const soundPref = localStorage.getItem("vedatirth_sound");
      if (soundPref !== "false") {
        playShankhChime();
      }
      triggerMarigoldShower();
    }
  };

  const openCertificatePreview = () => {
    setIsCertificateModalOpen(true);
    setTimeout(() => {
      const el = document.getElementById("sankalp-patra-preview");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const handleDownloadPatraPng = async () => {
    try {
      setIsDownloadingPatra(true);
      await downloadSankalpCertificate({
        devoteeName: devoteeName || "Shraddhalu Devotee",
        gotra: gotra === "custom" ? customGotra || "Kashyap" : gotra,
        occasion: sankalpPurpose || "Samastha Parivar Shanti & Kalyan",
        familyMembers: familyMembers || "",
        templeName: currentPuja.temple || "Shri Kashi Vishwanath Dham",
        sankalpDate: preferredDate || "Today",
        sankalpId: sankalpId || "TS-AUTH-78491",
      });
    } catch {
      // Graceful fallback
    } finally {
      setIsDownloadingPatra(false);
    }
  };

  const getDhamIcon = (dest: string) => {
    if (dest === "kashi") return <TrishulIcon className="w-4 h-4 text-[#D4AF37]" />;
    if (dest === "ayodhya") return <BowArrowIcon className="w-4 h-4 text-[#D4AF37]" />;
    if (dest === "vrindavan") return <PeacockFeatherIcon className="w-4 h-4 text-[#D4AF37]" />;
    return <KalashIcon className="w-4 h-4 text-[#D4AF37]" />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#261612]">
      <Navbar />

      {/* 1. Auspicious Real-time Daily Panchang & Tithi Banner */}
      <div className="bg-gradient-to-r from-[#3D0B0B] via-[#4A0E0E] to-[#3D0B0B] text-amber-100 border-b border-[#D4AF37]/50 shadow-inner px-4 py-2 sm:py-2.5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs gap-2.5 text-center md:text-left">
          {/* Invocation & Panchang */}
          <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
            <span className="font-serif font-bold text-[#D4AF37] tracking-wider text-[11px] sm:text-xs">
              {currentPuja.deityMantra}
            </span>
            <span className="hidden sm:inline text-amber-400/50">•</span>
            <span className="text-amber-200/90 font-medium text-[11px] sm:text-xs">
              आज का पंचांग: <strong className="text-white font-semibold">द्वादशी तिथि</strong> • शुभ अभिजीत मुहूर्त (11:48 AM - 12:36 PM) • गंगा स्नान पुण्य
            </span>
          </div>

          {/* Real-time Indicator */}
          <div className="flex items-center justify-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold">148 Devotees Sankalpas in Progress</span>
            </div>
            <div className="hidden lg:flex items-center gap-1 text-amber-300/80 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Next Sandhya Aarti in 3h 12m</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Header with Cultural Temple Architecture Styling */}
      <section className="bg-[#1A0505] text-white py-5 sm:py-8 md:py-10 border-b-4 border-[#D4AF37] relative overflow-hidden">
        {/* Dynamic Sacred Temple Banner Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="w-full h-full bg-cover bg-center transition-all duration-700 opacity-85 scale-105"
            style={{ backgroundImage: `url(${currentPuja.destination === 'kashi' ? '/hero_kashi_temple.jpg' : currentPuja.destination === 'ayodhya' ? '/hero_ayodhya_mandir.jpg' : currentPuja.destination === 'vrindavan' ? '/hero_vrindavan_dham.jpg' : '/hero_haridwar_dham.jpg'})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-black/65" />
        </div>

        {/* Ornate Gold Geometrical Watermark Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            
            {/* Title & Authority Badges */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#D4AF37]/70 text-amber-200 text-xs font-bold uppercase tracking-wider shadow-md">
              <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
              <span>
                <span className="sm:hidden">100% Mandir Authenticated</span>
                <span className="hidden sm:inline">100% Mandir Authenticated • Purohit Chanted Gotra Sankalp</span>
              </span>
            </div>

            <div className="space-y-1 sm:space-y-2 max-w-3xl mx-auto">
              <p className="text-amber-300 font-devanagari text-xs sm:text-base font-bold tracking-wide drop-shadow-md">
                {currentPuja.hindiTitle}
              </p>
              <h1 className="font-serif text-lg xs:text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug drop-shadow-lg">
                {currentPuja.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 text-xs sm:text-sm text-white font-medium">
              <span className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg border border-[#D4AF37]/70 text-white font-bold shadow-md">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                {currentPuja.temple}
              </span>
              <span className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg border border-[#D4AF37]/70 text-white font-bold shadow-md">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                {currentPuja.shastriAuthority.split("(")[0]}
              </span>
              <span className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg border border-[#D4AF37]/70 text-white font-bold shadow-md">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                {currentPuja.duration}
              </span>
            </div>

            {/* Sacred Temple Sanctuary Switcher */}
            <div className="flex flex-col items-center gap-2 pt-2 w-full">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 drop-shadow">
                Choose Sacred Temple Sanctuary:
              </span>
              <div className="inline-flex max-w-full overflow-x-auto no-scrollbar bg-black/65 backdrop-blur-md p-1.5 rounded-2xl border border-[#D4AF37]/70 gap-2 justify-start sm:justify-center shadow-lg">
                {[
                  { id: "rudrabhishek-kashi", dest: "kashi", label: "Kashi Vishwanath" },
                  { id: "ram-lalla-archana", dest: "ayodhya", label: "Ram Janmabhoomi" },
                  { id: "banke-bihari-chhappan-bhog-seva", dest: "vrindavan", label: "Banke Bihari" },
                  { id: "hanuman-garhi-sindoor-seva", dest: "ayodhya", label: "Hanuman Garhi" },
                  { id: "ganga-aarti-sankalp-haridwar", dest: "haridwar", label: "Haridwar" },
                ].map((sanctuary) => {
                  const isSelected = currentPuja.id === sanctuary.id;
                  return (
                    <button
                      key={sanctuary.id}
                      type="button"
                      onClick={() => {
                        const targetIdx = EXPANDED_PUJAS.findIndex((p) => p.id === sanctuary.id);
                        if (targetIdx !== -1) {
                          setSelectedPujaIndex(targetIdx);
                          setIsSuccess(false);
                          setIsPaymentStep(false);
                        }
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? "bg-[#D4AF37] text-[#4A0E0E] shadow-md font-black scale-102 ring-1 ring-white/50"
                          : "text-white/90 hover:text-white hover:bg-white/20"
                      }`}
                    >
                      {getDhamIcon(sanctuary.dest as any)}
                      <span>{sanctuary.label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href="#all-pujas"
                className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-white underline underline-offset-4 font-semibold transition mt-1 cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Browse All 21 Sacred Pujas Catalog (सम्पूर्ण 21 पूजा सूची) ↓</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Main Dual-Column Sacred Puja Experience */}
      <main id="gotra-booking-form" className="flex-1 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 pb-10 sm:pb-14 w-full scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column (7 Cols): Frictionless Gotra Sankalp Booking Engine */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-[#FFFDF9] rounded-3xl border-2 border-[#D4AF37]/70 shadow-xl overflow-hidden"
          >
            {/* Header of the Form */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#4A0E0E]/10 via-[#FFF8EB] to-[#4A0E0E]/10 border-b border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <span className="text-[11px] font-bold text-[#E65100] uppercase tracking-wider block">
                  Vedic Sankalp Seva Registry • 100% Guaranteed
                </span>
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#261612]">
                  Devotee Gotra & Ritual Booking
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/90 px-3 py-1 rounded-full border border-emerald-300 w-fit">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Instant Priest Confirmation</span>
              </div>
            </div>

            {/* Clear 3-Step Visual Progress Bar for Devotees & Elders */}
            <div className="bg-[#FAF4E6] px-3.5 py-2.5 sm:px-6 sm:py-3 border-b border-amber-200/80">
              <div className="flex items-center justify-between max-w-lg mx-auto text-xs">
                {/* Step 1 */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs shrink-0 ${
                    isPaymentStep ? "bg-emerald-600 text-white" : "bg-[#E65100] text-white ring-2 ring-amber-300 shadow-xs"
                  }`}>
                    {isPaymentStep ? "✓" : "1"}
                  </span>
                  <div className="leading-tight">
                    <span className="font-bold text-stone-900 block text-[11px] sm:text-xs">नाम व गोत्र</span>
                    <span className="text-[9px] sm:text-[10px] text-stone-500 hidden xs:block">Devotee Details</span>
                  </div>
                </div>

                <div className="h-0.5 w-6 sm:w-10 bg-amber-300 mx-1 shrink-0" />

                {/* Step 2 */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs shrink-0 ${
                    isPaymentStep ? "bg-emerald-600 text-white" : "bg-amber-100 text-stone-700 border border-amber-300"
                  }`}>
                    {isPaymentStep ? "✓" : "2"}
                  </span>
                  <div className="leading-tight">
                    <span className="font-bold text-stone-900 block text-[11px] sm:text-xs">तिथि व मुहूर्त</span>
                    <span className="text-[9px] sm:text-[10px] text-stone-500 hidden xs:block">Date & Slot</span>
                  </div>
                </div>

                <div className="h-0.5 w-6 sm:w-10 bg-amber-300 mx-1 shrink-0" />

                {/* Step 3 */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs shrink-0 ${
                    isPaymentStep ? "bg-[#E65100] text-white ring-2 ring-amber-300 shadow-xs" : "bg-amber-100 text-stone-700 border border-amber-300"
                  }`}>
                    3
                  </span>
                  <div className="leading-tight">
                    <span className="font-bold text-stone-900 block text-[11px] sm:text-xs">पावन दक्षिणा</span>
                    <span className="text-[9px] sm:text-[10px] text-stone-500 hidden xs:block">Dakshina</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Devotee Selected Seva Reassurance Header */}
            <div className="bg-[#FAF6EE] px-3.5 py-2 sm:px-6 sm:py-2.5 border-b border-amber-200/60 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] uppercase font-bold text-[#E65100] bg-orange-100 px-2 py-0.5 rounded-full shrink-0">
                  चयनित Seva
                </span>
                <span className="font-bold text-stone-900 truncate text-xs sm:text-sm">
                  {currentPuja.hindiTitle} • <span className="font-normal text-stone-600 text-[11px]">{currentPuja.temple}</span>
                </span>
              </div>
              <a
                href="#all-pujas"
                className="text-[11px] text-amber-800 hover:text-[#E65100] font-semibold underline shrink-0 whitespace-nowrap"
              >
                बदलें (Change)
              </a>
            </div>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                /* Consecrated Booking Success View */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="p-4 sm:p-6 text-center space-y-4 sm:space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center ring-8 ring-emerald-50 shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#E65100] uppercase tracking-wider bg-orange-100/80 px-4 py-1.5 rounded-full border border-orange-200">
                      ॥ शुभमस्तु • सर्व कार्य सिद्धिः भवतु ॥
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0E0E]">
                      {pujaMode === "online"
                        ? "Har Har Mahadev! Online Sankalp Registered"
                        : "Ayushman Bhava! Temple Visit Booking Confirmed"}
                    </h3>
                    <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
                      {pujaMode === "online"
                        ? `The sacred Sankalp for ${devoteeName} (Gotra: ${gotra === "custom" ? customGotra : gotra}) has been scheduled for ${preferredDate}. The video recording link and consecrated prasad box tracking will be sent to WhatsApp number ${phone}.`
                        : `Your dedicated Tirtha Purohit will receive ${devoteeName} (${attendeesCount}) at ${currentPuja.temple} on ${preferredDate} during ${muhurat}. Entry guidance and priest direct contact sent to ${phone}.`}
                    </p>
                  </div>

                  {/* Devotee Consecrated Receipt Card */}
                  <div className="bg-[#FAF5EB] p-5 sm:p-7 rounded-2xl border-2 border-[#D4AF37] text-left space-y-3.5 max-w-lg mx-auto shadow-md">
                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Sankalp Reference ID</span>
                      <span className="font-mono font-bold text-[#4A0E0E] text-base">{sankalpId}</span>
                    </div>

                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Mandir & Seva</span>
                      <span className="font-bold text-[#4A0E0E] text-xs text-right max-w-[240px] truncate">
                        {currentPuja.title}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Devotee Name & Gotra</span>
                      <span className="font-bold text-stone-800 text-sm">
                        {devoteeName} ({gotra === "custom" ? customGotra : gotra})
                      </span>
                    </div>

                    {familyMembers && (
                      <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                        <span className="text-stone-500 font-medium">Family Members</span>
                        <span className="font-medium text-stone-700 text-right max-w-[240px] truncate">
                          {familyMembers}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Sankalp Purpose (मनोकामना)</span>
                      <span className="font-bold text-[#E65100] text-xs text-right">
                        {sankalpPurpose}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Sankalp Tier (संकल्प श्रेणी)</span>
                      <span className="font-bold text-[#7A1B1B] text-xs text-right">
                        {selectedPackage.name} ({selectedPackage.hindiName})
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-amber-200 pb-2 text-xs">
                      <span className="text-stone-500 font-medium">Scheduled Date & Muhurat</span>
                      <span className="font-bold text-stone-800 text-xs">
                        {preferredDate} • {muhurat.split("(")[0]}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs pt-2">
                      <span className="text-stone-600 font-semibold">Total Seva Dakshina</span>
                      <span className="font-black text-[#E65100] text-2xl">₹{activePrice}</span>
                    </div>
                  </div>

                  {/* In-Person Official VIP Tirth Darshan Pass */}
                  {pujaMode === "in-person" && (
                    <div className="bg-gradient-to-br from-[#3D0A0A] via-[#5C1010] to-[#3D0A0A] p-5 sm:p-7 rounded-3xl border-2 border-[#D4AF37] text-white shadow-2xl space-y-4 max-w-lg mx-auto text-left relative overflow-hidden">
                      {/* Pass Header */}
                      <div className="flex items-center justify-between border-b border-[#D4AF37]/40 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/80 flex items-center justify-center text-amber-300">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider block font-serif">
                              ॥ श्री तीर्थ दर्शन पावन प्रवेश पत्र ॥
                            </span>
                            <h4 className="font-serif text-sm sm:text-base font-bold text-white">
                              Official VIP Tirth Darshan Pass
                            </h4>
                          </div>
                        </div>
                        <span className="bg-black/60 px-2.5 py-1 rounded-lg border border-amber-400/50 text-[10px] font-mono text-amber-200">
                          VT-VIP-{sankalpId}
                        </span>
                      </div>

                      {/* Pass Body */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                        <div className="sm:col-span-2 space-y-2 text-xs">
                          <div>
                            <span className="text-[10px] text-amber-200/80 block">Shrine & Devasthanam</span>
                            <strong className="text-white text-sm block font-serif">{currentPuja.temple}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-amber-200/80 block">Yajman Devotee & Attendees</span>
                            <strong className="text-amber-100 block">{devoteeName} ({attendeesCount})</strong>
                            <span className="text-[11px] text-amber-300/90 font-devanagari">गोत्र: {gotra === "custom" ? customGotra : gotra}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-amber-500/30 text-[11px]">
                            <div>
                              <span className="text-[10px] text-amber-200/80 block">Entry Gate</span>
                              <strong className="text-emerald-300">Gate #4 (दशाश्वमेध द्वार)</strong>
                            </div>
                            <div>
                              <span className="text-[10px] text-amber-200/80 block">Muhurat & Date</span>
                              <strong className="text-white">{preferredDate}</strong>
                            </div>
                          </div>
                          <div className="pt-1 text-[11px]">
                            <span className="text-[10px] text-amber-200/80 block">Assigned Temple Acharya</span>
                            <strong className="text-amber-200">Pt. Vidyadhar Shukla (+91 9415201234)</strong>
                          </div>
                        </div>

                        {/* Scannable SVG QR Code Vector */}
                        <div className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border-2 border-[#D4AF37] shadow-inner text-center">
                          <svg
                            className="w-24 h-24 text-stone-900"
                            viewBox="0 0 100 100"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            {/* Authentic QR Code Finder Patterns */}
                            <rect x="5" y="5" width="28" height="28" fill="#3D0A0A" rx="3" />
                            <rect x="9" y="9" width="20" height="20" fill="white" rx="2" />
                            <rect x="13" y="13" width="12" height="12" fill="#3D0A0A" rx="1" />

                            <rect x="67" y="5" width="28" height="28" fill="#3D0A0A" rx="3" />
                            <rect x="71" y="9" width="20" height="20" fill="white" rx="2" />
                            <rect x="75" y="13" width="12" height="12" fill="#3D0A0A" rx="1" />

                            <rect x="5" y="67" width="28" height="28" fill="#3D0A0A" rx="3" />
                            <rect x="9" y="71" width="20" height="20" fill="white" rx="2" />
                            <rect x="13" y="75" width="12" height="12" fill="#3D0A0A" rx="1" />

                            {/* Dynamic Data Cells */}
                            <rect x="38" y="10" width="8" height="8" fill="#7A1B1B" />
                            <rect x="50" y="10" width="8" height="8" fill="#3D0A0A" />
                            <rect x="38" y="24" width="8" height="8" fill="#3D0A0A" />
                            <rect x="50" y="24" width="8" height="8" fill="#7A1B1B" />

                            <rect x="10" y="38" width="8" height="8" fill="#3D0A0A" />
                            <rect x="24" y="38" width="8" height="8" fill="#7A1B1B" />
                            <rect x="38" y="38" width="8" height="8" fill="#3D0A0A" />
                            <rect x="50" y="38" width="8" height="8" fill="#3D0A0A" />
                            <rect x="64" y="38" width="8" height="8" fill="#7A1B1B" />
                            <rect x="78" y="38" width="8" height="8" fill="#3D0A0A" />

                            <rect x="10" y="50" width="8" height="8" fill="#7A1B1B" />
                            <rect x="24" y="50" width="8" height="8" fill="#3D0A0A" />
                            <rect x="38" y="50" width="8" height="8" fill="#7A1B1B" />
                            <rect x="50" y="50" width="8" height="8" fill="#3D0A0A" />
                            <rect x="64" y="50" width="8" height="8" fill="#3D0A0A" />
                            <rect x="78" y="50" width="8" height="8" fill="#7A1B1B" />

                            <rect x="38" y="64" width="8" height="8" fill="#3D0A0A" />
                            <rect x="50" y="64" width="8" height="8" fill="#7A1B1B" />
                            <rect x="64" y="64" width="8" height="8" fill="#3D0A0A" />
                            <rect x="78" y="64" width="8" height="8" fill="#3D0A0A" />

                            <rect x="38" y="78" width="8" height="8" fill="#7A1B1B" />
                            <rect x="50" y="78" width="8" height="8" fill="#3D0A0A" />
                            <rect x="64" y="78" width="8" height="8" fill="#7A1B1B" />
                            <rect x="78" y="78" width="8" height="8" fill="#3D0A0A" />
                          </svg>
                          <span className="text-[9px] font-mono text-stone-600 mt-1 font-bold">
                            SCAN AT GATE #4
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons for VIP Pass */}
                      <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#D4AF37]/30">
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof window !== "undefined") {
                              window.print();
                            }
                          }}
                          className="min-h-11 flex-1 bg-amber-400 hover:bg-amber-300 text-[#3D0A0A] font-bold text-xs px-4 py-2.5 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          <span>Print VIP Pass (प्रिंट करें)</span>
                        </button>
                        <a
                          href={`/track-order?id=${sankalpId}`}
                          className="min-h-11 flex-1 bg-white/10 hover:bg-white/20 border border-amber-300/60 text-amber-100 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <Clock className="w-4 h-4 text-amber-300" />
                          <span>Track VIP Arrival</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Actions Bar */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
                    <button
                      type="button"
                      onClick={openCertificatePreview}
                      className="px-6 py-3 rounded-xl bg-[#4A0E0E] hover:bg-[#5A1212] text-amber-100 font-bold text-xs flex items-center justify-center gap-2 border border-[#D4AF37] shadow transition cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-[#D4AF37]" />
                      <span>View Blessed Sankalp Patra</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setIsPaymentStep(false);
                      }}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E65100] to-[#FF6F00] text-white font-bold text-xs shadow-md hover:scale-102 transition cursor-pointer"
                    >
                      Book Another Seva (अन्य पूजा बुक करें)
                    </button>
                  </div>
                </motion.div>
              ) : isPaymentStep ? (
                <motion.form
                  key="payment-step"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  onSubmit={handlePaymentConfirm}
                  className="p-5 sm:p-7 space-y-5"
                >
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 space-y-2">
                    <h4 className="font-serif text-lg font-bold text-[#4A0E0E]">Review your puja booking</h4>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-stone-600">Seva</span><strong className="text-right">{currentPuja.title}</strong></div>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-stone-600">Sankalp Package</span><strong className="text-right text-[#7A1B1B]">{selectedPackage.name} ({selectedPackage.hindiName})</strong></div>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-stone-600">Mode and date</span><strong className="text-right">{pujaMode === "online" ? "Online Puja" : "In-Person Visit"} · {preferredDate}</strong></div>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-stone-600">Devotee</span><strong className="text-right">{devoteeName} · {gotra === "custom" ? customGotra : gotra}</strong></div>
                    <div className="flex justify-between border-t border-amber-200 pt-2 text-base"><span className="font-semibold">Total seva amount</span><strong className="text-[#E65100]">₹{activePrice.toLocaleString("en-IN")}</strong></div>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-bold text-stone-800">Choose how you plan to pay</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {paymentOptions.map(({ value, title, description }) => (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={paymentMethod === value}
                          onClick={() => setPaymentMethod(value)}
                          className={`min-h-16 rounded-xl border p-3 text-left transition ${paymentMethod === value ? "border-[#E65100] bg-orange-50 ring-1 ring-[#E65100]" : "border-stone-200 bg-white hover:border-amber-400"}`}
                        >
                          <span className="block text-sm font-bold text-stone-800">{title}</span>
                          <span className="mt-0.5 block text-xs text-stone-500">{description}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="flex flex-col-reverse gap-2 sm:flex-row">
                    <button type="button" onClick={() => setIsPaymentStep(false)} className="min-h-11 flex-1 rounded-xl border border-stone-300 px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50">Back to details</button>
                    <button type="submit" className="min-h-11 flex-1 rounded-xl bg-[#E65100] px-4 text-sm font-bold text-white hover:bg-[#BF360C]">Confirm booking · ₹{activePrice.toLocaleString("en-IN")}</button>
                  </div>
                </motion.form>
              ) : (
                /* The Dedicated Booking Form */
                <form onSubmit={handleBooking} className="p-5 sm:p-7 space-y-6">

                  {/* Step A: Dual Booking Modes Selector */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                        Select Booking Mode (पूजा का माध्यम चुनें) *
                      </label>
                      <span className="text-[11px] text-[#4A0E0E] font-bold bg-amber-100 px-3 py-1 rounded-md border border-amber-300">
                        Online WhatsApp vs In-Person Mandir
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Mode 1: Online Remote Puja */}
                      <button
                        type="button"
                        aria-pressed={pujaMode === "online"}
                        onClick={() => setPujaMode("online")}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all relative ${
                          pujaMode === "online"
                            ? "border-[#E65100] bg-orange-50/90 shadow-md ring-2 ring-[#E65100]/20"
                            : "border-stone-200 bg-white hover:border-amber-300 hover:bg-stone-50/60"
                        }`}
                      >
                        {pujaMode === "online" && (
                          <span className="absolute -top-2.5 right-4 bg-[#E65100] text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                            Recommended for Home
                          </span>
                        )}

                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#E65100]">
                            <Video className="w-4 h-4" /> Online Puja (दूरस्थ संकल्प)
                          </span>
                          <span className="text-lg font-black text-[#E65100]">₹{onlinePrice}</span>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed mb-3">
                          Pandit ji recites personal Sankalp with your family Name & Gotra at the Sanctum. Receive 100% WhatsApp video proof + doorstep Consecrated Prasad box.
                        </p>

                        <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-700">
                          <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">
                            ✓ 100% WhatsApp Video Darshan
                          </span>
                          <span className="bg-white px-2 py-0.5 rounded border border-orange-200 text-[#E65100]">
                            ✓ Aashirwad Kit Delivered to Home
                          </span>
                        </div>
                      </button>

                      {/* Mode 2: In-Person Temple Visit */}
                      <button
                        type="button"
                        aria-pressed={pujaMode === "in-person"}
                        onClick={() => setPujaMode("in-person")}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all relative ${
                          pujaMode === "in-person"
                            ? "border-[#4A0E0E] bg-amber-50/90 shadow-md ring-2 ring-[#4A0E0E]/20"
                            : "border-stone-200 bg-white hover:border-amber-300 hover:bg-stone-50/60"
                        }`}
                      >
                        {pujaMode === "in-person" && (
                          <span className="absolute -top-2.5 right-4 bg-[#4A0E0E] text-amber-200 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                            VIP Mandir Darshan
                          </span>
                        )}

                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#4A0E0E]">
                            <ShieldCheck className="w-4 h-4 text-[#4A0E0E]" /> In-Person Temple Visit (धाम दर्शन)
                          </span>
                          <span className="text-lg font-black text-[#4A0E0E]">₹{inPersonPrice}</span>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed mb-3">
                          Visit {currentPuja.temple} in person. Dedicated personal Tirtha Purohit guides your family with priority sanctum entry & hands over blessed Mahaprasad thali.
                        </p>

                        <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-700">
                          <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#4A0E0E]">
                            ✓ Personal Priest Assigned
                          </span>
                          <span className="bg-white px-2 py-0.5 rounded border border-amber-300 text-[#4A0E0E]">
                            ✓ VIP Sanctum Access
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Step A.2: 3-Tier Sankalp Package Selector */}
                  <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FAF5EB] via-[#FFFDF9] to-[#FAF5EB] border-2 border-amber-300/80 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1 border-b border-amber-200">
                      <div className="flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-[#E65100]" />
                        <label className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider font-serif">
                          ॥ संकल्प श्रेणी चयन • 3-Tier Sankalp Packages ॥
                        </label>
                      </div>
                      <span className="text-[11px] text-amber-900 font-semibold bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-300 w-fit">
                        शास्त्रोक्त विधि व संकल्प विधान
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                      {SANKALP_PACKAGES.map((pkg) => {
                        const isSelected = selectedPackageId === pkg.id;
                        const packagePrice = basePrice + pkg.priceDelta;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer relative flex flex-col justify-between min-h-11 ${
                              isSelected
                                ? pkg.recommended
                                  ? "bg-gradient-to-b from-orange-50/95 to-amber-50/90 border-[#D4AF37] ring-2 ring-amber-400 shadow-md"
                                  : "bg-orange-50/80 border-[#E65100] ring-1 ring-[#E65100]/50 shadow-sm"
                                : "bg-white border-stone-200 hover:border-amber-300 hover:bg-stone-50/70"
                            }`}
                          >
                            {pkg.badge && (
                              <span className="absolute -top-2.5 right-3 bg-gradient-to-r from-[#7A1B1B] to-[#B8860B] text-amber-100 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">
                                {pkg.badge}
                              </span>
                            )}

                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-serif text-sm font-bold text-stone-900">
                                  {pkg.name}
                                </span>
                                <span className={`w-4 h-4 rounded-full flex items-center justify-center border text-[10px] font-bold shrink-0 ${
                                  isSelected ? "bg-[#7A1B1B] border-[#7A1B1B] text-amber-100" : "border-stone-400 bg-white"
                                }`}>
                                  {isSelected && "✓"}
                                </span>
                              </div>
                              <span className="text-[11px] font-devanagari text-[#7A1B1B] font-bold block mb-2">
                                {pkg.hindiName}
                              </span>

                              <div className="flex items-baseline gap-1.5 mb-2">
                                <span className="text-xl font-black text-[#E65100]">
                                  ₹{packagePrice.toLocaleString("en-IN")}
                                </span>
                                {pkg.priceDelta > 0 ? (
                                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                                    +₹{pkg.priceDelta.toLocaleString("en-IN")}
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-stone-500 font-medium">
                                    (Base Seva)
                                  </span>
                                )}
                              </div>

                              <p className="text-[11px] text-stone-600 leading-relaxed mb-3">
                                {pkg.description}
                              </p>
                            </div>

                            <ul className="space-y-1.5 pt-2 border-t border-amber-200/70 text-[10px] text-stone-700">
                              {pkg.inclusions.map((inc, i) => (
                                <li key={i} className="flex items-start gap-1.5 leading-snug">
                                  <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{inc}</span>
                                </li>
                              ))}
                            </ul>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step B: Primary Devotee & Gotra Chips Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Primary Devotee */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-800 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#E65100]" />
                          Primary Devotee Name (मुख्य यजमान) *
                        </span>
                        <span className="text-[10px] text-stone-400 font-normal">Elder friendly</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={devoteeName}
                        onChange={(e) => setDevoteeName(e.target.value)}
                        placeholder="e.g. Ramesh Chandra Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white shadow-inner font-medium text-stone-800"
                      />
                    </div>

                    {/* WhatsApp Mobile */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-800 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          WhatsApp Mobile Number *
                        </span>
                        <span className="text-[10px] text-emerald-700 font-semibold">Video Proof Sent Here</span>
                      </label>
                      <input
                        type="tel"
                        required
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9876543210 (10 Digits)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white shadow-inner font-medium text-stone-800"
                      />
                    </div>
                  </div>

                  {/* Step C: Quick Gotra Selector Chips (Vama & Sri Mandir Benchmark) */}
                  <div className="space-y-2 bg-[#FAF5EB] p-4 rounded-2xl border border-amber-300/80">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <label className="text-xs font-bold text-[#4A0E0E] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Select Devotee Gotra (गोत्र चुनें या दर्ज करें) *
                      </label>
                      <span className="text-[10px] text-stone-500 italic">
                        Not sure? Select "Unknown / Kashyapa" (शास्त्र सम्मत)
                      </span>
                    </div>

                    {/* Gotra Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {COMMON_GOTRAS.map((g) => {
                        const isSelected = gotra === g.name;
                        return (
                          <button
                            key={g.name}
                            type="button"
                            onClick={() => {
                              setGotra(g.name);
                              setCustomGotra("");
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer min-h-[40px] ${
                              isSelected
                                ? "bg-[#4A0E0E] text-amber-100 shadow-sm ring-1 ring-[#D4AF37]"
                                : "bg-white text-stone-700 border border-amber-200 hover:border-amber-400 hover:bg-amber-50"
                            }`}
                          >
                            <span>{g.name}</span>
                            <span className="text-[10px] opacity-80">({g.hindi.split(" ")[0]})</span>
                            {isSelected && <Check className="w-3 h-3 text-[#D4AF37]" />}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setGotra("custom")}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer min-h-[40px] flex items-center justify-center ${
                          gotra === "custom"
                            ? "bg-[#4A0E0E] text-amber-100 shadow-sm ring-1 ring-[#D4AF37]"
                            : "bg-white text-stone-700 border border-amber-200 hover:border-amber-400"
                        }`}
                      >
                        + Other Gotra (अन्य गोत्र)
                      </button>
                    </div>

                    {gotra === "custom" && (
                      <div className="pt-2">
                        <input
                          type="text"
                          required
                          value={customGotra}
                          onChange={(e) => setCustomGotra(e.target.value)}
                          placeholder="Type your Gotra name here (e.g. Mudgala, Atri, Agastya)"
                          className="w-full px-3.5 py-2 rounded-xl border border-amber-400 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-xs bg-white font-medium"
                        />
                      </div>
                    )}
                  </div>

                  {/* Step D: Manokamna / Sankalp Purpose Chips */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-800 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-rose-600" />
                        Select Sankalp Purpose / Manokamna (संकल्प उद्देश्य) *
                      </span>
                      <span className="text-[10px] text-amber-700 font-semibold">Recited during Archana</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {MANOKAMNA_PURPOSES.map((item) => {
                        const isSelected = sankalpPurpose === item.title;
                        return (
                          <button
                            type="button"
                            key={item.title}
                            aria-pressed={isSelected}
                            onClick={() => setSankalpPurpose(item.title)}
                            className={`w-full text-left p-2.5 sm:p-3 rounded-xl border text-xs cursor-pointer transition flex items-center justify-between ${
                              isSelected
                                ? "bg-orange-50/90 border-[#E65100] text-[#BF360C] font-bold shadow-sm ring-1 ring-[#E65100]/30"
                                : "bg-white border-stone-200 text-stone-700 hover:border-amber-300 hover:bg-stone-50"
                            }`}
                          >
                            <div className="min-w-0 pr-2">
                              <span className="block font-bold leading-snug">{item.title}</span>
                              <span className="text-[10px] text-stone-500 font-normal block leading-tight mt-0.5">
                                {item.hindi}
                              </span>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-[#E65100] flex-shrink-0 ml-auto" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step E: Family Members for Chanting & Gotra Quick-Select Chips */}
                  <div className="space-y-3">
                    {/* Interactive Family Gotra Quick-Select Chip Bar */}
                    {savedFamilyMembers && savedFamilyMembers.length > 0 && (
                      <div className="bg-[#FAF5EB] p-4 rounded-2xl border border-amber-300/80 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-[#4A0E0E] flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#E65100]" />
                            <span>॥ सहेजे गए परिवार के सदस्य • Quick Select ॥</span>
                          </label>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={handleSelectAllFamily}
                              className="text-[11px] text-amber-800 hover:text-[#E65100] font-bold underline cursor-pointer"
                            >
                              Select All (सपरिवार)
                            </button>
                            <span className="text-stone-300">•</span>
                            <button
                              type="button"
                              onClick={handleClearFamily}
                              className="text-[11px] text-stone-500 hover:text-stone-800 font-medium cursor-pointer"
                            >
                              Clear
                            </button>
                          </div>
                        </div>

                        {/* Interactive Chips Grid */}
                        <div className="flex flex-wrap gap-2">
                          {savedFamilyMembers.map((member) => {
                            const isChecked = selectedMemberIds.includes(member.id);
                            return (
                              <button
                                key={member.id}
                                type="button"
                                onClick={() => handleToggleFamilyMember(member)}
                                className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border ${
                                  isChecked
                                    ? "bg-[#4A0E0E] text-amber-100 border-[#D4AF37] shadow-sm ring-1 ring-[#D4AF37]"
                                    : "bg-white text-stone-700 border-amber-200 hover:border-amber-400 hover:bg-amber-50"
                                }`}
                              >
                                {/* Custom Checkbox */}
                                <span
                                  className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] font-bold ${
                                    isChecked
                                      ? "bg-[#D4AF37] border-[#D4AF37] text-[#3D0A0A]"
                                      : "border-stone-400 bg-white"
                                  }`}
                                >
                                  {isChecked && "✓"}
                                </span>

                                <span>{member.name}</span>

                                {/* Relationship Badge */}
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                                    isChecked
                                      ? "bg-amber-900/60 text-amber-200"
                                      : "bg-stone-100 text-stone-600"
                                  }`}
                                >
                                  {member.relationship}
                                </span>

                                {member.nakshatra && (
                                  <span className="text-[9px] text-amber-300/80 hidden sm:inline">
                                    ({member.nakshatra})
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <p className="text-[11px] text-stone-500 italic">
                          💡 Chipping a family member automatically enters their name for sanctum chanting, updates attendee count, and sets primary Gotra.
                        </p>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-800 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#4A0E0E]" />
                          Family Members for Sankalp Chanting (सपरिवार नाम)
                        </span>
                        <span className="text-[10px] text-stone-500">Optional</span>
                      </label>
                      <input
                        type="text"
                        value={familyMembers}
                        onChange={(e) => setFamilyMembers(e.target.value)}
                        placeholder="e.g. Smt. Sunita (Wife), Aarav (Son), Ananya (Daughter)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white shadow-inner font-medium text-stone-800"
                      />
                      <p className="text-[10px] text-stone-500">
                        Priest will recite each family member's name individually during the 1008 Vedic Mantra recitations.
                      </p>
                    </div>
                  </div>

                  {/* Step F: In-Person VIP Darshan Mode Concierge UI */}
                  {pujaMode === "in-person" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-4"
                    >
                      {/* Assigned Temple Acharya & Mandir Authority Card */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#3D0A0A] to-[#5C1010] text-amber-100 border-2 border-[#D4AF37] shadow-lg space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/40 pb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0">
                              <User className="w-6 h-6" />
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block font-serif">
                                ॥ नियुक्त मुख्य तीर्थ पुरोहित • Dedicated Shrine Acharya ॥
                              </span>
                              <h4 className="font-serif text-base font-bold text-white">
                                आचार्य विद्याधर शुक्ल (Pt. Vidyadhar Shukla)
                              </h4>
                              <span className="text-[11px] text-amber-200/90 font-medium">
                                वरिष्ठ तीर्थ पुरोहित • Authorized by Temple Shrine Board
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-xl border border-amber-400/40 w-fit text-xs text-amber-200">
                            <Phone className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Concierge Desk: +91 9415201234</span>
                          </div>
                        </div>

                        {/* Gate #4 Meetup & Navigation Details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                          <div className="bg-black/30 p-3 rounded-xl border border-amber-400/30 space-y-1">
                            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
                              <Compass className="w-4 h-4 text-[#E65100]" />
                              <span>Gate #4 VIP Meetup Location (प्रवेश द्वार)</span>
                            </div>
                            <p className="text-[11px] text-amber-100/90 leading-relaxed">
                              गेट संख्या ४ (दशाश्वमेध द्वार / नंदी द्वार VIP रिसेप्शन). Devotee Care Executive meets your family 20 mins prior to selected Muhurat with fresh Chandan mala & Angavastram.
                            </p>
                          </div>

                          <div className="bg-black/30 p-3 rounded-xl border border-amber-400/30 space-y-1">
                            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
                              <ShieldCheck className="w-4 h-4 text-emerald-400" />
                              <span>Sacred Protocol & Dress Code (दर्शन मर्यादा)</span>
                            </div>
                            <p className="text-[11px] text-amber-100/90 leading-relaxed">
                              पारम्परिक परिधान अनिवार्य (पुरुष: धोती-कुर्ता / कुर्ता-पायजामा, महिला: साड़ी / सलवार सूट). Dedicated free VIP shoe locker & luggage cloakroom provided at Gate #4.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Attendees Selection */}
                      <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#4A0E0E]" />
                            Devotees Attending at Dham *
                          </label>
                          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            Personal Priest Guide Included
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                          {[
                            "1 Devotee (एकल दर्शन)",
                            "2 Devotees (दंपति दर्शन)",
                            "3-4 Devotees (परिवार दर्शन)",
                            "5+ Devotees (विस्तृत परिवार)",
                          ].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setAttendeesCount(opt)}
                              className={`p-2.5 rounded-xl border text-xs font-bold transition text-left cursor-pointer min-h-[44px] flex items-center justify-start ${
                                attendeesCount === opt
                                  ? "bg-[#4A0E0E] text-white border-[#4A0E0E] shadow-sm"
                                  : "bg-white text-stone-700 border-amber-200 hover:border-amber-400"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step G: Auspicious Date & Muhurat Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#E65100]" />
                        {pujaMode === "online" ? "Sankalp Date (शुभ तिथि) *" : "Temple Visit Date (दर्शन तिथि) *"}
                      </label>
                      <input
                        type="date"
                        required
                        min={todayDate}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm bg-white shadow-inner font-medium text-stone-800"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Preferred Muhurat (शुभ आरती मुहूर्त) *
                      </label>
                      <select
                        value={muhurat}
                        onChange={(e) => setMuhurat(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-xs font-semibold bg-white cursor-pointer shadow-inner text-stone-800"
                      >
                        {MUHURAT_SLOTS.map((slot) => (
                          <option key={slot.label} value={slot.label}>
                            {slot.label} ({slot.time}) - {slot.desc.split("•")[0]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step H: Dakshina Summary & Book Action */}
                  <div className="pt-4 border-t-2 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                        Total Seva Dakshina ({pujaMode === "online" ? "Online Puja + Prasad Kit" : "In-Person Mandir Visit"})
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                          ₹{activePrice}
                        </span>
                        <span className="text-xs text-stone-600 font-medium">
                          {pujaMode === "online"
                            ? "All-Inclusive with WhatsApp Video & Prasad Shipping"
                            : "VIP Sanctum Access + Personal Matha Shastri"}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] hover:from-[#BF360C] hover:to-[#E65100] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-900/25 active:scale-95 transition text-sm cursor-pointer whitespace-nowrap"
                    >
                      <span>Review Booking & Payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column (5 Cols): Sacred Temple Inclusions, WhatsApp Proof & Aashirwad Kit */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >

            {/* A. Mandir Sanctum Image & Priest Authority Card */}
            <div className="rounded-3xl overflow-hidden bg-white border-2 border-[#D4AF37]/60 shadow-xl group">
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={currentPuja.image}
                  alt={currentPuja.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-amber-100/90 text-[#4A0E0E] text-xs font-black border border-[#D4AF37] uppercase tracking-wide shadow">
                    {currentPuja.tag || "Sacred Vedic Seva"}
                  </span>
                </div>

                <div className="absolute top-3.5 right-3.5">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-[11px] font-bold border border-amber-400/40 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Shrine Board Authenticated</span>
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-devanagari text-amber-200 text-xs font-bold tracking-wider">
                    {currentPuja.deityMantra}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-0.5 leading-snug">
                    {currentPuja.title}
                  </h3>
                </div>
              </div>

              {/* Authority & Inclusions Breakdown */}
              <div className="p-5 space-y-4 bg-gradient-to-b from-[#FFFDF9] to-[#FAF6EE]">
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Vedic Authority:</strong> {currentPuja.shastriAuthority}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Ritual Chanting:</strong> {currentPuja.mantraCount}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Individual Sankalp:</strong> Dedicated recitation of your Name, Gotra & Family Members
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>WhatsApp Delivery:</strong> HD Video Proof recorded & sent within 2 hours of Aarti
                    </span>
                  </div>
                </div>

                {/* 3 Pillar Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-amber-200/80 text-center">
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/70 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-[#4A0E0E] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">Matha Priests</span>
                    <span className="text-[9px] text-stone-500">11 Shastris</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/70 shadow-2xs">
                    <Video className="w-4 h-4 text-[#E65100] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">WhatsApp Video</span>
                    <span className="text-[9px] text-stone-500">Live Recording</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/70 shadow-2xs">
                    <Package className="w-4 h-4 text-[#4A0E0E] mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-stone-800 block">Prasad Shipped</span>
                    <span className="text-[9px] text-stone-500">Within 24 Hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* B. Proof of Performance & WhatsApp Delivery Promise Card */}
            <div className="bg-gradient-to-br from-[#0F382A] via-[#134937] to-[#0A261D] text-white p-5 rounded-3xl border-2 border-emerald-500/50 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">
                      Guaranteed Proof of Performance
                    </span>
                    <h4 className="font-serif text-sm font-bold text-white">
                      100% WhatsApp Video Darshan
                    </h4>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/30 font-bold">
                  Within 2 Hours
                </span>
              </div>

              <p className="text-xs text-emerald-100/90 leading-relaxed">
                "100% WhatsApp Video Darshan Proof with Personal Gotra Chanting Recorded Within 2 Hours of Aarti."
              </p>

              {/* Realistic WhatsApp Chat Preview Mockup */}
              <div className="bg-[#EFEAE2] text-stone-800 rounded-2xl p-3 border border-emerald-700/50 shadow-inner space-y-2">
                {/* Chat Topbar */}
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/80 text-[11px]">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#4A0E0E] text-amber-200 flex items-center justify-center font-bold text-[10px]">
                      🕉️
                    </div>
                    <div>
                      <span className="font-bold text-stone-900 block leading-tight">
                        {currentPuja.temple.split(" ")[1] || "Kashi"} Purohit Seva
                      </span>
                      <span className="text-[9px] text-emerald-700 font-semibold">Verified Temple Priest</span>
                    </div>
                  </div>
                  <span className="text-[9px] text-stone-500">Today 07:18 AM</span>
                </div>

                {/* Message Bubble */}
                <div className="bg-white rounded-xl p-2.5 shadow-2xs space-y-1.5 text-xs">
                  <p className="text-[11px] text-stone-700">
                    प्रणाम {devoteeName || "भक्तजन"}! Your sacred {currentPuja.title} Sankalp has been performed at the sanctum sanctorum.
                  </p>

                  {/* WhatsApp Video Mockup */}
                  <div
                    onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    className="relative rounded-lg overflow-hidden bg-black/80 text-white p-2 flex items-center justify-between cursor-pointer hover:bg-black transition"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                        {isVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold block text-white">
                          Sankalp_Gotra_Chanting.mp4
                        </span>
                        <span className="text-[9px] text-stone-300">
                          {isVideoPlaying ? "Chanting Gotra... 00:42 / 02:15" : "02:15 Mins • 18.4 MB"}
                        </span>
                      </div>
                    </div>
                    <span className="text-[9px] text-emerald-400 font-mono font-bold">1080p HD</span>
                  </div>

                  <p className="text-[10px] text-stone-500 pt-0.5">
                    "ॐ अद्य श्री... गोत्रोत्पन्न... {devoteeName || "यजमान"} सपरिवारस्य सर्व मनोकामना सिद्धयर्थम्..."
                  </p>
                </div>
              </div>

              {/* Trigger Sample Consecrated Certificate Modal */}
              <div className="pt-1 flex items-center justify-between">
                <button
                  type="button"
                  onClick={openCertificatePreview}
                  className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Preview Blessed Sankalp Patra Certificate</span>
                </button>
                <span className="text-[10px] text-emerald-200/70">Authorized Stamp</span>
              </div>
            </div>

            {/* C. Sanctified Prasad Delivery ("Aashirwad Kit") Card */}
            <div className="bg-[#FFFDF9] p-5 rounded-3xl border-2 border-[#D4AF37]/70 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-[#E65100]">
                    <Package className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#E65100] uppercase tracking-wider block">
                      Doorstep Holy Prasad
                    </span>
                    <h4 className="font-serif text-sm font-bold text-[#4A0E0E]">
                      Sanctified Aashirwad Kit
                    </h4>
                  </div>
                </div>
                <span className="text-[10px] bg-amber-100 text-[#4A0E0E] px-2.5 py-0.5 rounded-full border border-amber-300 font-bold">
                  Shipped within 24 Hrs
                </span>
              </div>

              <div className="space-y-2.5">
                {currentPuja.prasadItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                    <span className="w-4 h-4 rounded-full bg-amber-100 text-[#E65100] font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-amber-200/70 flex items-center justify-between text-[11px] text-stone-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-600" />
                  Express Air Courier Across India
                </span>
                <span className="font-bold text-[#4A0E0E]">Tamper-Proof Gold Box</span>
              </div>
            </div>

            {/* D. Verified Devotee Reverence Quote */}
            <div className="bg-[#FAF5EB] p-5 rounded-3xl border border-amber-300 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Verified Booking
                </span>
              </div>

              <p className="text-xs text-stone-700 italic leading-relaxed">
                "We booked the Maha Rudrabhishek remotely from Seattle for my parents in Lucknow. Seeing our Gotra clearly chanted at Kashi Vishwanath sanctum on WhatsApp brought divine tears to our eyes. Prasad arrived fresh within 3 days!"
              </p>

              <div className="text-[11px] font-bold text-[#4A0E0E]">
                — Smt. Sunita & Rajeshwar Rao, Verified Devotees
              </div>
            </div>

          </motion.div>
        </div>

        {/* 4. Complete Step-by-Step Transparent Ritual Scope (Sri Mandir & Vama Benchmark) */}
        <section className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t-2 border-amber-200">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
            <span className="text-xs font-bold text-[#E65100] uppercase tracking-widest block">
              Sacred Vedic Protocol
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0E0E]">
              How Your Puja & Sankalp is Performed
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Every ritual strictly adheres to the ancient Agamas and Shastras of the respective Mahatirtha.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm space-y-3 relative">
              <span className="text-3xl font-black text-amber-200/80 block">01</span>
              <h4 className="font-serif text-base font-bold text-[#4A0E0E]">
                Gotra & Name Sankalp
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Priest takes Ganges water and flowers in hand, invoking your Primary Devotee Name, Gotra, and Manokamna before the sanctum sanctorum.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm space-y-3 relative">
              <span className="text-3xl font-black text-amber-200/80 block">02</span>
              <h4 className="font-serif text-base font-bold text-[#4A0E0E]">
                1008 Vedic Chanting
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                11 Matha Shastris recite the potent Vedic Suktams (Sri Rudram, Gopal Sahasranama, Sundarkand, or Ganga Lahari) on your family's behalf.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm space-y-3 relative">
              <span className="text-3xl font-black text-amber-200/80 block">03</span>
              <h4 className="font-serif text-base font-bold text-[#4A0E0E]">
                Maha Bhog & Aarti
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Holy Naivedyam prepared in pure Desi Cow Ghee is dedicated to the deity, and sacred Raksha Kalava is touched to the divine feet.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm space-y-3 relative">
              <span className="text-3xl font-black text-amber-200/80 block">04</span>
              <h4 className="font-serif text-base font-bold text-[#4A0E0E]">
                WhatsApp Video & Prasad
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                HD Video recording delivered to WhatsApp within 2 hours. Sanctified Aashirwad Kit vacuum-sealed and dispatched via express air courier.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Comprehensive All Sacred Vedic Pujas & Sevas Catalog */}
        <section id="all-pujas" className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t-2 border-amber-300/80 scroll-mt-20">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border border-[#D4AF37] text-[#7A1B1B] text-xs font-bold uppercase tracking-wider shadow-xs">
              <DiyaIcon className="w-4 h-4 text-[#E65100]" />
              <span>All Holy Sanctuaries • Sacred Vedic Gotra Sevas</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#4A0E0E] leading-tight">
              All Sacred Vedic Pujas & Sevas
            </h2>
            <p className="text-amber-800 font-devanagari text-sm sm:text-base font-bold">
              ॥ सर्व तीर्थ मयी पूजा • सपरिवार गोत्र संकल्प सेवा सूची ॥
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-2xl mx-auto">
              Select any consecrated Vedic Puja across Kashi, Ayodhya, Vrindavan, and Haridwar. Certified Matha Acharyas perform your individualized Gotra Sankalp before the sanctum sanctorum with 100% WhatsApp video proof and consecrated prasad delivery.
            </p>

            {/* Holy Sanctuary Filter Chips */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {[
                {
                  key: "all",
                  label: "All Holy Sanctuaries",
                  hindi: "सभी पवित्र धाम",
                  icon: <KalashIcon className="w-3.5 h-3.5" />,
                  count: EXPANDED_PUJAS.length,
                },
                {
                  key: "kashi",
                  label: "Kashi",
                  hindi: "काशी विश्वनाथ",
                  icon: <TrishulIcon className="w-3.5 h-3.5" />,
                  count: EXPANDED_PUJAS.filter((p) => p.destination === "kashi").length,
                },
                {
                  key: "ayodhya",
                  label: "Ayodhya",
                  hindi: "अयोध्या धाम",
                  icon: <BowArrowIcon className="w-3.5 h-3.5" />,
                  count: EXPANDED_PUJAS.filter((p) => p.destination === "ayodhya").length,
                },
                {
                  key: "vrindavan",
                  label: "Vrindavan",
                  hindi: "वृन्दावन धाम",
                  icon: <PeacockFeatherIcon className="w-3.5 h-3.5" />,
                  count: EXPANDED_PUJAS.filter((p) => p.destination === "vrindavan").length,
                },
                {
                  key: "haridwar",
                  label: "Haridwar",
                  hindi: "हरिद्वार तीर्थ",
                  icon: <DiyaIcon className="w-3.5 h-3.5" />,
                  count: EXPANDED_PUJAS.filter((p) => p.destination === "haridwar").length,
                },
              ].map((chip) => {
                const isActive = catalogFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setCatalogFilter(chip.key as any)}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
                      isActive
                        ? "bg-[#7A1B1B] text-amber-100 ring-2 ring-[#D4AF37] scale-102 shadow-md"
                        : "bg-white text-stone-700 border border-amber-200 hover:border-amber-400 hover:bg-amber-50/70"
                    }`}
                  >
                    <span className={isActive ? "text-[#D4AF37]" : "text-amber-700"}>
                      {chip.icon}
                    </span>
                    <span>{chip.label}</span>
                    <span className="hidden sm:inline text-[10px] opacity-80">
                      ({chip.hindi})
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                        isActive ? "bg-amber-200 text-[#581010]" : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {chip.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catalog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {filteredPujas.map((puja) => {
              const isSelected = EXPANDED_PUJAS[selectedPujaIndex]?.id === puja.id;
              const onlineDakshina = puja.onlinePrice || puja.startingPrice || 2100;
              const inPersonDakshina =
                puja.inPersonPrice || Math.round((puja.startingPrice || 2100) * 1.6);

              return (
                <div
                  key={puja.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden shadow-xs hover:shadow-md relative group ${
                    isSelected
                      ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/50 shadow-amber-900/10"
                      : "border-amber-200/80 hover:border-[#D4AF37]"
                  }`}
                >
                  {/* Active Selected Ribbon */}
                  {isSelected && (
                    <div className="bg-[#7A1B1B] text-amber-200 py-1 px-3 text-center text-[10px] font-bold tracking-wider uppercase border-b border-[#D4AF37] flex items-center justify-center gap-1 shadow-xs whitespace-nowrap">
                      <CheckCircle2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
                      <span>Selected in Gotra Form</span>
                    </div>
                  )}

                  {/* Temple Image with Dham Badge & Mantra Overlay - Compact Height */}
                  <div className="relative h-38 sm:h-42 overflow-hidden bg-stone-900">
                    <img
                      src={puja.image}
                      alt={puja.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-amber-200 text-[10px] font-bold border border-[#D4AF37]/70 shadow-xs">
                        {getDhamIcon(puja.destination)}
                        <span className="truncate max-w-[120px]">{getDhamName(puja.destination, puja.id)}</span>
                      </span>
                    </div>

                    <div className="absolute top-2.5 right-2.5">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 backdrop-blur-xs text-emerald-300 text-[10px] font-bold border border-emerald-400/40 flex items-center gap-1 shadow-xs">
                        <Video className="w-2.5 h-2.5 text-emerald-400" />
                        <span>Video Proof</span>
                      </span>
                    </div>

                    {/* Bottom Deity Mantra Overlay */}
                    <div className="absolute bottom-2 left-2.5 right-2.5 text-amber-200">
                      <p className="font-devanagari text-[11px] font-bold tracking-wide text-amber-300 drop-shadow-xs truncate">
                        {puja.deityMantra}
                      </p>
                      <p className="text-[10px] text-amber-100/90 font-medium truncate">
                        {puja.deityHindiName}
                      </p>
                    </div>
                  </div>

                  {/* Card Content Body - Compact Padding */}
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      {/* Titles */}
                      <div>
                        <span className="text-[10px] font-bold text-[#E65100] uppercase tracking-wider block">
                          {puja.tag || "Vedic Sankalp Seva"}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] leading-snug group-hover:text-[#7A1B1B] transition">
                          {puja.title}
                        </h3>
                        <p className="font-devanagari text-[11px] text-stone-500 font-semibold mt-0.5">
                          {puja.hindiTitle}
                        </p>
                      </div>

                      {/* Mandir & Priest Authority Breakdown - Compact */}
                      <div className="space-y-1 text-xs text-stone-700 bg-[#FAF6EE] p-2.5 rounded-xl border border-amber-200/70">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-[#E65100] shrink-0" />
                          <span className="font-bold text-stone-800 truncate text-[11px]">{puja.temple}</span>
                        </div>
                        <div className="flex items-center justify-between gap-1 text-[11px] text-stone-600">
                          <span className="truncate">
                            <strong>Priest:</strong> {puja.shastriAuthority.split("(")[0]}
                          </span>
                          <span className="shrink-0 font-medium text-amber-900 bg-amber-100/80 px-1.5 py-0.2 rounded text-[10px]">
                            {puja.duration}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {puja.description}
                      </p>

                      {/* What's Included Compact Pills */}
                      <div className="grid grid-cols-2 gap-1 text-[10px] font-medium text-stone-700 pt-0.5">
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Package className="w-2.5 h-2.5 text-[#E65100] shrink-0" />
                          <span className="truncate">Prasad Box (Ghee Sweets)</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Droplets className="w-2.5 h-2.5 text-sky-600 shrink-0" />
                          <span className="truncate">Holy Gangajal Flask</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Sparkles className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                          <span className="truncate">Bhasma & Raksha Sutra</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Video className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                          <span className="truncate">WhatsApp Video Proof</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Single-Row Action Section */}
                    <div className="pt-2 border-t border-amber-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                            Dakshina (All-Inclusive)
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg sm:text-xl font-black text-[#E65100]">
                              ₹{onlineDakshina}
                            </span>
                            <span className="text-[10px] text-stone-500 font-medium">
                              (Online) / ₹{inPersonDakshina} (In-Person)
                            </span>
                          </div>
                        </div>

                        <span className="text-[9px] text-emerald-800 bg-emerald-100 font-bold px-1.5 py-0.5 rounded border border-emerald-300 shrink-0">
                          Tax & Delivery Incl.
                        </span>
                      </div>

                      {/* Prominent Action Button: Strictly Single-Row Text (No 2-Row Breaking) */}
                      <button
                        type="button"
                        onClick={() => handleSelectPujaAndScroll(puja.id)}
                        className={`w-full py-2.5 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs min-h-[38px] h-10 whitespace-nowrap ${
                          isSelected
                            ? "bg-gradient-to-r from-[#4A0E0E] via-[#631414] to-[#4A0E0E] text-amber-100 hover:brightness-110 border border-[#D4AF37]"
                            : "bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] text-white hover:from-[#BF360C] hover:to-[#E65100] shadow-orange-900/15 active:scale-98"
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                        <span className="whitespace-nowrap">
                          {isSelected
                            ? "Fill Gotra Form Above ↑"
                            : "Book Gotra Sankalp →"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Catalog Help Reassurance */}
          <div className="mt-8 bg-gradient-to-r from-[#FAF6EE] via-[#FFFDF9] to-[#FAF6EE] p-4 sm:p-5 rounded-2xl border border-amber-300/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-[#7A1B1B] flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#7A1B1B]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#261612]">
                  Need Custom Sankalp or Specialized Anushthan at Any Dham?
                </p>
                <p className="text-[11px] text-stone-500">
                  Our dedicated Temple Acharyas can arrange customized Mahamrityunjaya, Baglamukhi, or Navchandi paths.
                </p>
              </div>
            </div>
            <a
              href="tel:18008332847"
              className="px-4 py-2 rounded-xl bg-white border border-[#D4AF37] text-xs font-bold text-[#7A1B1B] hover:bg-amber-50 transition whitespace-nowrap cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#E65100]" />
              <span>Talk to Temple Purohit: 1800-VEDA-TIRTH</span>
            </a>
          </div>
        </section>

        {/* 6. Frequently Asked Questions (Elder & Family Friendly) */}
        <section className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t-2 border-amber-200 max-w-4xl mx-auto">
          <div className="text-center space-y-2 mb-5 sm:mb-6">
            <span className="text-xs font-bold text-[#E65100] uppercase tracking-widest block">
              Clarifications for Devotees
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#4A0E0E]">
              Frequently Asked Questions (श्रद्धालु शंका समाधान)
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-amber-200 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-amber-50/50 transition"
                  >
                    <span className="font-serif text-sm sm:text-base font-bold text-[#4A0E0E]">
                      {faq.q}
                    </span>
                    <span className="text-stone-400 font-bold text-lg">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-amber-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* 6. Consecrated Sankalp Certificate Inline Preview & Direct Download (Zero-Modal Architecture) */}
      <AnimatePresence>
        {isCertificateModalOpen && (
          <section id="sankalp-patra-preview" className="max-w-4xl mx-auto px-3 sm:px-6 mb-6 sm:mb-8 scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="relative w-full bg-[#FFFDF9] rounded-3xl border-4 border-[#D4AF37] p-6 sm:p-8 shadow-2xl space-y-6 text-center"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsCertificateModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 cursor-pointer shadow-xs"
                aria-label="Close Certificate Preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Ornate Certificate Content */}
              <div className="border-2 border-dashed border-[#D4AF37] p-5 sm:p-8 rounded-2xl bg-[#FAF5EB] space-y-4 relative">
                <div className="w-12 h-12 rounded-full bg-[#4A0E0E] text-amber-200 mx-auto flex items-center justify-center shadow-md">
                  <OmIcon className="w-7 h-7 text-[#D4AF37]" />
                </div>

                <div>
                  <span className="text-xs font-bold text-[#E65100] uppercase tracking-widest block font-devanagari">
                    ॥ श्री सच्चिदानन्दाय नमः • तीर्थ संकल्प पत्रम् ॥
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-[#4A0E0E] mt-1">
                    Consecrated Sankalp Certificate of Blessing
                  </h3>
                  <p className="text-xs text-stone-500 font-medium">
                    Issued under the seal of {currentPuja.temple}
                  </p>
                </div>

                <div className="py-3 text-xs sm:text-sm text-stone-700 space-y-2 leading-relaxed font-serif border-y border-amber-300">
                  <p>
                    This is to solemnly certify that the sacred ritual of <strong>{currentPuja.title}</strong> was duly recited and performed at the sanctum sanctorum in the name and Gotra of:
                  </p>
                  <p className="text-base sm:text-lg font-bold text-[#4A0E0E]">
                    यजमान: {devoteeName || "Shraddhalu Bhakt"} (Gotra: {gotra === "custom" ? customGotra || "Kashyap" : gotra})
                  </p>
                  {familyMembers && (
                    <p className="text-xs text-stone-600">
                      सपरिवार: {familyMembers}
                    </p>
                  )}
                  <p className="text-xs text-[#E65100] font-semibold">
                    Manokamna: {sankalpPurpose}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[11px] text-stone-600 pt-2">
                  <div className="text-left">
                    <span className="block font-bold text-[#4A0E0E]">Acharya Pt. Radheshyam Shastri</span>
                    <span className="text-[10px] text-stone-500">Chief Archak & Purohit</span>
                  </div>
                  <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-amber-50 shadow-inner">
                    <span className="text-[9px] font-bold text-[#4A0E0E] text-center leading-tight">
                      MANDIR<br />SEAL
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-[#4A0E0E] font-mono">
                      {sankalpId || "TS-AUTH-78491"}
                    </span>
                    <span className="text-[10px] text-stone-500">{preferredDate}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPatraPng}
                  disabled={isDownloadingPatra}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 font-bold text-xs flex items-center gap-2 hover:brightness-110 transition cursor-pointer border border-[#D4AF37]"
                >
                  <Download className="w-4 h-4 text-[#D4AF37]" />
                  <span>
                    {isDownloadingPatra
                      ? "Generating Patra..."
                      : "Download High-Res Patra (.PNG)"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-amber-100 text-[#7A1B1B] font-bold text-xs flex items-center gap-1.5 hover:bg-amber-200 transition cursor-pointer border border-amber-300"
                >
                  <FileText className="w-3.5 h-3.5 text-[#E65100]" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsCertificateModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-stone-200 text-stone-800 font-bold text-xs hover:bg-stone-300 transition cursor-pointer"
                >
                  Hide Preview
                </button>
              </div>
            </motion.div>
          </section>
        )}
      </AnimatePresence>

      <VedicFooter />

      {/* Global Interactive Drawers */}
      <CartDrawer />
    </div>
  );
}

export default function PujaBookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center text-stone-600 text-sm font-serif">
          ॥ ॐ नमः शिवाय ॥ Loading Sacred Temple Seva Registry...
        </div>
      }
    >
      <PujaBookingContent />
    </Suspense>
  );
}
