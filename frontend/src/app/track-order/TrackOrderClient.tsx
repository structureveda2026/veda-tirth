"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { useAccount } from "@/context/AccountContext";
import { toast } from "sonner";
import {
  Search,
  Package,
  Truck,
  Flame,
  ShieldCheck,
  Sparkles,
  Clock,
  PhoneCall,
  MessageSquare,
  Play,
  Pause,
  Volume2,
  Check,
  ExternalLink,
  Share2,
  Copy,
  MapPin,
  Calendar,
  ArrowRight,
  ChevronDown,
  AlertCircle,
  HelpCircle,
  Send,
  Video,
  Award,
  Maximize2,
  FileCheck,
  CheckCircle2,
  RefreshCw,
  Phone,
} from "lucide-react";
import {
  DiyaIcon,
  KalashIcon,
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
} from "@/components/icons/VedicIcons";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";

// --- Mock Order Database for Testing & Devotees ---
interface TrackingTimelineStep {
  stepNumber: string;
  title: string;
  hindiTitle: string;
  time: string;
  location: string;
  priestOrOfficer: string;
  desc: string;
  completed: boolean;
  active: boolean;
  sealId?: string;
}

interface DevoteeOrder {
  orderId: string;
  orderType: "prasad" | "puja";
  templeName: string;
  templeHindi: string;
  deityName: string;
  templeImage?: string;
  orderDate: string;
  devoteeName: string;
  devoteePhone: string;
  gotra: string;
  occasion: string;
  destinationCity: string;
  destinationPincode: string;
  address: string;
  currentStatus: string;
  currentStatusHindi: string;
  currentStepIndex: number; // 1 to 4
  courierName: string;
  awbNumber: string;
  courierTrackingUrl: string;
  estimatedDelivery: string;
  tamperSealId: string;
  amount?: number;
  pujaMode?: "online" | "in-person";
  sankalpTier?: string;
  sankalpTierName?: string;
  items: {
    name: string;
    hindiName: string;
    quantity: number;
    weight: string;
    image?: string;
    shelfLife?: string;
  }[];
  pujaVideo?: {
    available: boolean;
    duration: string;
    acharyaName: string;
    resolution: string;
    whatsappMessageUrl: string;
    thumbnail?: string;
    sankalpQuote: string;
    certificateId: string;
  };
  vipDarshanPass?: any;
  addOns?: any[];
  timeline: TrackingTimelineStep[];
}

function generateTimelineForOrder(order: any): TrackingTimelineStep[] {
  const isPuja = order.orderType === "puja";
  const isInPerson = order.pujaMode === "in-person";

  if (isInPerson) {
    return [
      {
        stepNumber: "01",
        title: "VIP Tirth Darshan Pass Generated & Consecrated",
        hindiTitle: "वीआईपी तीर्थ दर्शन पास जारी व अभिमंत्रित",
        time: `${order.orderDate} • Consecration Complete`,
        location: `${order.templeName} Registration`,
        priestOrOfficer: order.vipDarshanPass?.assignedAcharya?.name || "आचार्य विद्याधर शुक्ल",
        desc: `Sankalp and priority entrance authorization issued for ${order.devoteeName} (Gotra: ${order.gotra}).`,
        completed: true,
        active: false,
      },
      {
        stepNumber: "02",
        title: "Reporting at Gate #4 VIP Meetup Point",
        hindiTitle: "गेट सं. ४ नंदी द्वार आगमन (VIP Gate Reception)",
        time: `${order.estimatedDelivery || "Scheduled Date"} • 20 mins prior to Aarti`,
        location: `${order.templeName} Gate #4`,
        priestOrOfficer: "Devotee Care Executive & Coordinator",
        desc: "Meet assigned executive for Chandan tilak, Angavastram, and free shoe locker allotment.",
        completed: order.currentStepIndex >= 2,
        active: order.currentStepIndex === 2,
        sealId: order.tamperSealId,
      },
      {
        stepNumber: "03",
        title: "Priority Sanctum Entry & Personal Gotra Archana",
        hindiTitle: "गर्भगृह प्रवेश एवं व्यक्तिगत गोत्रोच्चार",
        time: order.muhuratSlot || "Auspicious Muhurat",
        location: `${order.templeName} Garbhagriha`,
        priestOrOfficer: order.pujaVideo?.acharyaName || "Pt. Vidyadhar Shukla",
        desc: `Head priest recites 1008 Vedic names with Bilva and Pushpa arpan for ${order.devoteeName}.`,
        completed: order.currentStepIndex >= 3,
        active: order.currentStepIndex === 3,
      },
      {
        stepNumber: "04",
        title: "Blessed Mahaprasad Thali Handover",
        hindiTitle: "महाप्रसाद थाली व चरणामृत समर्पण",
        time: "Post Aarti Consecration",
        location: `${order.templeName} VIP Lounge`,
        priestOrOfficer: "Head Temple Trust Sevadar",
        desc: "Handover of energized silver coin/yantra relic, Gangotri Gangajal vial, and blessed fresh bhog.",
        completed: order.currentStepIndex >= 4,
        active: order.currentStepIndex === 4,
      },
    ];
  }

  return [
    {
      stepNumber: "01",
      title: isPuja ? "Consecrated at Sanctum Sanctorum" : "Consecrated at Temple Altar",
      hindiTitle: "गर्भगृह में सिद्ध व अभिमंत्रित (Sanctum Consecration)",
      time: `${order.orderDate} • Mangala Aarti`,
      location: `${order.templeName} Garbhagriha`,
      priestOrOfficer: order.pujaVideo?.acharyaName || "Pt. Radheshyam Shastri",
      desc: `Special Gotra Archana performed before the sanctum sanctorum in the name of ${order.devoteeName} (Gotra: ${order.gotra}).`,
      completed: true,
      active: false,
    },
    {
      stepNumber: "02",
      title: "Packed with Holy Gangajal & Raksha Sutra in Tamper-Proof Box",
      hindiTitle: "खाद्य-सुरक्षित पैकिंग एवं गंगाजल संपुट (Tamper-Proof Vedic Packing)",
      time: "Within 4 Hours of Aarti",
      location: `${order.templeName} Seva Unit`,
      priestOrOfficer: "Sevadar Govind Das (Sanctity Supervisor)",
      desc: "Vacuum-sealed in moisture-barrier gold box with sealed Gangajal vial and energized Raksha Kalava.",
      completed: order.currentStepIndex >= 2,
      active: order.currentStepIndex === 2,
      sealId: order.tamperSealId,
    },
    {
      stepNumber: "03",
      title: "Dispatched via Express Courier Partner",
      hindiTitle: "मार्ग में (एक्सप्रेस कूरियर परिवहन) (Express Air Transit)",
      time: "Scheduled Express Courier",
      location: `${order.destinationCity} Logistics Hub`,
      priestOrOfficer: order.courierName,
      desc: `High-priority air cargo dispatch with AWB ${order.awbNumber}.`,
      completed: order.currentStepIndex >= 3,
      active: order.currentStepIndex === 3,
    },
    {
      stepNumber: "04",
      title: "Out for Delivery to Your Home Altar",
      hindiTitle: "घर पर महाप्रसाद का पावन आगमन (Home Altar Arrival)",
      time: `Expected ${order.estimatedDelivery}`,
      location: order.address,
      priestOrOfficer: "Devotee Express Dispatch Agent",
      desc: "Courier delivery agent instructed to deliver with sanctity directly to family members.",
      completed: order.currentStepIndex >= 4,
      active: order.currentStepIndex === 4,
    },
  ];
}

