"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";
import { toast } from "sonner";
import {
  Sparkles,
  ShoppingBag,
  Star,
  ShieldCheck,
  Clock,
  Flame,
  ArrowRight,
  Search,
  Filter,
  Check,
  CheckCircle2,
  Heart,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Award,
  Package,
  MapPin,
  Truck,
  Droplets,
  Scroll,
  Scale,
  Eye,
  SlidersHorizontal,
  BadgePercent,
  CheckCircle,
  PhoneCall,
  MessageSquare,
  Gift,
  Box,
  Layers,
  HelpCircle,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  BajrangFlagIcon,
  AnnapurnaGrainIcon,
  KalashIcon,
  DiyaIcon,
  OmIcon,
  MandirIcon,
} from "@/components/icons/VedicIcons";

// Schema JSON-LD for Search Engines & Rich Snippets
const SCHEMA_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://vedatirth.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Sacred Prasad Store",
          "item": "https://vedatirth.com/prasad"
        }
      ]
    },
    {
      "@type": "ItemList",
      "name": "Consecrated Sacred Temple Prasad Catalog",
      "description": "Authentic temple prasad from Kashi Vishwanath, Ayodhya Ram Mandir, Vrindavan Banke Bihari, and Hanuman Garhi with Gangajal, Chandan, and Raksha Sutra.",
      "numberOfItems": PRASAD_PRODUCTS.length,
      "itemListElement": PRASAD_PRODUCTS.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Product",
          "name": item.name,
          "description": item.shortDesc,
          "image": `https://vedatirth.com${item.images[0]}`,
          "sku": item.id,
          "brand": {
            "@type": "Brand",
            "name": "VedaTirth Seva"
          },
          "offers": {
            "@type": "Offer",
            "url": "https://vedatirth.com/prasad",
            "priceCurrency": "INR",
            "price": item.price,
            "availability": item.inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": item.rating,
            "reviewCount": item.reviewCount
          }
        }
      }))
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How is the prasad guaranteed to be authentic from the temple sanctum?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every prasad hamper is sourced directly through registered temple seva archakas of Kashi Vishwanath, Ayodhya Ram Janmabhoomi, Vrindavan Banke Bihari, and Hanuman Garhi during morning Aarti rituals."
          }
        },
        {
          "@type": "Question",
          "name": "How long does the prasad remain fresh in vacuum packaging?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We utilize food-grade multi-layer hermetic vacuum sealing with oxygen scavengers, preserving 100% natural flavor, texture, and aroma for up to 30 days without artificial preservatives."
          }
        },
        {
          "@type": "Question",
          "name": "Can non-technical elders easily order their desired temple prasad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our interface is engineered with high-contrast dual Hindi-English labels, large buttons, and dedicated phone and WhatsApp ordering assistance for Indian elders."
          }
        }
      ]
    }
  ]
};

// Dham Tabs Definition
const DHAM_TABS = [
  {
    id: "all",
    label: "All Holy Dhams",
    hindiLabel: "समस्त पावन धाम",
    icon: KalashIcon,
    count: PRASAD_PRODUCTS.length,
  },
  {
    id: "kashi",
    label: "Kashi Vishwanath",
    hindiLabel: "श्री काशी विश्वनाथ",
    icon: TrishulIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.destination === "kashi").length,
  },
  {
    id: "ayodhya-ram",
    label: "Ayodhya Ram Mandir",
    hindiLabel: "श्री राम जन्मभूमि",
    icon: BowArrowIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.id === "ayodhya-ram-lalla-prasad").length,
  },
  {
    id: "vrindavan-bihari",
    label: "Banke Bihari Vrindavan",
    hindiLabel: "बांके बिहारी वृन्दावन",
    icon: PeacockFeatherIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.id === "vrindavan-banke-bihari-chhappan-bhog").length,
  },
  {
    id: "hanuman-garhi",
    label: "Hanuman Garhi",
    hindiLabel: "श्री हनुमान गढ़ी",
    icon: BajrangFlagIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.id === "ayodhya-hanuman-garhi-sindoor-laddoo").length,
  },
  {
    id: "radha-vallabh",
    label: "Radha Vallabh",
    hindiLabel: "श्री राधा वल्लभ",
    icon: DiyaIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.id === "vrindavan-radha-vallabh-peda").length,
  },
];

// Aashirwad Box Visual Unboxing Breakdown Elements
const AASHIRWAD_BOX_ITEMS = [
  {
    id: "gangajal",
    title: "Sanctified Holy Gangajal Vial",
    hindiTitle: "पवित्र गंगाजल / सरयू जल",
    spec: "50ml Hermetic Sealed Glass-Grade Vial",
    description:
      "Collected at sacred dawn ghats (Brahmavart Ghat / Ram Ki Paidi) and consecrated at the sanctum sanctorum during morning Aarti. 100% pure and sealed with a tamper-evident leakproof gold cap.",
    badge: "100% Sanctum Consecrated",
    icon: Droplets,
    borderColor: "border-teal-400/50",
    bgColor: "bg-teal-950/40 text-teal-200",
  },
  {
    id: "bhasma",
    title: "Consecrated Bhasma & Chandan",
    hindiTitle: "सिद्ध भस्म, चन्दन एवं सिन्दूर",
    spec: "Direct Deity Touch Blessings",
    description:
      "Sanctified Jyotirlinga Bhasma from Kashi Vishwanath, Hanuman Garhi Chola Sindoor, or Radha Rani Gopichandan. Auspicious for daily forehead tilak invoking divine grace and spiritual tranquility.",
    badge: "Sanctum Vibhuti",
    icon: Sparkles,
    borderColor: "border-amber-400/50",
    bgColor: "bg-amber-950/40 text-amber-200",
  },
  {
    id: "kalava",
    title: "Energized Raksha Kalava (Sutra)",
    hindiTitle: "सिद्ध रक्षा सूत्र (मौली/कलावा)",
    spec: "108 Vedic Mantras Chanted",
    description:
      "Handcrafted pure cotton sacred thread energized at the feet of the deity. Tied around the family's wrists for protective shielding, positive vibrations, and health longevity.",
    badge: "Protective Shield",
    icon: Scroll,
    borderColor: "border-rose-400/50",
    bgColor: "bg-rose-950/40 text-rose-200",
  },
  {
    id: "sweets",
    title: "Pure Desi Cow Ghee Sweets",
    hindiTitle: "शुद्ध देसी गाय के घी का प्रसाद",
    spec: "A2 Bilona Ghee • Vacuum Sealed",
    description:
      "Authentic Banarasi Lal Peda, Ayodhya Besan Laddoo, or Mathura Peda prepared strictly in pure cow ghee and khoya. Sealed with medical-grade nitrogen flush for 30-day untouched freshness.",
    badge: "30-Day Sealed Fresh",
    icon: Flame,
    borderColor: "border-yellow-400/50",
    bgColor: "bg-yellow-950/40 text-yellow-200",
  },
];