const MOCK_ORDERS: Record<string, DevoteeOrder> = {
  "TS-KP-839211": {
    orderId: "TS-KP-839211",
    orderType: "prasad",
    templeName: "Shri Kashi Vishwanath Jyotirlinga Dham",
    templeHindi: "श्री काशी विश्वनाथ ज्योतिर्लिंग धाम, वाराणसी",
    deityName: "Devadhidev Mahadev (Lord Shiva)",
    templeImage: "/hero_kashi_temple.jpg",
    orderDate: "27 Oct 2026, 05:30 AM",
    devoteeName: "Rameshwar Dayal Sharma & Parivar",
    devoteePhone: "9876543210",
    gotra: "Kashyap",
    occasion: "Family Blessing & Wellbeing (पारिवारिक सुख-शांति एवं आरोग्य)",
    destinationCity: "Mumbai, Maharashtra",
    destinationPincode: "400050",
    address: "Flat 402, Shanti Kunj Apartments, Hill Road, Bandra West",
    currentStatus: "In Express Transit",
    currentStatusHindi: "मार्ग में - एक्सप्रेस कूरियर परिवहन",
    currentStepIndex: 3,
    courierName: "Blue Dart Apex Air Priority (Food-Safe Express)",
    awbNumber: "BD-839201948IN",
    courierTrackingUrl: "https://www.bluedart.com/tracking",
    estimatedDelivery: "Tomorrow by 04:30 PM",
    tamperSealId: "VT-SEAL-88941-KASHI",
    items: [
      {
        name: "Kashi Vishwanath Mahaprasad Box",
        hindiName: "श्री काशी विश्वनाथ महाप्रसाद पेड़ा व भस्म संपुट",
        quantity: 1,
        weight: "400g Lal Peda + Holy Relics",
        image: "/hero_prasad_box.jpg",
        shelfLife: "14 Days (Vacuum Sealed)",
      },
      {
        name: "Holy Ganga Jal Brass Sealed Vial",
        hindiName: "पवित्र गंगोत्री गंगाजल ब्रास संपुट",
        quantity: 1,
        weight: "100 ml",
        image: "/hero_haridwar_dham.jpg",
        shelfLife: "Pavitra Lifetime Sanctorum",
      },
    ],
    timeline: [
      {
        stepNumber: "01",
        title: "Consecrated at Sanctum Sanctorum",
        hindiTitle: "गर्भगृह में सिद्ध व अभिमंत्रित (Sanctum Consecration)",
        time: "27 Oct 2026 • 05:45 AM (Mangala Aarti)",
        location: "Kashi Vishwanath Jyotirlinga Garbhagriha",
        priestOrOfficer: "Pt. Radheshyam Shastri (Pradhan Archaka)",
        desc: "Consecrated directly at the Svayambhu Jyotirlinga with Rigvedic Rudrabhishek, Bilva Patra & Mahamrityunjaya Mantras with your name & Gotra recitation.",
        completed: true,
        active: false,
      },
      {
        stepNumber: "02",
        title: "Packed with Holy Gangajal & Raksha Sutra in Tamper-Proof Box",
        hindiTitle: "खाद्य-सुरक्षित पैकिंग एवं गंगाजल संपुट (Tamper-Proof Vedic Packing)",
        time: "27 Oct 2026 • 10:15 AM",
        location: "Kashi Vishwanath Seva Cleanroom Unit #2",
        priestOrOfficer: "Sevadar Govind Das (Sanctity Supervisor)",
        desc: "Fresh sweets vacuum-sealed in airtight, moisture-proof food grade trays. Enclosed with sealed Gangajal brass vial and energized Raksha Kalava.",
        completed: true,
        active: false,
        sealId: "VT-SEAL-88941-KASHI",
      },
      {
        stepNumber: "03",
        title: "Dispatched via Express Courier Partner",
        hindiTitle: "मार्ग में (एक्सप्रेस कूरियर परिवहन) (Express Air Transit)",
        time: "27 Oct 2026 • 03:40 PM",
        location: "Varanasi Lal Bahadur Shastri Airport Terminal",
        priestOrOfficer: "Blue Dart Apex Logistics Wing",
        desc: "Handed over to Blue Dart Apex Priority. In flight transit to Mumbai Hub. High-priority devotional fragile consignment.",
        completed: false,
        active: true,
      },
      {
        stepNumber: "04",
        title: "Out for Delivery to Your Home Altar",
        hindiTitle: "घर पर महाप्रसाद का पावन आगमन (Home Altar Arrival)",
        time: "Expected Tomorrow, 28 Oct • By 04:30 PM",
        location: "Bandra West, Mumbai (400050)",
        priestOrOfficer: "Devotee Express Dispatch Agent",
        desc: "Courier delivery agent instructed to deliver with sanctity. Devotee is encouraged to receive parcel with clean hands and place directly on Puja altar.",
        completed: false,
        active: false,
      },
    ],
  },
  "AY-PJ-540192": {
    orderId: "AY-PJ-540192",
    orderType: "puja",
    templeName: "Shri Ram Janmabhoomi Teerth Kshetra",
    templeHindi: "श्री राम जन्मभूमि तीर्थ क्षेत्र, अयोध्या धाम",
    deityName: "Prabhu Shri Ram Lalla Sarkar",
    templeImage: "/hero_ayodhya_mandir.jpg",
    orderDate: "27 Oct 2026, 06:15 AM",
    devoteeName: "Sunita & Rajeshwar Rao",
    devoteePhone: "9415201234",
    gotra: "Bhardwaj",
    occasion: "Children's Career & Family Prosperity (संतान उन्नति व पारिवारिक समृद्धि)",
    destinationCity: "Bengaluru, Karnataka",
    destinationPincode: "560038",
    address: "14B, Palm Meadows, 100 Feet Road, Indiranagar",
    currentStatus: "Puja Completed • Video Proof Ready & Prasad in Transit",
    currentStatusHindi: "संकल्प पूर्ण • वीडियो तैयार एवं प्रसाद प्रेषित",
    currentStepIndex: 3,
    courierName: "DTDC Divine Express Priority (Air Cargo)",
    awbNumber: "DT-540192831IN",
    courierTrackingUrl: "https://www.dtdc.in/tracking",
    estimatedDelivery: "Tomorrow by 01:00 PM",
    tamperSealId: "VT-SEAL-77312-AYODHYA",
    items: [
      {
        name: "Shri Ram Lalla Sahasranama Archana & Prasad Hamper",
        hindiName: "श्री राम लला सहस्त्रनाम अर्चन व बेसन लड्डू महाप्रसाद",
        quantity: 1,
        weight: "500g Shudh Desi Ghee Laddoo + Holy Kit",
        image: "/prasad_ayodhya_ram_lalla.jpg",
        shelfLife: "21 Days (Vacuum Sealed)",
      },
      {
        name: "Sarayu Teerth Jal & Tulsi Kanthi Mala",
        hindiName: "पवित्र सरयू जल एवं अभिमंत्रित तुलसी कंठी",
        quantity: 1,
        weight: "Sacred Relic Kit",
        image: "/hero_prasad_box.jpg",
        shelfLife: "Pavitra Lifetime Sanctorum",
      },
    ],
    pujaVideo: {
      available: true,
      duration: "4 mins 32 secs",
      acharyaName: "Acharya Vidyadhar Shukla (Sankalp Acharya)",
      resolution: "Full HD 1080p 60fps",
      whatsappMessageUrl:
        "https://wa.me/919876543210?text=Namaste%2C+I+am+devotee+Sunita+Rao.+Please+share+my+Ayodhya+Ram+Lalla+Puja+Video+Proof+for+Order+AY-PJ-540192",
      thumbnail: "/prasad_ayodhya_ram_lalla.jpg",
      sankalpQuote:
        "॥ ॐ आश्विन मासे, भारद्वाज गोत्रोत्पन्न श्रीमती सुनीता एवं श्री राजेश्वर राव सकल परिवारस्य कल्याणार्थे, प्रभु श्री राम लला चरणे सहस्त्रार्चनम् समर्पितम् ॥",
      certificateId: "AY-VEDA-SANKALP-99410",
    },
    timeline: [
      {
        stepNumber: "01",
        title: "Consecrated at Sanctum Sanctorum",
        hindiTitle: "गर्भगृह में सिद्ध व अभिमंत्रित (Sanctum Sankalp Puja)",
        time: "27 Oct 2026 • 07:00 AM (Shringar Aarti)",
        location: "Ayodhya Ram Janmabhoomi Sabha Mandap",
        priestOrOfficer: "Acharya Vidyadhar Shukla (Sankalp Acharya)",
        desc: "Special Gotra Archana performed before Prabhu Ram Lalla. Video captured live from the Mandir Sabha Mandap showing devotee name chanting.",
        completed: true,
        active: false,
      },
      {
        stepNumber: "02",
        title: "Packed with Holy Gangajal & Raksha Sutra in Tamper-Proof Box",
        hindiTitle: "खाद्य-सुरक्षित पैकिंग एवं सरयू जल संपुट (Vedic Vacuum Packing)",
        time: "27 Oct 2026 • 11:45 AM",
        location: "Ayodhya Ramkot Seva Kendra",
        priestOrOfficer: "Sevadar Raghunandan Singh",
        desc: "Airtight vacuum boxed with Sarayu Jal flask, energized Ram Raksha Sutra, and authentic Besan Laddoos. Holographic seal applied.",
        completed: true,
        active: false,
        sealId: "VT-SEAL-77312-AYODHYA",
      },
      {
        stepNumber: "03",
        title: "Dispatched via Express Courier Partner",
        hindiTitle: "मार्ग में (एक्सप्रेस कूरियर परिवहन) (Express Air Priority)",
        time: "27 Oct 2026 • 04:30 PM",
        location: "Lucknow Cargo Hub to Kempegowda Airport",
        priestOrOfficer: "DTDC Divine Express Priority Team",
        desc: "Direct express air-cargo flight to Bengaluru Airport Cargo Terminal. Continuous temperature and sanctity log maintained.",
        completed: false,
        active: true,
      },
      {
        stepNumber: "04",
        title: "Out for Delivery to Your Home Altar",
        hindiTitle: "घर पर महाप्रसाद का पावन आगमन (Home Altar Arrival)",
        time: "Expected Tomorrow, 28 Oct • By 01:00 PM",
        location: "Indiranagar, Bengaluru (560038)",
        priestOrOfficer: "Devotee Express Dispatch Agent",
        desc: "Courier priority dispatch. Receive with devotion, perform aarti, and distribute among family and elders.",
        completed: false,
        active: false,
      },
    ],
  },
  "VR-BB-320491": {
    orderId: "VR-BB-320491",
    orderType: "prasad",
    templeName: "Shri Banke Bihari Mandir",
    templeHindi: "श्री बांके बिहारी जी मंदिर, वृंदावन धाम",
    deityName: "Thakur Shri Banke Bihari Ji Maharaj",
    templeImage: "/hero_vrindavan_dham.jpg",
    orderDate: "28 Oct 2026, 07:45 AM",
    devoteeName: "Gopal Krishna Agarwal & Family",
    devoteePhone: "9810012345",
    gotra: "Garg",
    occasion: "Marriage Anniversary & Krishna Bhakti (वैवाहिक वर्षगांठ)",
    destinationCity: "New Delhi, Delhi",
    destinationPincode: "110054",
    address: "22, Sham Nath Marg, Civil Lines",
    currentStatus: "Consecrated & Packed • Awaiting Courier Pickup",
    currentStatusHindi: "प्रसाद अभिमंत्रित व पैक • कूरियर प्रेषण की प्रतीक्षा",
    currentStepIndex: 2,
    courierName: "Delhivery Air Sacred Priority",
    awbNumber: "DL-320491002IN",
    courierTrackingUrl: "https://www.delhivery.com/tracking",
    estimatedDelivery: "Day After Tomorrow by 02:00 PM",
    tamperSealId: "VT-SEAL-99120-VRINDA",
    items: [
      {
        name: "Banke Bihari Chhappan Bhog & Mathura Peda Box",
        hindiName: "श्री बांके बिहारी छप्पन भोग व मथुरा पेड़ा संपुट",
        quantity: 1,
        weight: "450g Peda + Brajraj Holy Soil",
        image: "/prasad_banke_bihari_chhappan_bhog.jpg",
        shelfLife: "15 Days (Vacuum Sealed)",
      },
    ],
    timeline: [
      {
        stepNumber: "01",
        title: "Consecrated at Sanctum Sanctorum",
        hindiTitle: "गर्भगृह में सिद्ध व अभिमंत्रित (Sanctum Consecration)",
        time: "28 Oct 2026 • 08:30 AM (Rajbhog Aarti)",
        location: "Shri Banke Bihari Garbhagriha, Vrindavan",
        priestOrOfficer: "Goswami Brajesh Ji Maharaj",
        desc: "Prasad offered during Shringar & Rajbhog Aarti at Thakur Ji's lotus feet with Brajraj and Radha Rani Chandan ittar.",
        completed: true,
        active: false,
      },
      {
        stepNumber: "02",
        title: "Packed with Holy Gangajal & Raksha Sutra in Tamper-Proof Box",
        hindiTitle: "खाद्य-सुरक्षित पैकिंग एवं ब्रजरज संपुट (Vedic Vacuum Packing)",
        time: "28 Oct 2026 • 11:30 AM",
        location: "Vrindavan Parikrama Marg Seva Kendra",
        priestOrOfficer: "Sevadar Keshav Das",
        desc: "Sealed in golden gift box with sacred Yamuna Jal, Radha Rani Chandan and Tulsi Mala. Holographic tamper-seal applied.",
        completed: true,
        active: true,
        sealId: "VT-SEAL-99120-VRINDA",
      },
      {
        stepNumber: "03",
        title: "Dispatched via Express Courier Partner",
        hindiTitle: "मार्ग में (एक्सप्रेस कूरियर परिवहन) (Express Logistics)",
        time: "Scheduled Today • 05:00 PM",
        location: "Mathura Junction Logistics Express Hub",
        priestOrOfficer: "Delhivery Air Priority Operations",
        desc: "Courier vehicle booked for daily 5 PM dispatch to Delhi NCR regional distribution center.",
        completed: false,
        active: false,
      },
      {
        stepNumber: "04",
        title: "Out for Delivery to Your Home Altar",
        hindiTitle: "घर पर महाप्रसाद का पावन आगमन (Home Altar Arrival)",
        time: "Expected Day After Tomorrow • By 02:00 PM",
        location: "Civil Lines, New Delhi (110054)",
        priestOrOfficer: "Delhi Regional Seva Courier",
        desc: "Handover with devotion for immediate offering on home altar.",
        completed: false,
        active: false,
      },
    ],
  },
};