// Prasad FAQs
const PRASAD_FAQS = [
  {
    q: "How is the prasad guaranteed to be 100% authentic from the sanctum?",
    hindiQ: "महाप्रसाद सीधे मन्दिर के गर्भगृह से ही प्राप्त होता है, इसका क्या प्रमाण है?",
    a: "Every offering is procured strictly via authorized temple archakas and sevait families of Shri Kashi Vishwanath, Ayodhya Ram Janmabhoomi, Vrindavan Banke Bihari, and Hanuman Garhi. Sweets are consecrated during morning Mangala and Bhog Aartis, sealed with tamper-evident sacred hologram seals, and dispatched with an authorized temple trust blessing certificate.",
  },
  {
    q: "How does the prasad stay fresh for 30 days without artificial preservatives?",
    hindiQ: "बिना किसी केमिकल या परिरक्षक के प्रसाद 30 दिनों तक ताजा कैसे रहता है?",
    a: "We utilize hospital-grade multi-layer hermetic oxygen-barrier vacuum sealing inside food-safe golden presentation boxes. Prepared strictly with 100% pure desi cow bilona ghee and natural khoya, the prasad naturally retains sanctum freshness, soft texture, and authentic aroma for up to 30 days.",
  },
  {
    q: "What sacred items are included in every Aashirwad Box?",
    hindiQ: "प्रत्येक प्रसाद डिब्बे में कौन-कौन सी पावन वस्तुएं प्राप्त होती हैं?",
    a: "Alongside the consecrated temple sweets, every box includes: (1) Certified 50ml sealed vial of Holy Gangajal or Sarayu/Yamuna Jal, (2) Sanctified Bhasma, Sindoor, or Radha Rani Chandan, (3) Energized Raksha Sutra (Kalava), and (4) Sacred deity token / Charan Paduka with a personalized Gotra Sankalp card.",
  },
  {
    q: "How does delivery work for remote towns and villages across India?",
    hindiQ: "भारत के छोटे शहरों और गांवों में डिलीवरी कैसे की जाती है?",
    a: "We partner with Bluedart Air Express and India Speed Post to service all 19,000+ PIN codes across India. Orders dispatched from holy dhams reach metropolitan cities in 2-3 days and tier-2/3 towns in 3-4 days with end-to-end live WhatsApp SMS tracking.",
  },
  {
    q: "Can non-technical Indian elders easily order by phone or WhatsApp?",
    hindiQ: "क्या बुजुर्ग या फोन से अपरिचित श्रद्धालु फोन/व्हाट्सएप द्वारा ऑर्डर कर सकते हैं?",
    a: "Absolutely! Devotees and elders can call our Toll-Free Helpline (1800-889-VEDA) or WhatsApp our dedicated Seva team (+91 98765 43210). Our sevaks will record your family Gotra, preferred temple prasad, and address directly with zero online complications.",
  },
  {
    q: "Can this prasad be used for Graha Pravesh, Annaprashan, or Festivals?",
    hindiQ: "क्या यह प्रसाद गृह प्रवेश, जन्मदिन अथवा मांगलिक अवसरों के लिए मंगा सकते हैं?",
    a: "Yes! Thousands of devotees order our consecrated hampers for family festivals (Diwali, Janmashtami, Shivratri, Ram Navami), elder birthdays, Griha Pravesh, and sacred gifting. Custom Gotra blessing cards are included free of charge.",
  },
];

// Devotee Testimonials
const PRASAD_REVIEWS = [
  {
    name: "Pandit Ramkishore Trivedi",
    location: "Varanasi, Uttar Pradesh",
    rating: 5,
    tirth: "Kashi Vishwanath Mahaprasad Box",
    date: "1 day ago",
    comment:
      "काशी विश्वनाथ जी का लाल पेड़ा और गंगाजल बिल्कुल सात्विक एवं दिव्य सुगंध से परिपूर्ण है। बुजुर्ग माता-पिता के लिए यह साक्षात बाबा विश्वनाथ का आशीर्वाद बनकर आया। पैकेजिंग की शुद्धता अद्वितीय है।",
    tag: "Verified Holy Darshan",
    inclusionsNote: "Received Bhasma & Belpatra",
  },
  {
    name: "Meenakshi & Sundaram Iyer",
    location: "Chennai, Tamil Nadu",
    rating: 5,
    tirth: "Ayodhya Ram Lalla Mahaprasad Box",
    date: "3 days ago",
    comment:
      "Receiving Prabhu Ram Lalla's pure cow ghee laddoo and Sarayu Jal in Chennai within 3 days felt like a divine miracle. The silver-plated Charan Paduka yantra is now in our puja mandir. Sincere gratitude to VedaTirth!",
    tag: "Verified Temple Seva",
    inclusionsNote: "Ram Paduka & Kalava Received",
  },
  {
    name: "Smt. Shashi Prabha Sharma",
    location: "Jaipur, Rajasthan",
    rating: 5,
    tirth: "Banke Bihari Chhappan Bhog Prasad",
    date: "4 days ago",
    comment:
      "ठाकुर बांके बिहारी जी का मथुरा पेड़ा अत्यंत स्वादिष्ट और शुद्ध है। डिब्बा खोलते ही ब्रजराज की सुगंध से पूरा घर महक उठा। राधा रानी का गोपीचन्दन प्रतिदिन माथे पर लगाती हूँ। जय श्री राधे!",
    tag: "Verified Devotee",
    inclusionsNote: "Brajraj Soil & Gopichandan",
  },
  {
    name: "Capt. Vikramaditya Rathore",
    location: "Dehradun, Uttarakhand",
    rating: 5,
    tirth: "Hanuman Garhi Sindoor & Boondi Laddoo",
    date: "1 week ago",
    comment:
      "The sanctified Hanuman Garhi orange chola sindoor and boondi laddoos brought great peace to our home. Freshly prepared in desi ghee, vacuum sealed without any leakage. Har Har Mahadev, Jai Bajrangbali!",
    tag: "Verified Family Seva",
    inclusionsNote: "Hanuman Chalisa & Raksha Dhaga",
  },
];

export default function PrasadPage() {
  const { addToCart, pincode, pincodeCity, deliveryDays } = useCart();

  // Filter States
  const [activeDhamTab, setActiveDhamTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSweetType, setSelectedSweetType] = useState<string>("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Visual Animation & Feedback States
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [lastAddedProductName, setLastAddedProductName] = useState<string | null>(null);
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [activeUnboxingTab, setActiveUnboxingTab] = useState<string>("gangajal");

  const toggleInclusions = (id: string) => {
    setExpandedProductId((prev) => (prev === id ? null : id));
  };

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return PRASAD_PRODUCTS.filter((product) => {
      // 1. Dham Switcher Filter
      if (activeDhamTab !== "all") {
        if (activeDhamTab === "kashi" && product.destination !== "kashi") return false;
        if (activeDhamTab === "ayodhya-ram" && product.id !== "ayodhya-ram-lalla-prasad") return false;
        if (activeDhamTab === "vrindavan-bihari" && product.id !== "vrindavan-banke-bihari-chhappan-bhog") return false;
        if (activeDhamTab === "hanuman-garhi" && product.id !== "ayodhya-hanuman-garhi-sindoor-laddoo") return false;
        if (activeDhamTab === "radha-vallabh" && product.id !== "vrindavan-radha-vallabh-peda") return false;
      }

      // 2. Search Query (Name, Hindi Name, Temple, Inclusions, Ingredients)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesHindi = product.hindiName.toLowerCase().includes(query);
        const matchesTemple = product.templeName.toLowerCase().includes(query);
        const matchesDesc = product.shortDesc.toLowerCase().includes(query);
        const matchesInclusions = product.inclusions.some((inc) =>
          inc.title.toLowerCase().includes(query) || inc.desc.toLowerCase().includes(query)
        );

        if (!matchesName && !matchesHindi && !matchesTemple && !matchesDesc && !matchesInclusions) {
          return false;
        }
      }

      // 3. Sweet Type Filter
      if (selectedSweetType !== "all") {
        const pName = (product.name + " " + product.shortDesc).toLowerCase();
        if (selectedSweetType === "laddoo" && !pName.includes("laddoo")) return false;
        if (selectedSweetType === "peda" && !pName.includes("peda")) return false;
        if (selectedSweetType === "bhog" && !pName.includes("bhog") && !pName.includes("mahaprasad")) return false;
        if (selectedSweetType === "akshat" && !pName.includes("akshat") && !pName.includes("grain")) return false;
      }

      // 4. Price Filter
      if (selectedPriceRange !== "all") {
        if (selectedPriceRange === "under-500" && product.price > 500) return false;
        if (selectedPriceRange === "501-550" && (product.price <= 500 || product.price > 550)) return false;
        if (selectedPriceRange === "above-550" && product.price <= 550) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      // Default: featured / popularity
      return b.reviewCount - a.reviewCount;
    });
  }, [activeDhamTab, searchQuery, selectedSweetType, selectedPriceRange, sortBy]);

  // Handle Add to Cart with Instant Visual Feedback
  const handleAddToCart = (product: PrasadItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(product, 1);
    setAddedProductId(product.id);
    setLastAddedProductName(product.name);
    toast.success(`🙏 Consecrated ${product.name} added to Sacred Thali`);
    setTimeout(() => {
      setAddedProductId(null);
    }, 2000);
    setTimeout(() => {
      setLastAddedProductName(null);
    }, 4000);
  };

  const resetAllFilters = () => {
    setActiveDhamTab("all");
    setSearchQuery("");
    setSelectedSweetType("all");
    setSelectedPriceRange("all");
    setSortBy("featured");
  };

  const getDhamPill = (dest: string, id: string) => {
    if (id === "ayodhya-hanuman-garhi-sindoor-laddoo") {
      return { label: "Hanuman Garhi • अयोध्या", color: "bg-orange-950/80 text-orange-300 border-orange-500/50" };
    }
    if (id === "kashi-annapurna-akshat-seva") {
      return { label: "Maa Annapurna • काशी", color: "bg-amber-950/80 text-amber-300 border-amber-500/50" };
    }
    if (id === "vrindavan-radha-vallabh-peda") {
      return { label: "Radha Vallabh • वृन्दावन", color: "bg-rose-950/80 text-rose-300 border-rose-500/50" };
    }
    if (dest === "kashi") {
      return { label: "Kashi Vishwanath • काशी", color: "bg-amber-950/80 text-amber-300 border-[#D4AF37]/50" };
    }
    if (dest === "ayodhya") {
      return { label: "Ram Janmabhoomi • अयोध्या", color: "bg-yellow-950/80 text-yellow-300 border-yellow-500/50" };
    }
    return { label: "Banke Bihari • वृन्दावन", color: "bg-emerald-950/80 text-emerald-300 border-emerald-500/50" };
  };

  return (
    <main className="min-h-screen bg-[#FFFDF9] flex flex-col selection:bg-amber-900 selection:text-amber-100">
      {/* Schema JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_JSON_LD) }}
      />

      {/* Global Navbar */}
      <Navbar />

      {/* 1. Auspicious Top Sacred Mantra Ribbon & Elder Hotline Quick Strip */}
      <div className="bg-gradient-to-r from-[#4A0E0E] via-[#651515] to-[#4A0E0E] text-amber-200 border-b border-[#D4AF37]/40 py-2 px-3 sm:px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-amber-200/80 text-[11px] sm:text-xs">
            <Link href="/" className="hover:text-amber-100 hover:underline transition">
              Home / मुख्य पृष्ठ
            </Link>
            <span className="text-[#D4AF37] font-bold">›</span>
            <span className="text-white font-bold tracking-wide">
              Sacred Prasad Store / सिद्ध महाप्रसाद
            </span>
          </nav>

          {/* Sacred Taittiriya Upanishad Shloka */}
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-devanagari font-bold text-amber-200 text-center">
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 animate-pulse" />
            <span>॥ अन्नं ब्रह्मेति व्यजानात् • अन्नाद्ध्येव खल्विमानि भूतानि जायन्ते ॥</span>
          </div>

          {/* Elder Helpline & Daily Dispatch Pill */}
          <div className="flex items-center gap-2">
            <a
              href="tel:18008898332"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-[#D4AF37]/60 text-[11px] font-bold text-amber-100 transition"
              title="Toll-Free Senior Devotee Helpline"
            >
              <PhoneCall className="w-3 h-3 text-amber-300 animate-bounce" />
              <span>Toll-Free Seva: 1800-889-VEDA</span>
            </a>
            <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/40 border border-[#D4AF37]/50 text-[11px] font-semibold text-amber-100">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>19,000+ PIN Codes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Instant Thali Added Confirmation Notification */}
      {lastAddedProductName && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-4 sm:right-8 z-50 bg-gradient-to-r from-[#2A0808] to-[#450C0C] text-amber-100 border-2 border-[#D4AF37] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-sm"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-xs">
            <p className="font-bold text-amber-200">Added to Sacred Thali!</p>
            <p className="text-[11px] text-stone-300 truncate max-w-[210px]">
              {lastAddedProductName}
            </p>
          </div>
          <span className="text-[10px] bg-[#D4AF37] text-[#3D0A0A] font-extrabold px-2 py-0.5 rounded-md ml-auto">
            ॐ
          </span>
        </aside>
      )}

      {/* 2. Royal Page Hero Header Section (Clean, Luminous Chandan Surface) */}
      <section className="relative bg-gradient-to-b from-[#FAF5EB] via-[#FDFBF7] to-[#FAF5EB] text-[#261612] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/40 overflow-hidden">
        {/* Subtle Decorative Golden Watermark */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-4 sm:space-y-5">
          {/* Auspicious Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37] shadow-2xs">
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              <span>100% Consecrated Temple Prasad • सिद्ध महाप्रसाद</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-2xs">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>FSSAI Grade-A Satvik</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7A1B1B]" />
              <span>30-Day Freshness Seal</span>
            </div>
          </div>

          {/* Clean Editorial Heading with Balanced Sizing */}
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#8B0000] tracking-wide">
              ॥ घर बैठे प्राप्त करें समस्त पावन धामों का नित्य आरती सिद्ध महाप्रसाद ॥
            </p>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612] tracking-tight leading-snug">
              Consecrated Tirth <span className="gold-foil-text font-black">Prasad Store</span>
            </h1>

            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-normal">
              Sanctified directly at the sanctum sanctorum of India's holiest dhams. Prepared strictly with{" "}
              <strong className="text-stone-900 font-bold">100% Pure Desi Cow Ghee</strong>, hermetically sealed in golden
              boxes with sacred <strong className="text-stone-900 font-bold">Holy Gangajal</strong> and energized{" "}
              <strong className="text-stone-900 font-bold">Raksha Kalava</strong>.
            </p>
          </div>

          {/* 4 Clean Assurance Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-4xl mx-auto pt-1">
            <div className="bg-white/95 p-3 rounded-2xl border border-[#D4AF37]/50 text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-amber-50 border border-[#D4AF37]/60 text-[#7A1B1B] flex items-center justify-center mx-auto text-xs font-bold">
                ॐ
              </div>
              <p className="text-xs font-bold text-stone-900">100% Cow Ghee</p>
              <p className="text-[10px] text-stone-500 font-devanagari">शुद्ध देसी गाय का घी</p>
            </div>

            <div className="bg-white/95 p-3 rounded-2xl border border-[#D4AF37]/50 text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-amber-50 border border-[#D4AF37]/60 text-[#E65100] flex items-center justify-center mx-auto text-xs font-bold">
                <Clock className="w-3.5 h-3.5 text-[#E65100]" />
              </div>
              <p className="text-xs font-bold text-stone-900">30-Day Fresh</p>
              <p className="text-[10px] text-stone-500 font-devanagari">निर्वात सीलबंद गारंटी</p>
            </div>

            <div className="bg-white/95 p-3 rounded-2xl border border-[#D4AF37]/50 text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-300 text-teal-700 flex items-center justify-center mx-auto text-xs font-bold">
                <Droplets className="w-3.5 h-3.5 text-teal-700" />
              </div>
              <p className="text-xs font-bold text-stone-900">Gangajal & Kalava</p>
              <p className="text-[10px] text-stone-500 font-devanagari">पवित्र जल एवं रक्षा सूत्र</p>
            </div>

            <div className="bg-white/95 p-3 rounded-2xl border border-[#D4AF37]/50 text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-300 text-[#E65100] flex items-center justify-center mx-auto text-xs font-bold">
                <Truck className="w-3.5 h-3.5 text-[#E65100]" />
              </div>
              <p className="text-xs font-bold text-stone-900">Express Delivery</p>
              <p className="text-[10px] text-stone-500 font-devanagari">19,000+ पिनकोड कवरेज</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AASHIRWAD BOX UNBOXING BREAKDOWN EXPERIENCE (Clean & Luminous Anatomy) */}
      <section className="bg-gradient-to-b from-[#F5ECE0] via-[#FAF6EE] to-[#F5ECE0] text-[#261612] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 space-y-6 sm:space-y-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]">
              <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Sacred Unboxing Anatomy • पावन महाप्रसाद पेटी दर्शन</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#261612] leading-snug">
              Inside The Sacred <span className="gold-foil-text font-black">Aashirwad Box™</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-normal">
              Every consecrated hamper is hand-assembled with extreme Shastric purity. Here is the physical unboxing
              breakdown of the sacred components delivered directly to your home pooja mandir.
            </p>
          </div>

          {/* Interactive Unboxing Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {AASHIRWAD_BOX_ITEMS.map((item) => {
              const IconComp = item.icon;
              const isSelected = activeUnboxingTab === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveUnboxingTab(item.id)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? "bg-white border-[#E65100] shadow-md scale-[1.01] ring-2 ring-orange-500/15"
                      : "bg-white/80 hover:bg-white border-amber-200/80 hover:border-[#D4AF37] shadow-xs"
                  }`}
                >
                  <div className="space-y-2.5">
                    {/* Top Pill & Icon */}
                    <div className="flex items-center justify-between">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${item.borderColor} ${item.bgColor}`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D4AF37] text-[#3D0A0A]">
                        {item.badge}
                      </span>
                    </div>

                    {/* Titles */}
                    <div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-stone-900">
                        {item.title}
                      </h3>
                      <p className="font-devanagari text-[11px] text-[#7A1B1B] font-semibold mt-0.5">
                        {item.hindiTitle}
                      </p>
                    </div>

                    {/* Spec Tag */}
                    <div className="inline-block px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-[10px] text-stone-600 font-medium">
                      {item.spec}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-stone-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-amber-100 flex items-center justify-between text-[11px] text-[#7A1B1B] font-bold">
                    <span>Authentic Sanctum Item</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Tier Hermetic Packaging Anatomy Diagram Banner */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#D4AF37]/50 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-amber-200">
              {/* Layer 1 */}
              <div className="p-2 sm:p-3 space-y-1">
                <div className="flex items-center justify-center md:justify-start gap-1.5 text-[#7A1B1B] font-bold text-xs uppercase tracking-wider">
                  <Box className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Layer 1: Rigid Presentation Box</span>
                </div>
                <h4 className="font-serif text-xs sm:text-sm font-bold text-stone-900">
                  Gold-Foil Embossed Outer Box
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Heavy rigid presentation box with gold-stamped Vedic motifs, auspicious Devanagari shlokas, and tamper-evident hologram seal.
                </p>
              </div>

              {/* Layer 2 */}
              <div className="p-2 sm:p-3 space-y-1">
                <div className="flex items-center justify-center md:justify-start gap-1.5 text-[#7A1B1B] font-bold text-xs uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-[#E65100]" />
                  <span>Layer 2: Hermetic Freshness Core</span>
                </div>
                <h4 className="font-serif text-xs sm:text-sm font-bold text-stone-900">
                  Nitrogen Flush Vacuum Sealed
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Hospital-grade food-safe barrier sealing with active oxygen scavengers that guarantees 30-day freshness with zero chemical preservatives.
                </p>
              </div>

              {/* Layer 3 */}
              <div className="p-2 sm:p-3 space-y-1">
                <div className="flex items-center justify-center md:justify-start gap-1.5 text-[#7A1B1B] font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                  <span>Layer 3: Sanctum Inclusions Tray</span>
                </div>
                <h4 className="font-serif text-xs sm:text-sm font-bold text-stone-900">
                  Pooja Mandir Keepsakes
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Cushioned velvet slots securely holding the holy Gangajal vial, consecrated Vibhuti, energised Kalava, and personalized Gotra card.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dham Switcher Tabs Navigation (Elder-Friendly Large Tabs) */}
      <section className="relative z-10 bg-[#FAF4E6] border-y-2 border-[#D4AF37]/70 shadow-sm my-2">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5">
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider hidden lg:inline-flex items-center gap-1.5 mr-1">
                <MandirIcon className="w-4 h-4 text-[#7A1B1B]" /> Select Dham:
              </span>
              {DHAM_TABS.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeDhamTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDhamTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer border ${
                      isActive
                        ? "bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-amber-100 border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]"
                        : "bg-white text-stone-800 hover:text-[#7A1B1B] hover:bg-amber-50/80 border-stone-300"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? "text-amber-300" : "text-[#7A1B1B]"}`} />
                    <div className="text-left flex flex-col leading-tight">
                      <span>{tab.label}</span>
                      <span className={`text-[10px] font-devanagari font-normal ${isActive ? "text-amber-200/90" : "text-stone-500"}`}>
                        {tab.hindiLabel}
                      </span>
                    </div>
                    <span
                      className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-[#D4AF37] text-[#480D0D]"
                          : "bg-stone-100 text-stone-700"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Elder-Friendly Search, Category Filters & Sorting Bar */}
      <section className="bg-[#FFFDF9] py-5 px-4 sm:px-6 lg:px-8 border-b border-amber-200/70">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Realtime Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search prasad (e.g., Besan Laddoo, Banarasi Peda, Ram Lalla, Chhappan Bhog)..."
                className="w-full pl-10 sm:pl-11 pr-9 py-2.5 sm:py-3 bg-white rounded-xl border-2 border-[#D4AF37]/50 focus:border-[#7A1B1B] focus:ring-2 focus:ring-[#D4AF37]/40 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 font-medium transition outline-none shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs font-bold p-1 cursor-pointer"
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Filter Controls with High Contrast */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Sweet Category Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border-2 border-[#D4AF37]/60 shadow-xs">
                <span className="text-[11px] font-bold text-stone-600 pl-2 pr-1 hidden sm:inline">Type:</span>
                <select
                  value={selectedSweetType}
                  onChange={(e) => setSelectedSweetType(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-bold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Sweets & Offerings (समस्त प्रकार)</option>
                  <option value="laddoo">Desi Ghee Laddoos (देसी घी लड्डू)</option>
                  <option value="peda">Traditional Peda (पारंपरिक पेड़ा)</option>
                  <option value="bhog">Chhappan Bhog (छप्पन भोग)</option>
                  <option value="akshat">Sacred Akshat & Coins (अक्षत एवं सिक्के)</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border-2 border-[#D4AF37]/60 shadow-xs">
                <span className="text-[11px] font-bold text-stone-600 pl-2 pr-1 hidden sm:inline">Dakshina:</span>
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-bold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Prices (समस्त दक्षिणा)</option>
                  <option value="under-500">Under ₹500 (₹500 तक)</option>
                  <option value="501-550">₹501 to ₹550</option>
                  <option value="above-550">Above ₹550 (₹550 से अधिक)</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border-2 border-[#D4AF37]/60 shadow-xs">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A1B1B] ml-2" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-bold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured (सर्वाधिक पूजित)</option>
                  <option value="price-low">Price: Low to High (कम से ज्यादा)</option>
                  <option value="price-high">Price: High to Low (ज्यादा से कम)</option>
                  <option value="rating">Top Rated (उच्चतम रेटिंग)</option>
                </select>
              </div>

              {/* Reset Filter Button */}
              {(searchQuery || selectedSweetType !== "all" || selectedPriceRange !== "all" || activeDhamTab !== "all") && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#7A1B1B] bg-red-50 hover:bg-red-100 border border-red-300 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick-Tap Sweet Type Chips for Elders */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            <span className="text-[11px] font-bold text-stone-500 mr-1 uppercase">Quick Select:</span>
            {[
              { id: "all", label: "All Prasad • समस्त" },
              { id: "laddoo", label: "Desi Ghee Laddoos • लड्डू" },
              { id: "peda", label: "Banarasi & Mathura Peda • पेड़ा" },
              { id: "bhog", label: "Chhappan Bhog • छप्पन भोग" },
              { id: "akshat", label: "Maa Annapurna Akshat • अक्षत" },
            ].map((chip) => {
              const active = selectedSweetType === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setSelectedSweetType(chip.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer border ${
                    active
                      ? "bg-[#7A1B1B] text-amber-100 border-[#7A1B1B] shadow-xs"
                      : "bg-[#FAF4E6] text-stone-700 hover:bg-amber-100 border-amber-300/80"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Results Summary & Delivery PIN info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-amber-200/50 text-xs sm:text-sm text-stone-600">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#261612]">
                Showing {filteredProducts.length} of {PRASAD_PRODUCTS.length} Consecrated Offerings
              </span>
              {activeDhamTab !== "all" && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#7A1B1B] font-bold text-[11px] border border-[#D4AF37]">
                  Filtered by Dham
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-stone-600">
              <MapPin className="w-3.5 h-3.5 text-[#7A1B1B]" />
              <span>
                Delivering to <strong>{pincodeCity || "India"}</strong> ({pincode}):{" "}
                <span className="text-emerald-700 font-bold">Dispatch within {deliveryDays || 2} Days</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Main Product Cards Grid Section (With Single-Row Section Title Requirement) */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 border-b border-amber-200/80 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37] mb-2">
              <OmIcon className="w-3.5 h-3.5 text-[#7A1B1B]" />
              <span>Direct Temple Sanctum Offerings • साक्षात मन्दिर भोग</span>
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612] tracking-tight">
                Consecrated Prasad <span className="gold-foil-text font-black">Offerings</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Select your holy tirth offering to receive daily morning Aarti blessings and consecrated relics.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 font-medium">All offerings certified:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
              FSSAI Grade-A Satvik
            </span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF6EE] rounded-3xl border-2 border-dashed border-[#D4AF37] p-8 space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-[#7A1B1B] flex items-center justify-center mx-auto text-2xl font-bold">
              ॐ
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
              No Consecrated Prasad Found
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm">
              We couldn't find any prasad matching your selected search or filters. Please reset your filters to explore all holy offerings.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="btn-gold-luxury text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-md transition cursor-pointer"
            >
              Reset All Filters • सभी प्रसाद देखें
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const dhamPill = getDhamPill(product.destination, product.id);
              const discountPercent = Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              );
              const isAdded = addedProductId === product.id;

              return (
                <article
                  key={product.id}
                  id={`product-${product.id}`}
                  className="gold-bevel-card rounded-3xl overflow-hidden flex flex-col transition-all duration-300 group hover:-translate-y-1.5 scroll-mt-24"
                >
                  {/* Card Visual Header with Public Image */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-900">
                    <img
                      src={product.images[0]}
                      alt={`${product.name} - Consecrated Mandir Prasad`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay for Text Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold border backdrop-blur-md shadow-md ${dhamPill.color}`}>
                        {dhamPill.label}
                      </span>
                      {product.badge && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold bg-[#D4AF37] text-[#480D0D] border border-amber-200 shadow-md">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Bottom Floating Specifications on Image */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                      <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
                        <Scale className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span className="font-bold text-[11px] sm:text-xs">{product.packageWeight}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-500/50 text-emerald-300 text-[11px] sm:text-xs font-bold">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>30-Day Sealed Fresh</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body Information */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 bg-gradient-to-b from-[#FFFDF9] to-[#FAF6EE]">
                    <div className="space-y-2.5">
                      {/* Temple Name */}
                      <div className="flex items-center justify-between gap-2 text-stone-500 text-xs">
                        <span className="font-medium truncate flex items-center gap-1 text-[#7A1B1B]">
                          <MandirIcon className="w-3.5 h-3.5 text-[#7A1B1B] flex-shrink-0" />
                          <span className="truncate">{product.templeName}</span>
                        </span>
                        <div className="flex items-center gap-1 text-amber-600 font-bold flex-shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{product.rating}</span>
                          <span className="text-stone-400 font-normal">({product.reviewCount})</span>
                        </div>
                      </div>

                      {/* Dual-Language Titles */}
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#261612] group-hover:text-[#7A1B1B] transition leading-snug">
                          {product.name}
                        </h3>
                        <p className="font-devanagari text-sm font-bold text-[#7A1B1B] mt-0.5">
                          {product.hindiName}
                        </p>
                      </div>

                      {/* Short Description */}
                      <p className="text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {product.shortDesc}
                      </p>

                      {/* Inclusions Breakdown (Preview of Key Sacred Items) */}
                      <div className="bg-[#FAF2DE] p-2.5 sm:p-3 rounded-2xl border border-[#D4AF37]/40 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#7A1B1B]">
                          <span className="uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Sacred Inclusions:
                          </span>
                          <span className="text-[10px] text-amber-900 bg-amber-200/70 px-1.5 py-0.5 rounded font-semibold">
                            {product.inclusions.length} Consecrated Items
                          </span>
                        </div>
                        <ul className="grid grid-cols-1 gap-1 text-[11px] sm:text-xs text-stone-700">
                          {product.inclusions.slice(0, 3).map((inc, i) => (
                            <li key={i} className="flex items-center gap-1.5 truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                              <span className="truncate font-medium">{inc.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* High-Contrast Pricing Row & Instant Action Button */}
                    <div className="pt-3 border-t border-amber-100/80 space-y-3">
                      {/* Top Row: Dakshina Label + Free Sanctum Delivery Badge */}
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1">
                          सेवा दक्षिणा • Dakshina
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300">
                          Free Sanctum Delivery
                        </span>
                      </div>

                      {/* Price & Savings Row - Perfectly Aligned */}
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                            ₹{product.price}
                          </span>
                          <span className="text-xs sm:text-sm text-stone-400 line-through font-semibold">
                            ₹{product.originalPrice}
                          </span>
                        </div>
                        <span className="text-[11px] font-black text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-lg border border-emerald-300 shadow-xs">
                          Save ₹{product.originalPrice - product.price} ({discountPercent}% OFF)
                        </span>
                      </div>

                      {/* Interactive Actions: Instant One-Click 'Add to Sacred Thali' & Details */}
                      <div className="space-y-2">
                        {/* Primary: Instant Action Add to Thali */}
                        <button
                          type="button"
                          onClick={(e) => handleAddToCart(product, e)}
                          className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                            isAdded
                              ? "bg-emerald-700 text-white shadow-emerald-700/30 ring-2 ring-emerald-500 scale-[1.01]"
                              : "btn-gold-luxury text-white hover:shadow-lg ring-1 ring-[#D4AF37]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-200 animate-bounce" />
                              <span className="font-extrabold tracking-wide">
                                Added to Sacred Thali! • थाली में जोड़ा गया
                              </span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 text-amber-200 flex-shrink-0" />
                              <span className="tracking-wide">
                                Add to Sacred Thali • थाली में जोड़ें
                              </span>
                            </>
                          )}
                        </button>

                        {/* Secondary: View Details Inline Toggle */}
                        <button
                          type="button"
                          onClick={() => toggleInclusions(product.id)}
                          className="w-full py-2.5 px-3 rounded-xl font-bold text-xs bg-white hover:bg-amber-50 text-[#7A1B1B] border-2 border-[#D4AF37]/60 shadow-xs hover:border-[#7A1B1B] transition flex items-center justify-center gap-1.5 cursor-pointer"
                          aria-expanded={expandedProductId === product.id}
                        >
                          {expandedProductId === product.id ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5 text-[#7A1B1B]" />
                              <span>Hide Details & Inclusions • विवरण बंद करें</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5 text-[#7A1B1B]" />
                              <span>View Sanctum Details & Inclusions • विवरण</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Inline Expandable Inclusions Tray (Zero-Modal Architecture) */}
                      {expandedProductId === product.id && (
                        <div className="mt-3 p-4 rounded-2xl bg-[#FAF5EB] border border-[#D4AF37]/70 text-xs text-stone-700 space-y-3 animate-in fade-in duration-200 shadow-inner">
                          <div className="flex items-center justify-between text-[11px] pb-2 border-b border-amber-200">
                            <span className="font-bold text-[#7A1B1B] flex items-center gap-1">
                              <Package className="w-3.5 h-3.5 text-[#E65100]" />
                              Net Weight: {product.packageWeight}
                            </span>
                            <span className="font-semibold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md border border-emerald-300">
                              Shelf Life: {product.shelfLifeDays} Days
                            </span>
                          </div>

                          <div>
                            <p className="font-bold text-[#261612] text-[11px] mb-1.5 font-serif">
                              Consecrated Temple Offerings Included:
                            </p>
                            <ul className="space-y-2">
                              {product.inclusions.map((inc, i) => (
                                <li key={i} className="flex items-start gap-2 text-[11px] text-stone-700 bg-white/70 p-2 rounded-xl border border-amber-100">
                                  <span className="text-[#E65100] font-bold text-xs leading-none mt-0.5">ॐ</span>
                                  <div>
                                    <strong className="text-stone-900 block">{inc.title}</strong>
                                    <span className="text-stone-600 text-[10px]">{inc.desc}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {product.spiritualSignificance && (
                            <div className="p-2.5 rounded-xl bg-amber-100/60 border border-amber-200/80 text-[11px] text-[#4A0E0E]">
                              <p className="font-bold mb-0.5">Spiritual Significance:</p>
                              <p className="text-[10px] leading-relaxed text-stone-700">{product.spiritualSignificance}</p>
                            </div>
                          )}

                          <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1 border-t border-amber-200/60">
                            <span>Sourced directly from temple archakas</span>
                            <span className="font-semibold text-emerald-800">FSSAI Certified</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 7. Dedicated Elder Assistance & Direct Telephone/WhatsApp Ordering Strip */}
      <section className="bg-gradient-to-r from-[#5C1010] via-[#7A1B1B] to-[#5C1010] text-amber-100 py-8 px-4 sm:px-6 lg:px-8 border-t-2 border-b-2 border-[#D4AF37]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border-2 border-[#D4AF37] flex items-center justify-center flex-shrink-0 text-[#D4AF37]">
              <PhoneCall className="w-7 h-7 text-[#FFB300] animate-pulse" />
            </div>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 text-[11px] font-bold">
                Elder-Friendly Support • वरिष्ठ नागरिक सहायता
              </span>
              <h3 className="font-serif text-lg sm:text-2xl font-bold text-white">
                Difficulty Ordering Online? Call or WhatsApp Our Sevaks
              </h3>
              <p className="text-xs sm:text-sm text-amber-200/90 max-w-2xl leading-relaxed">
                Indian elders can directly connect with our temple sevaks. We will record your family Gotra, preferred prasad box, and doorstep delivery address with zero online payment complexity.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <a
              href="tel:18008898332"
              className="btn-gold-luxury text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap cursor-pointer hover:scale-105 transition"
            >
              <PhoneCall className="w-4 h-4 text-amber-200" />
              <span>Toll-Free: 1800-889-VEDA</span>
            </a>
            <a
              href="https://wa.me/919876543210?text=Pranam%20Sevaks%2C%20I%20would%20like%20to%20order%20sacred%20temple%20prasad."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg border border-emerald-400 flex items-center gap-2 whitespace-nowrap cursor-pointer hover:scale-105 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-100" />
              <span>WhatsApp Seva Helpline</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. Purity, Vedic Sanctity & Packaging Promise Banner */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EB] to-[#FFFDF9] text-[#261612] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/40 relative overflow-hidden">
        {/* Subtle Warm Glow Watermark */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-8 sm:space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37]/50">
              <ShieldCheck className="w-4 h-4 text-[#8B0000]" />
              <span>Vedic Sanctity & Purity Standards • परम शुचिता</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612]">
              The Sacred <span className="gold-foil-text font-black">Purity & Packaging</span> Promise
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Every offering follows rigid Shastric protocols of Satvik preparation, daily temple sanctum aarti consecration, and medical-grade food safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Pillar 1 */}
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-xl">
                🥛
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#8B0000]">
                100% Desi Cow Ghee
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Cooked strictly in pure bilona A2 cow ghee. Zero vegetable oil, dalda, palm oil, or artificial adulterants.
              </p>
              <span className="text-[11px] font-devanagari text-[#8B0000] block font-semibold">
                शुद्ध देशी गाय का बिलोना घी
              </span>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-xl">
                🍃
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#8B0000]">
                30-Day Sealed Fresh
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Hospital-grade multi-layer hermetic vacuum sealing preserves freshness and natural aroma for 30 days without chemicals.
              </p>
              <span className="text-[11px] font-devanagari text-[#8B0000] block font-semibold">
                रासायनिक परिरक्षकों से पूर्णतः मुक्त
              </span>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-xl">
                🪔
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#8B0000]">
                Daily Sanctum Aarti Dispatch
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Consecrated directly at dawn Mangala and Rajbhog Aartis by authorized temple archakas before express same-day dispatch.
              </p>
              <span className="text-[11px] font-devanagari text-[#8B0000] block font-semibold">
                नित्य मंगला आरती में सिद्ध प्रसाद
              </span>
            </div>

            {/* Pillar 4 */}
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center text-xl">
                🎁
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#8B0000]">
                Royal Gold Presentation Box
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Presented in sacred gold-embossed presentation boxes with tamper-evident seal, energized Gangajal, and Raksha Sutra.
              </p>
              <span className="text-[11px] font-devanagari text-[#8B0000] block font-semibold">
                स्वर्ण-अंकित पावन भेंट पेटी
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Dedicated Devotee Reviews Section */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-200/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37]">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Devotee Experiences • भक्तों के पावन अनुभव</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
              Blessed Devotee <span className="gold-foil-text font-black">Reviews</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm max-w-xl leading-relaxed">
              Real testimonials from blessed families across India who received authentic consecrated temple Mahaprasad at their doorstep.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF4E6] p-3 rounded-2xl border border-[#D4AF37]/60 shadow-xs">
            <div className="text-center pr-3 border-r border-[#D4AF37]/50">
              <span className="text-2xl sm:text-3xl font-black text-[#7A1B1B]">4.97</span>
              <div className="flex items-center gap-0.5 text-amber-500 text-xs justify-center">
                {"★".repeat(5)}
              </div>
            </div>
            <div className="text-xs text-stone-700 leading-tight">
              <strong className="block text-sm font-bold text-[#261612]">8,450+ Devotees</strong>
              <span>100% Verified Temple Orders</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRASAD_REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border-2 border-[#D4AF37]/40 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500 text-sm">
                    {"★".repeat(review.rating)}
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium">{review.date}</span>
                </div>

                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 space-y-1">
                <p className="font-bold text-xs sm:text-sm text-[#261612]">{review.name}</p>
                <p className="text-[11px] text-stone-500">{review.location}</p>
                <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  <span>{review.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Prasad FAQs Accordion Section */}
      <section className="bg-[#FAF6EE] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/40">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#7A1B1B] text-xs font-bold border border-[#D4AF37]">
              <span>Frequently Asked Questions • सामान्य जिज्ञासा</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
              Prasad Ordering & Purity FAQs
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm max-w-xl mx-auto">
              Clear answers regarding temple consecration, packaging shelf-life, and courier tracking.
            </p>
          </div>

          <div className="space-y-3">
            {PRASAD_FAQS.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border-2 border-[#D4AF37]/40 overflow-hidden shadow-xs transition"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-amber-50/50 transition"
                  >
                    <div className="space-y-1">
                      <p className="text-sm sm:text-base font-bold text-[#261612]">
                        {faq.q}
                      </p>
                      <p className="text-xs sm:text-sm font-devanagari text-[#7A1B1B] font-semibold">
                        {faq.hindiQ}
                      </p>
                    </div>
                    <div className="p-1 rounded-full bg-amber-100 text-[#7A1B1B] flex-shrink-0 mt-0.5">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-stone-600 text-xs sm:text-sm leading-relaxed border-t border-amber-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Devotee Helpline Card */}
          <div className="bg-gradient-to-r from-[#7A1B1B] to-[#5C1010] text-amber-100 p-5 sm:p-6 rounded-3xl border-2 border-[#D4AF37] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-serif text-base sm:text-lg font-bold text-white">
                Need Help or Elder Ordering Assistance?
              </h4>
              <p className="text-xs text-amber-200/80">
                Our Sevaks are available daily from 06:00 AM to 10:00 PM for phone and WhatsApp assistance.
              </p>
            </div>
            <a
              href="tel:18008898332"
              className="btn-gold-luxury text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Call Toll-Free: 1800-889-VEDA</span>
            </a>
          </div>
        </div>
      </section>

      {/* Global Vedic Footer */}
      <VedicFooter />

      {/* Interactive Drawers */}
      <CartDrawer />
    </main>
  );
}