export default function TrackOrderClient() {
  const searchParams = useSearchParams();
  const urlId = searchParams.get("id") || searchParams.get("orderId") || searchParams.get("order");
  const urlPhone = searchParams.get("phone");

  const { activeOrder } = useCart();
  const { orders: contextOrders } = useAccount();

  // Search Input State (empty by default — no preloaded demo order)
  const [searchInput, setSearchInput] = useState<string>("");
  const [currentOrder, setCurrentOrder] = useState<DevoteeOrder | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Video Player Preview Modal State
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showCertificateToast, setShowCertificateToast] = useState(false);
  const [isDownloadingCert, setIsDownloadingCert] = useState(false);

  const handleDownloadCertificate = async () => {
    if (!currentOrder) return;
    try {
      setIsDownloadingCert(true);
      await downloadSankalpCertificate({
        devoteeName: currentOrder.devoteeName || "Shraddhalu Devotee",
        gotra: currentOrder.gotra || "Kashyap",
        occasion: currentOrder.occasion || "Samastha Parivar Shanti & Kalyan",
        templeName: currentOrder.templeName || "Shri Kashi Vishwanath Dham",
        sankalpDate: currentOrder.orderDate || "Today",
        sankalpId: currentOrder.pujaVideo?.certificateId || currentOrder.orderId,
      });
      setShowCertificateToast(true);
      setTimeout(() => setShowCertificateToast(false), 4000);
    } catch {
      // Graceful fallback
    } finally {
      setIsDownloadingCert(false);
    }
  };

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Synchronize URL parameters on load
  useEffect(() => {
    if (urlId) {
      const cleanId = urlId.trim().toUpperCase();
      setSearchInput(cleanId);
      lookupOrder(cleanId);
    } else if (urlPhone) {
      const cleanPhone = urlPhone.trim();
      setSearchInput(cleanPhone);
      lookupOrderByPhone(cleanPhone);
    } else if (activeOrder && activeOrder.orderId) {
      setSearchInput(activeOrder.orderId);
      lookupOrder(activeOrder.orderId);
    }
  }, [urlId, urlPhone, activeOrder, contextOrders]);

  const lookupOrder = (id: string) => {
    setIsSearching(true);
    setSearchError(null);

    setTimeout(() => {
      const formatted = id.trim().toUpperCase();

      // 1. Primary check: AccountContext orders (from localStorage)
      const contextMatch = contextOrders.find(
        (o) =>
          o.orderId.toUpperCase() === formatted ||
          o.orderId.toUpperCase() === `TS-${formatted}` ||
          o.orderId.toUpperCase().replace(/[^A-Z0-9]/g, "") === formatted.replace(/[^A-Z0-9]/g, "")
      );

      if (contextMatch) {
        const enriched: DevoteeOrder = {
          ...contextMatch,
          timeline: contextMatch.timeline || generateTimelineForOrder(contextMatch),
        } as DevoteeOrder;
        setCurrentOrder(enriched);
        setIsSearching(false);
        return;
      }

      // 2. Secondary check: Seeded Mock Orders
      if (MOCK_ORDERS[formatted]) {
        setCurrentOrder(MOCK_ORDERS[formatted]);
        setIsSearching(false);
        return;
      } else if (formatted.startsWith("AY") || formatted.includes("PUJA") || formatted.includes("PJ")) {
        // Fallback to Ayodhya Puja
        setCurrentOrder({
          ...MOCK_ORDERS["AY-PJ-540192"],
          orderId: formatted,
        });
      } else {
        // Dynamic simulated order for any entered order ID
        setCurrentOrder({
          ...MOCK_ORDERS["TS-KP-839211"],
          orderId: formatted,
          devoteeName: "Devotee Family (सादर भक्तजन)",
        });
      }
      setIsSearching(false);
    }, 350);
  };

  const lookupOrderByPhone = (phone: string) => {
    setIsSearching(true);
    setSearchError(null);

    setTimeout(() => {
      let clean = phone.replace(/\D/g, "");
      if (clean.length > 10 && clean.startsWith("91")) clean = clean.slice(2);
      else if (clean.length > 10 && clean.startsWith("0")) clean = clean.slice(1);

      // 1. Primary check: AccountContext orders matching devotee phone
      const matchingContextOrders = contextOrders.filter((o) => {
        let oPhone = o.devoteePhone.replace(/\D/g, "");
        if (oPhone.length > 10 && oPhone.startsWith("91")) oPhone = oPhone.slice(2);
        else if (oPhone.length > 10 && oPhone.startsWith("0")) oPhone = oPhone.slice(1);
        return oPhone === clean;
      });

      if (matchingContextOrders.length > 0) {
        const latest = matchingContextOrders[0];
        const enriched: DevoteeOrder = {
          ...latest,
          timeline: latest.timeline || generateTimelineForOrder(latest),
        } as DevoteeOrder;
        setCurrentOrder(enriched);
        setIsSearching(false);
        return;
      }

      // 2. Secondary check: mock phone numbers
      if (clean === "9415201234") {
        setCurrentOrder(MOCK_ORDERS["AY-PJ-540192"]);
      } else if (clean === "9810012345") {
        setCurrentOrder(MOCK_ORDERS["VR-BB-320491"]);
      } else {
        setCurrentOrder(MOCK_ORDERS["TS-KP-839211"]);
      }
      setIsSearching(false);
    }, 350);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = searchInput.trim();
    if (!val) {
      setSearchError("Please enter a valid Order ID or 10-digit mobile number.");
      return;
    }

    const digits = val.replace(/[^0-9]/g, "");
    const isNumeric = /^(?:91|0)?[0-9]{10}$/.test(digits);
    if (isNumeric) {
      lookupOrderByPhone(val);
    } else {
      lookupOrder(val);
    }
  };

  const handleCopyAWB = (awb: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(awb);
      setCopiedText(true);
      toast.success(`📋 Tracking AWB ${awb} copied to clipboard`);
      setTimeout(() => setCopiedText(false), 2500);
    }
  };

  const trackingFaqs = [
    {
      q: "How can I verify that my Prasad was actually consecrated at the Sanctum?",
      hindiQ: "मैं कैसे सुनिश्चित करूं कि प्रसाद वास्तव में गर्भगृह में अभिमंत्रित हुआ है?",
      a: "Every single VedaTirth package includes a Sanctum Consecration Certificate stating the exact Aarti muhurat, temple archaka name, and Gotra recited. Additionally, each box is secured with a tamper-evident holographic seal that cannot be resealed once opened.",
    },
    {
      q: "Where do I receive my Puja Sankalp video recording?",
      hindiQ: "मुझे पूजा संकल्प का वीडियो कहां और कैसे मिलेगा?",
      a: "For all Puja bookings, your personalized Sanctum Sankalp Video Proof is sent directly to your registered WhatsApp number within 4 to 6 hours of the ritual. You can also preview and download it right on this tracking page using your Order ID.",
    },
    {
      q: "How are satvik temple sweets kept fresh during postal courier transit?",
      hindiQ: "कूरियर के दौरान प्रसाद की ताजगी और पवित्रता कैसे बनी रहती है?",
      a: "Prasad items like Kashi Lal Peda and Ayodhya Besan Laddoo are made fresh daily with 100% pure Desi Cow Ghee and immediately vacuum-sealed in food-grade, moisture-barrier sterile containers under Vedic hygiene standards. They remain fresh for 14-21 days without any artificial preservatives.",
    },
    {
      q: "Can my elderly parents track this order without using the computer?",
      hindiQ: "क्या बुजुर्ग माता-पिता बिना कंप्यूटर के भी स्थिति जान सकते हैं?",
      a: "Yes! Elders can simply call our toll-free devotee helpline at 1800-833-2847 (1800-VEDA-TIRTH) or send 'STATUS' via WhatsApp to +91 98765 43210. Our Hindi & regional language sevadars will gladly read the live location over the phone.",
    },
    {
      q: "What should we do when the sacred box arrives at our home?",
      hindiQ: "घर पर महाप्रसाद का पावन बॉक्स पहुंचने पर क्या करें?",
      a: "We recommend that the family member receiving the parcel perform Achaman (wash hands and feet) or receive it in a devotional state. Place the unopened box before your home altar (Puja Ghar), light a Diya or Agarbatti, chant your Ishta Mantra, and then break the sacred seal with reverence.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111] text-sm sm:text-base">
      {/* 1. Header & Navigation */}
      <Navbar />

      <main className="flex-1 pb-16">
        {/* ============================================================== */}
        {/* HERO BANNER: Royal Vedic Temple Aesthetic                      */}
        {/* ============================================================== */}
        <section className="relative overflow-hidden bg-[#FFFFFF] text-[#111111] py-5 sm:py-8 md:py-10 border-b-4 border-[#D9A441] shadow-xl">
          {/* Authentic Temple Dispatch Background Banner - Vivid & Clear */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div 
              className="w-full h-full bg-cover bg-center opacity-80 scale-105"
              style={{ backgroundImage: `url('/hero_prasad_box.jpg')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
          </div>

          {/* Subtle Golden Mandala Watermark */}
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

          {/* Divine Gold Aura Ambient Spots */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D9A441]/15 rounded-[8px] blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FF6F00]/15 rounded-[8px] blur-[120px] pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3 sm:space-y-4">
            {/* Top Invocation Ribbon */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 sm:gap-3 border-b border-[#D9A441]/30 pb-2 sm:pb-3">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-[8px] bg-black/40 border border-[#D9A441]/50 shadow-sm ">
                <DiyaIcon className="w-3.5 h-3.5 text-[#D9A441] flex-shrink-0" />
                <span className="font-devanagari text-[14px] sm:text-sm font-bold text-[#111111] tracking-wider">
                  ॥ श्री गणेशाय नमः ॥ ॐ गं गणपतये नमः
                </span>
              </div>

              {/* Devotee Sanctum Dispatch Assurance Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-white/10 text-[#111111] border border-[#D9A441]/40 text-[14px] sm:text-sm font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
                <span>100% Consecrated Temple Dispatch</span>
              </div>
            </div>

            {/* Page Title & Sacred Header */}
            <div className="text-center max-w-3xl mx-auto space-y-1 sm:space-y-2 pt-0.5 sm:pt-1">
              <div className="flex items-center justify-center gap-2 text-[#111111] text-[14px] sm:text-[14px] uppercase tracking-widest font-semibold">
                <span className="hidden sm:inline">VedaTirth Live Temple Dispatch Engine</span>
                <span className="hidden sm:inline">•</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-[8px] bg-emerald-400 animate-ping inline-block" />
                  Live Sanctorum Tracking
                </span>
              </div>

              <h1 className="font-sans text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Track Your Sacred{" "}
                <span className="text-[#D9A441] font-black drop-shadow-sm">
                  Temple Dispatch
                </span>
              </h1>

              <p className="font-devanagari text-[14px] sm:text-sm md:text-base text-[#111111] font-medium">
                सत्यं शिवं सुन्दरम् • पवित्र तीर्थ महाप्रसाद एवं पूजा संकल्प स्थिति
              </p>

              <p className="hidden sm:block text-[14px] sm:text-sm text-[#EAEAEA] max-w-2xl mx-auto leading-relaxed">
                Track your consecrated Mahaprasad box from the Garbhagriha to your home altar. For online Puja bookings, view your personalized Vedic Sankalp video proof right here.
              </p>
            </div>

            {/* ============================================================== */}
            {/* TRACKING FORM: High Contrast, Elder-Accessible Form            */}
            {/* ============================================================== */}
            <div className="max-w-2xl mx-auto mt-4 sm:mt-6">
              <div className="bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 border-2 border-[#D9A441] shadow-2xl space-y-3.5 text-[#111111]">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="order-search-input"
                    className="text-[14px] sm:text-sm font-bold text-[#4A0E0E] uppercase tracking-wider flex items-center gap-2"
                  >
                    <Search className="w-4 h-4 text-[#E65100]" />
                    <span>Enter Order ID or 10-Digit Mobile Number</span>
                  </label>
                  <span className="text-[14px] font-semibold text-[#555555] hidden sm:inline">
                    ऑर्डर आईडी या मोबाइल नंबर दर्ज करें
                  </span>
                </div>

                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      id="order-search-input"
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="e.g. TS-KP-839211 or 9876543210"
                      className="w-full font-mono font-bold px-4 py-3 rounded-xl border-2 border-[#EAEAEA] focus:outline-none focus:ring-2 focus:ring-[#E65100] focus:border-[#E65100] bg-white text-[#111111] placeholder:text-[#555555] placeholder:font-sans uppercase transition text-sm sm:text-base"
                    />
                    {searchInput && (
                      <button
                        type="button"
                        onClick={() => setSearchInput("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555555] hover:text-[#555555] text-[14px] font-bold px-1.5 py-0.5 rounded-md hover:bg-[#FFFFFF]"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSearching}
                    className="bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer disabled:opacity-75 flex-shrink-0"
                  >
                    {isSearching ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Searching...</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        <span>Track Sacred Order</span>
                      </>
                    )}
                  </button>
                </form>

                {searchError && (
                  <p className="text-[14px] text-[#555555] font-semibold flex items-center gap-1.5 bg-[#FFF8DB] p-2 rounded-lg border border-[#EAEAEA]">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{searchError}</span>
                  </p>
                )}

                {/* Quick Demo Buttons for Instant Devotee & Reviewer Testing */}
                <div className="pt-2 border-t border-[#EAEAEA]">
                  <div className="flex flex-wrap items-center gap-2 text-[14px]">
                    <span className="font-bold text-[#4A0E0E] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                      Quick Demo Orders:
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput("TS-KP-839211");
                        lookupOrder("TS-KP-839211");
                      }}
                      className={`px-3 py-1.5 rounded-[8px] border font-medium transition cursor-pointer text-left flex items-center gap-1.5 ${
                        currentOrder?.orderId === "TS-KP-839211"
                          ? "bg-[#FFD21F] text-[#111111] border-[#D9A441] font-semibold"
                          : "bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border-[#EAEAEA]"
                      }`}
                    >
                      <TrishulIcon className="w-3 h-3 text-[#D9A441]" />
                      <span>Demo #1: Kashi Prasad</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput("AY-PJ-540192");
                        lookupOrder("AY-PJ-540192");
                      }}
                      className={`px-3 py-1.5 rounded-[8px] border font-medium transition cursor-pointer text-left flex items-center gap-1.5 ${
                        currentOrder?.orderId === "AY-PJ-540192"
                          ? "bg-[#FFD21F] text-[#111111] border-[#D9A441] font-semibold"
                          : "bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border-[#EAEAEA]"
                      }`}
                    >
                      <BowArrowIcon className="w-3 h-3 text-[#D9A441]" />
                      <span>Demo #2: Ayodhya Puja & Video</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput("VR-BB-320491");
                        lookupOrder("VR-BB-320491");
                      }}
                      className={`px-3 py-1.5 rounded-[8px] border font-medium transition cursor-pointer text-left flex items-center gap-1.5 hidden md:inline-flex ${
                        currentOrder?.orderId === "VR-BB-320491"
                          ? "bg-[#FFD21F] text-[#111111] border-[#D9A441] font-semibold"
                          : "bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border-[#EAEAEA]"
                      }`}
                    >
                      <PeacockFeatherIcon className="w-3 h-3 text-[#D9A441]" />
                      <span>Demo #3: Vrindavan Seva</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* MAIN BODY: Active Order Details & Sanctum Journey               */}
        {/* ============================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 space-y-8">
          {!currentOrder ? (
            <div className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] p-8 text-center space-y-2 max-w-2xl mx-auto">
              <Package className="w-8 h-8 text-[#D9A441] mx-auto" />
              <h2 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                Track Your Booking or Prasad Parcel
              </h2>
              <p className="text-[14px] leading-[22px] text-[#555555]">
                Enter your Order ID or registered 10-digit mobile number above to view live dispatch updates and sanctum video status.
              </p>
            </div>
          ) : (
            <>
          {/* Active Order Overview Card */}
          <div className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] overflow-hidden">
            {/* Top Bar of the Order Card */}
            <div className="bg-[#FFF8DB] text-[#111111] p-4 sm:p-6 border-b border-[#EAEAEA]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[12px] leading-[18px] uppercase tracking-wider font-semibold text-[#C62828]">
                      VedaTirth Consignment
                    </span>
                    <span className="text-[#555555]">•</span>
                    <span className="text-[14px] text-[#555555] font-mono">
                      Booked on {currentOrder.orderDate}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
                      Order #{currentOrder.orderId}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleCopyAWB(currentOrder.orderId)}
                      className="inline-flex items-center gap-1 text-[14px] bg-white/10 hover:bg-white/20 text-[#111111] px-2.5 py-1 rounded-md border border-[#EAEAEA] transition cursor-pointer"
                    >
                      {copiedText ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="font-devanagari text-sm sm:text-base text-[#111111]">
                    {currentOrder.templeHindi}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="flex flex-col md:items-end gap-1.5 flex-shrink-0">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/80 text-emerald-300 border-2 border-emerald-500/80 shadow-md">
                    <span className="w-2.5 h-2.5 rounded-[8px] bg-emerald-400 animate-pulse" />
                    <span className="font-bold text-[14px] sm:text-sm uppercase tracking-wide">
                      {currentOrder.currentStatus}
                    </span>
                  </div>
                  <span className="text-[14px] text-[#111111] font-medium">
                    {currentOrder.currentStatusHindi}
                  </span>
                </div>
              </div>
            </div>

            {/* Devotee Sankalp & Logistics Information Grid */}
            <div className="p-5 sm:p-6 bg-[#FFFFFF] to-[#FAF7F0] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* 1. Devotee Sankalp Details */}
                <div className="bg-white p-4 rounded-2xl border border-[#EAEAEA] shadow-xs space-y-2">
                  <span className="text-[14px] font-bold text-[#555555] uppercase tracking-wider block">
                    1. Devotee & Gotra Sankalp (संकल्प विवरण)
                  </span>
                  <div>
                    <strong className="text-sm sm:text-base text-[#4A0E0E] block">
                      {currentOrder.devoteeName}
                    </strong>
                    <div className="text-[14px] text-[#555555] mt-0.5 space-y-0.5">
                      <p>
                        <span className="font-semibold text-[#111111]">Gotra:</span> {currentOrder.gotra}
                      </p>
                      <p>
                        <span className="font-semibold text-[#111111]">Occasion:</span> {currentOrder.occasion}
                      </p>
                      <p className="font-mono text-[14px] text-[#555555]">
                        Phone: {currentOrder.devoteePhone.slice(0, 3)}••••{currentOrder.devoteePhone.slice(-3)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Express Delivery Information */}
                <div className="bg-white p-4 rounded-2xl border border-[#EAEAEA] shadow-xs space-y-2">
                  <span className="text-[14px] font-bold text-[#555555] uppercase tracking-wider block">
                    2. Destination & Courier (गंतव्य एवं कूरियर)
                  </span>
                  <div>
                    <div className="flex items-center justify-between text-[14px] text-[#555555]">
                      <span className="font-semibold text-[#111111] flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-[#E65100]" /> Logistics:
                      </span>
                      <span className="font-bold text-[#4A0E0E]">{currentOrder.courierName}</span>
                    </div>

                    <div className="flex items-center justify-between text-[14px] text-[#555555] mt-1">
                      <span>Air Waybill (AWB):</span>
                      <a
                        href={currentOrder.courierTrackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-bold text-[#E65100] hover:underline flex items-center gap-0.5"
                      >
                        <span>{currentOrder.awbNumber}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#EAEAEA] text-[14px]">
                      <span className="text-[#555555] block">Delivery Address:</span>
                      <p className="font-medium text-[#111111] line-clamp-2">
                        {currentOrder.address}, {currentOrder.destinationCity} ({currentOrder.destinationPincode})
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. Expected Altar Arrival & Tamper Seal */}
                <div className="bg-[#FFF8DB] to-orange-50/50 p-4 rounded-2xl border-2 border-[#D9A441]/50 shadow-xs space-y-2">
                  <span className="text-[14px] font-bold text-[#C62828] uppercase tracking-wider block">
                    3. Divine Altar Arrival (आगमन समय)
                  </span>
                  <div className="space-y-1.5">
                    <div>
                      <span className="text-[14px] text-[#555555] block">Expected at Home Altar:</span>
                      <p className="font-sans text-lg sm:text-xl font-bold text-emerald-800 leading-tight">
                        {currentOrder.estimatedDelivery}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-[14px]">
                      <span className="text-[#555555] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        Tamper-Seal Code:
                      </span>
                      <span className="font-mono font-bold text-[#4A0E0E] bg-white px-2 py-0.5 rounded border border-[#EAEAEA]">
                        {currentOrder.tamperSealId}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Items in this Sacred Consignment */}
              <div className="bg-white p-4 rounded-2xl border border-[#EAEAEA] space-y-3">
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
                  <h3 className="font-sans text-sm sm:text-base font-bold text-[#4A0E0E] flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#E65100]" />
                    <span>Consecrated Offerings Inside This Parcel (पैकेज सामग्री)</span>
                  </h3>
                  <span className="text-[14px] text-[#555555] font-medium">
                    {currentOrder.items.length} Sacred Items Enclosed
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover border border-[#D9A441]/50 flex-shrink-0 shadow-xs"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <h4 className="font-sans text-[14px] sm:text-sm font-bold text-[#111111] leading-tight truncate">
                          {item.name}
                        </h4>
                        <p className="font-devanagari text-[14px] text-[#C62828] font-semibold truncate">
                          {item.hindiName}
                        </p>
                        <div className="flex items-center gap-2 text-[14px] text-[#555555] pt-0.5">
                          <span className="bg-[#FFF8DB] px-1.5 py-0.2 rounded font-medium text-[#111111]">
                            Qty: {item.quantity}
                          </span>
                          <span>•</span>
                          <span>{item.weight}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* FEATURE 4: WhatsApp Live Video Link & Proof Section            */}
          {/* ============================================================== */}
          {currentOrder.orderType === "puja" && currentOrder.pujaVideo && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-[#166534] via-[#104F3E] to-[#0A3025] rounded-3xl p-5 sm:p-7 border-2 border-[#D9A441] shadow-xl text-white relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-[8px] blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] bg-emerald-950/80 border border-emerald-400 text-emerald-300 text-[14px] font-bold shadow-xs">
                    <Video className="w-3.5 h-3.5 text-emerald-300" />
                    <span>SANCTUM SANKALP VIDEO PROOF READY</span>
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                    Watch Your Garbhagriha Puja Sankalp Video
                  </h3>

                  <p className="font-devanagari text-[14px] sm:text-sm text-[#111111] font-medium">
                    {currentOrder.pujaVideo.sankalpQuote}
                  </p>

                  <p className="text-[14px] sm:text-sm text-[#EAEAEA] leading-relaxed">
                    Recited during Mangala Shringar Aarti by <strong>{currentOrder.pujaVideo.acharyaName}</strong>. Your family gotra and names were consecrated at Prabhu Ram Lalla&apos;s lotus feet.
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[14px] text-emerald-200 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Duration: {currentOrder.pujaVideo.duration}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" /> Quality: {currentOrder.pujaVideo.resolution}
                    </span>
                    <span>•</span>
                    <span className="font-mono text-[14px] text-[#111111]">
                      Cert ID: {currentOrder.pujaVideo.certificateId}
                    </span>
                  </div>
                </div>

                {/* Video Actions & Preview Trigger */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsVideoModalOpen(!isVideoModalOpen)}
                    className="bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base ring-2 ring-[#D9A441]/50"
                    aria-expanded={isVideoModalOpen}
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>{isVideoModalOpen ? "Hide Video Proof Player" : "Watch Video Player Proof"}</span>
                  </button>

                  <a
                    href={currentOrder.pujaVideo.whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base border border-emerald-400"
                  >
                    <MessageSquare className="w-5 h-5 fill-white" />
                    <span>Open in WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Inline Embedded WhatsApp Video Proof (Zero-Modal Architecture) */}
              {isVideoModalOpen && (
                <div className="mt-4 pt-4 border-t border-[#D9A441]/40 w-full animate-in fade-in duration-200">
                  <div className="bg-[#FFFFFF] border border-[#EAEAEA] rounded-[14px] overflow-hidden shadow-[0_6px_20px_rgba(17,17,17,0.08)] text-[#111111]">
                    {/* Player header */}
                    <div className="p-3 bg-[#FFF8DB] flex items-center justify-between border-b border-[#EAEAEA]">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-[8px] bg-[#ECFDF5] border border-[#166534]/20 flex items-center justify-center text-[#166534]">
                          <Video className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="font-sans text-[14px] sm:text-sm font-bold text-[#111111]">
                            Sanctum Sankalp Video Proof ({currentOrder.templeName})
                          </h4>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsVideoModalOpen(false)}
                        className="text-[14px] text-[#111111] hover:text-white bg-white/10 px-2.5 py-1 rounded-lg cursor-pointer transition"
                      >
                        Close Player
                      </button>
                    </div>

                    {/* Screen */}
                    <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={currentOrder.pujaVideo.thumbnail || currentOrder.templeImage || "/hero_kashi_temple.jpg"}
                        alt="Sanctum Puja Screen"
                        className={`w-full h-full object-cover transition-transform duration-1000 ${
                          isPlaying ? "scale-105" : "scale-100"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60 pointer-events-none" />

                      {/* Continuous Consecration Watermark Overlay */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
                        <div className="bg-black/80  px-3.5 py-1.5 rounded-[8px] border border-[#D9A441]/80 text-[14px] font-bold text-[#111111] flex items-center gap-2 shadow-lg">
                          <span className="w-2.5 h-2.5 rounded-[8px] bg-emerald-400 animate-ping" />
                          <span className="tracking-wider uppercase font-sans">
                            ॥ LIVE SANCTUM TELECAST • VERIFIED SANKALP ID: {currentOrder.orderId} ॥
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 bg-black/80  px-3 py-1 rounded-lg border border-[#EAEAEA] text-[14px] text-[#111111] font-mono">
                          <span>{currentOrder.templeName.split(" ")[1] || "Kashi"} Sanctum</span>
                          <span>•</span>
                          <span>1080p 60FPS</span>
                        </div>
                      </div>

                      {/* Sanctum Recitation Center Banner */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none max-w-md px-4">
                        <div className="bg-black/80  p-3.5 rounded-2xl border border-[#D9A441]/60 shadow-2xl space-y-1">
                          <p className="font-devanagari text-[14px] font-bold text-[#111111]">
                            ॥ गर्भगृह नित्य महाभोग संकल्प ॥
                          </p>
                          <p className="text-[14px] font-bold text-white">
                            Yajman Devotee & Parivar:
                          </p>
                          <strong className="text-sm text-[#D9A441] block font-sans">
                            {currentOrder.devoteeName}
                          </strong>
                          <span className="text-[14px] text-[#111111] font-medium block">
                            Gotra: {currentOrder.gotra} • {currentOrder.occasion}
                          </span>
                        </div>
                      </div>

                      {/* Subtle Corner Watermark Stamp */}
                      <div className="absolute bottom-16 right-4 pointer-events-none z-20 opacity-85">
                        <div className="bg-[#4A0E0E]/90 border border-[#D9A441] px-2.5 py-1 rounded-md text-[14px] font-bold text-[#111111] tracking-widest uppercase flex items-center gap-1 shadow-md">
                          <span>VEDATIRTH OFFICIAL SEAL</span>
                          <span>•</span>
                          <span className="font-mono">{currentOrder.tamperSealId || "VT-SEAL-AUTH"}</span>
                        </div>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 space-y-2">
                        {isPlaying && (
                          <div className="flex items-center justify-center gap-1 h-4">
                            {[16, 24, 12, 32, 20, 28, 14, 26, 18, 30, 22, 12, 25, 18].map((h, i) => (
                              <div
                                key={i}
                                style={{ height: `${h}px` }}
                                className="w-1 bg-gradient-to-t from-[#D9A441] to-amber-200 rounded-[8px] animate-pulse"
                              />
                            ))}
                          </div>
                        )}

                        <div className="bg-black/80  p-2 rounded-xl border border-white/10 flex items-center justify-between gap-3 text-[14px]">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="w-7 h-7 rounded-lg bg-[#D9A441] text-[#3D0C0C] flex items-center justify-center font-bold transition hover:bg-[#FFD21F] cursor-pointer"
                            >
                              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                            </button>
                            <div className="text-[#EAEAEA] font-mono text-[14px]">
                              <span>01:42</span> / <span>{currentOrder.pujaVideo.duration}</span>
                            </div>
                          </div>

                          <div className="flex-1 h-1 bg-white/20 rounded-[8px] overflow-hidden hidden sm:block">
                            <div className="w-2/5 h-full bg-gradient-to-r from-[#D9A441] to-[#E65100]" />
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIsMuted(!isMuted)}
                              className="text-[#EAEAEA] hover:text-white cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[14px] text-[#111111] font-bold bg-[#4A0E0E] px-2 py-0.5 rounded border border-[#D9A441]/50">
                              HD 60FPS
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-[#260707] border-t border-[#D9A441]/30 flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px] text-[#EAEAEA]">
                      <div>
                        <span>Archaka: <strong>{currentOrder.pujaVideo.acharyaName}</strong></span>
                        <span className="mx-2">•</span>
                        <span>Cert: <strong className="font-mono text-[#111111]">{currentOrder.pujaVideo.certificateId}</strong></span>
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={currentOrder.pujaVideo.whatsappMessageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[14px] font-bold text-emerald-400 hover:text-emerald-300 underline"
                        >
                          Forward to Family on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* 1-Click WhatsApp Family Share Card */}
          <div className="bg-[#FFF8DB] via-[#FFFFFF] to-[#FFF8DB] rounded-3xl p-5 sm:p-7 border-2 border-[#D9A441] shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAEAEA] pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <span className="text-[14px] font-bold text-[#E65100] uppercase tracking-wider block font-devanagari">
                    ॥ सपरिवार दर्शन साझा करें ॥
                  </span>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#4A0E0E]">
                    Share Sanctum Darshan & Blessing with Family
                  </h3>
                </div>
              </div>
              <span className="text-[14px] text-[#555555] font-medium bg-[#FFF8DB] px-3 py-1 rounded-[8px] border border-[#EAEAEA] w-fit">
                1-Click Family Share
              </span>
            </div>

            <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
              Send the consecrated Sanctum video proof, Gotra recitation audio, and live prasad dispatch link to your family members and elders on WhatsApp with a single tap.
            </p>

            {/* Pre-formatted Message Preview */}
            <div className="bg-white p-3.5 rounded-xl border border-[#EAEAEA] font-sans text-[14px] text-[#111111] leading-relaxed shadow-inner">
              <p className="font-bold text-[#C62828]">
                🙏 जय श्री राम! / हर हर महादेव!
              </p>
              <p className="mt-1">
                हमारे परिवार का पावन संकल्प <strong>{currentOrder.templeName}</strong> में सम्पन्न हुआ।
              </p>
              <p className="text-[14px] text-[#555555] mt-0.5">
                मुख्य यजमान: <strong>{currentOrder.devoteeName}</strong> (गोत्र: {currentOrder.gotra}) • आदेश क्रमांक: {currentOrder.orderId}
              </p>
              <p className="text-[14px] text-emerald-700 mt-1 font-mono">
                📹 गर्भगृह दर्शन व कूरियर ट्रैकिंग: https://vedatirth.com/track-order?id={currentOrder.orderId}
              </p>
            </div>

            {/* Share Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `॥ ॐ नमः शिवाय ॥ जय श्री राम ॥\nहमारे परिवार का पावन संकल्प ${currentOrder.templeName} में सम्पन्न हुआ।\n\nमुख्य यजमान: ${currentOrder.devoteeName}\nगोत्र: ${currentOrder.gotra}\nआदेश क्रमांक: ${currentOrder.orderId}\nवर्तमान स्थिति: ${currentOrder.currentStatus}\n\n📹 गर्भगृह पूजा वीडियो व लाइव ट्रैकिंग देखें:\nhttps://vedatirth.com/track-order?id=${currentOrder.orderId}\n\n॥ शुभम् भवतु • हर हर महादेव ॥`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 flex-1 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base border border-emerald-400"
              >
                <MessageSquare className="w-5 h-5 fill-white" />
                <span>Share via WhatsApp (व्हाट्सएप पर भेजें)</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  const text = `॥ ॐ नमः शिवाय ॥ जय श्री राम ॥\nहमारे परिवार का पावन संकल्प ${currentOrder.templeName} में सम्पन्न हुआ।\n\nमुख्य यजमान: ${currentOrder.devoteeName}\nगोत्र: ${currentOrder.gotra}\nआदेश क्रमांक: ${currentOrder.orderId}\n\n📹 गर्भगृह पूजा वीडियो व ट्रैकिंग देखें:\nhttps://vedatirth.com/track-order?id=${currentOrder.orderId}\n\n॥ शुभम् भवतु ॥`;
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(text);
                  }
                  toast.success("॥ पावन संदेश कॉपी हुआ ॥ Ready to share with family!");
                }}
                className="min-h-11 px-5 py-3 rounded-xl bg-white hover:bg-[#FFFFFF] border-2 border-[#EAEAEA] text-[#111111] font-bold text-[14px] sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
              >
                <Copy className="w-4 h-4 text-[#E65100]" />
                <span>Copy Blessing Link</span>
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* FEATURE 3: Interactive Visual Temple Timeline (The 4 Steps)    */}
          {/* ============================================================== */}
          <div className="bg-[#FFFFFF] rounded-3xl p-5 sm:p-8 border-2 border-[#D9A441]/80 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAEAEA] pb-4">
              <div>
                <span className="text-[14px] uppercase tracking-widest font-bold text-[#E65100]">
                  Sanctified Dispatch Protocol
                </span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#4A0E0E] flex items-center gap-2">
                  <DiyaIcon className="w-5 h-5 text-[#E65100]" />
                  <span>Interactive Temple Journey (पवित्र प्रेषण यात्रा)</span>
                </h3>
              </div>
              <div className="text-[14px] font-semibold text-[#555555] bg-[#FFF8DB] px-3 py-1.5 rounded-[8px] border border-[#EAEAEA] w-fit">
                Current Stage: Step {currentOrder.currentStepIndex} of 4
              </div>
            </div>

            {/* Vertical/Horizontal Timeline */}
            <div className="space-y-8 relative pl-2 sm:pl-4">
              {(currentOrder.timeline || generateTimelineForOrder(currentOrder)).map((step, idx, arr) => {
                return (
                  <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                    {/* Connecting Vertical Bar */}
                    {idx < arr.length - 1 && (
                      <div
                        className={`absolute left-5 sm:left-6 top-12 -bottom-8 w-1 sm:w-1.5 rounded-[8px] transition-colors ${
                          step.completed
                            ? "bg-[#166534] to-emerald-500"
                            : "bg-[#FFFFFF]"
                        }`}
                      />
                    )}

                    {/* Step Icon Badge */}
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center flex-shrink-0 z-10 transition-all shadow-md ${
                        step.completed
                          ? "bg-[#166534] to-emerald-800 text-white ring-4 ring-emerald-100"
                          : step.active
                          ? "bg-gradient-to-br from-[#E65100] to-[#FF6F00] text-white ring-4 ring-orange-200 animate-pulse shadow-orange-500/30"
                          : "bg-[#FFFFFF] text-[#555555] border border-[#EAEAEA]"
                      }`}
                    >
                      {step.completed ? (
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
                      ) : idx === 0 ? (
                        <Flame className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : idx === 1 ? (
                        <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : idx === 2 ? (
                        <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <Package className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </div>

                    {/* Step Content Box */}
                    <div
                      className={`flex-1 p-4 sm:p-5 rounded-2xl border transition-all ${
                        step.active
                          ? "bg-[#FFF8DB] via-amber-50/50 to-white border-2 border-[#E65100] shadow-md"
                          : step.completed
                          ? "bg-white border-[#EAEAEA] shadow-xs"
                          : "bg-[#FCFBF7] border-[#EAEAEA] opacity-80"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <div className="space-y-0.5">
                          <span
                            className={`text-[14px] font-bold uppercase tracking-wider block ${
                              step.active
                                ? "text-[#E65100]"
                                : step.completed
                                ? "text-emerald-700"
                                : "text-[#555555]"
                            }`}
                          >
                            Step {step.stepNumber} •{" "}
                            {step.completed
                              ? "Completed (सम्पन्न)"
                              : step.active
                              ? "Live In-Progress (वर्तमान स्थिति)"
                              : "Upcoming (प्रतीक्षित)"}
                          </span>
                          <h4
                            className={`font-sans text-base sm:text-lg font-bold ${
                              step.active ? "text-[#4A0E0E]" : "text-[#111111]"
                            }`}
                          >
                            {step.title}
                          </h4>
                          <p className="font-devanagari text-[14px] sm:text-sm font-semibold text-[#C62828]">
                            {step.hindiTitle}
                          </p>
                        </div>

                        {/* Timestamp Pill */}
                        <div className="text-right flex-shrink-0">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFFFFF] text-[#555555] font-mono text-[14px] font-semibold">
                            <Clock className="w-3 h-3 text-[#E65100]" />
                            {step.time}
                          </span>
                        </div>
                      </div>

                      {/* Description & Ritual Details */}
                      <p className="text-[14px] sm:text-sm text-[#555555] mt-2.5 leading-relaxed">
                        {step.desc}
                      </p>

                      {/* Sub-meta details like Priest & Location */}
                      <div className="mt-3 pt-2.5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#555555]">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#E65100]" />
                          <span>{step.location}</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-[#111111]">Conducted By:</span>
                          <span className="text-[#4A0E0E] font-medium">{step.priestOrOfficer}</span>
                        </div>

                        {step.sealId && (
                          <div className="inline-flex items-center gap-1 bg-[#FFF8DB] text-[#111111] px-2 py-0.5 rounded font-mono text-[14px] font-bold">
                            <ShieldCheck className="w-3 h-3 text-emerald-700" />
                            Seal #{step.sealId}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sacred Guarantee Notice */}
            <div className="p-4 rounded-2xl bg-[#FFF8DB] via-orange-50/50 to-amber-50 border-2 border-dashed border-[#D9A441] flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-[14px] sm:text-sm text-[#111111]">
                <strong className="text-[#4A0E0E] block font-sans">
                  100% Mandir Authenticated & Tamper-Evident Guarantee
                </strong>
                <p className="leading-relaxed">
                  Every VedaTirth package is prepared under continuous CCTV supervision in sterile temple seva centers. Sealed with food-safe nitrogen flush and genuine Gangajal brass flask. If the holographic seal is altered, our 24x7 seva desk provides immediate consecrated re-dispatch.
                </p>
              </div>
            </div>
          </div>
          </>
          )}

          {/* ============================================================== */}
          {/* FEATURE 5: Devotee Helpdesk & Elder Assistance Card            */}
          {/* ============================================================== */}
          <div className="bg-[#FFFFFF] via-[#FAF6ED] to-[#FFF8E7] rounded-3xl p-6 sm:p-8 border-2 border-[#D9A441] shadow-xl space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-1.5">
              <span className="text-[14px] uppercase tracking-widest font-bold text-[#E65100]">
                Devotee Seva & Support
              </span>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#4A0E0E]">
                Need Help with Your Sacred Dispatch?
              </h3>
              <p className="font-devanagari text-sm text-[#C62828]">
                भक्त सहायता केंद्र • बुजुर्गों एवं परिवारों के लिए विशेष हेल्पलाइन
              </p>
              <p className="text-[14px] sm:text-sm text-[#555555]">
                Facing difficulty tracking, or want status read to elderly parents in Hindi/regional language? Our sevadars are available 7:00 AM – 10:00 PM IST daily.
              </p>
            </div>

            {/* Two Main Call-to-Actions for Elders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {/* WhatsApp Support Button */}
              <a
                href={`https://wa.me/919876543210?text=Namaste+VedaTirth+Seva%2C+I+need+help+tracking+my+order${currentOrder ? `+%23${currentOrder.orderId}` : ""}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1EBE5D] text-white p-4 sm:p-5 rounded-2xl shadow-lg transition flex items-center gap-4 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-6 h-6 fill-white" />
                </div>
                <div className="min-w-0">
                  <span className="text-[14px] uppercase tracking-wider text-emerald-100 font-bold block">
                    Fastest Response
                  </span>
                  <strong className="text-base sm:text-lg block leading-tight font-sans">
                    Live WhatsApp Seva
                  </strong>
                  <span className="text-[14px] text-white/90 truncate block">
                    Chat with Temple Coordinator
                  </span>
                </div>
              </a>

              {/* Toll-Free Helpline Button */}
              <a
                href="tel:18008332847"
                className="bg-[#E65100] hover:from-[#380A0A] hover:to-[#4A0E0E] text-white p-4 sm:p-5 rounded-2xl shadow-lg transition flex items-center gap-4 cursor-pointer border border-[#D9A441]/50 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D9A441]/20 border border-[#D9A441]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <PhoneCall className="w-6 h-6 text-[#D9A441]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[14px] uppercase tracking-wider text-[#111111] font-bold block">
                    Toll-Free Devotee Helpline
                  </span>
                  <strong className="text-base sm:text-lg block leading-tight font-sans font-bold text-[#111111]">
                    1800-VEDA-TIRTH
                  </strong>
                  <span className="text-[14px] text-[#EAEAEA] truncate block">
                    1800-833-2847 (Toll-Free Across India)
                  </span>
                </div>
              </a>
            </div>

            {/* Temple Coordinators Desk */}
            <div className="pt-4 border-t border-[#EAEAEA]">
              <h4 className="text-[14px] font-bold text-[#555555] uppercase tracking-wider text-center mb-3">
                Direct Teerth Seva Coordinators (प्रत्यक्ष मंदिर सेवादार संपर्क)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[14px]">
                <div className="bg-white p-3 rounded-xl border border-[#EAEAEA] text-center space-y-1">
                  <span className="font-bold text-[#4A0E0E] block">Kashi Vishwanath Desk</span>
                  <p className="text-[#555555]">Acharya Ramanand Shastri</p>
                  <a
                    href="tel:+919450012345"
                    className="font-mono font-bold text-[#E65100] hover:underline block"
                  >
                    +91 94500 12345
                  </a>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#EAEAEA] text-center space-y-1">
                  <span className="font-bold text-[#4A0E0E] block">Ayodhya Ram Mandir Desk</span>
                  <p className="text-[#555555]">Pandit Vidyadhar Shukla</p>
                  <a
                    href="tel:+919450067890"
                    className="font-mono font-bold text-[#E65100] hover:underline block"
                  >
                    +91 94500 67890
                  </a>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#EAEAEA] text-center space-y-1">
                  <span className="font-bold text-[#4A0E0E] block">Vrindavan Seva Desk</span>
                  <p className="text-[#555555]">Goswami Brajesh Ji</p>
                  <a
                    href="tel:+919450054321"
                    className="font-mono font-bold text-[#E65100] hover:underline block"
                  >
                    +91 94500 54321
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* TRACKING FAQS ACCORDION: Clarity for Elders & Families          */}
          {/* ============================================================== */}
          <div className="bg-[#FFFFFF] rounded-3xl p-5 sm:p-8 border border-[#EAEAEA] shadow-md space-y-4">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[14px] uppercase tracking-widest font-bold text-[#E65100]">
                Common Devotee Inquiries
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                Tracking & Delivery Questions (अक्सर पूछे जाने वाले प्रश्न)
              </h3>
            </div>

            <div className="divide-y divide-[#EAEAEA] pt-2">
              {trackingFaqs.map((faq, idx) => (
                <div key={idx} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 font-sans text-sm sm:text-base font-bold text-[#111111] hover:text-[#4A0E0E] transition cursor-pointer"
                  >
                    <div className="space-y-0.5">
                      <span>{faq.q}</span>
                      <span className="block font-devanagari text-[14px] text-[#C62828] font-semibold">
                        {faq.hindiQ}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform duration-300 ${
                        openFaqIndex === idx ? "rotate-180 text-[#E65100]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openFaqIndex === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[14px] sm:text-sm text-[#555555] pt-2 leading-relaxed bg-[#FAF7F0] p-3.5 rounded-xl mt-2 border border-[#EAEAEA]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </section>
      </main>

      {/* 2. Sacred Vedic Footer */}
      <VedicFooter />

      {/* 3. Global Drawers Integration */}
      <CartDrawer />
    </div>
  );
}
