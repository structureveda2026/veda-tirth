"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import TrackOrderModal from "@/components/TrackOrderModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import PujaBookingModal from "@/components/PujaBookingModal";
import { useCart } from "@/context/CartContext";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";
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
      "description": "Authentic temple prasad from Kashi Vishwanath, Ayodhya Ram Mandir, and Vrindavan Banke Bihari with Gangajal & Raksha Sutra.",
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
            "text": "Yes, our interface is engineered with high-contrast dual Hindi-English labels, large buttons, and dedicated phone/WhatsApp ordering assistance for Indian elders."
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
    label: "Radha Vallabh Ji",
    hindiLabel: "श्री राधा वल्लभ",
    icon: DiyaIcon,
    count: PRASAD_PRODUCTS.filter((p) => p.id === "vrindavan-radha-vallabh-peda").length,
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
    q: "How does the prasad stay fresh without artificial preservatives?",
    hindiQ: "बिना किसी केमिकल या परिरक्षक के प्रसाद 30 दिनों तक ताजा कैसे रहता है?",
    a: "We use hospital-grade multi-layer oxygen-barrier vacuum sealing technology inside food-safe golden presentation boxes. Prepared strictly with 100% pure desi cow bilona ghee and natural khoya, the prasad retains sanctum freshness and authentic aroma for up to 30 days naturally.",
  },
  {
    q: "What sacred items are included in every Prasad Box?",
    hindiQ: "प्रत्येक प्रसाद डिब्बे में कौन-कौन सी पावन वस्तुएं प्राप्त होती हैं?",
    a: "Alongside the consecrated temple sweets, every box includes: (1) Certified 50ml sealed vial of Holy Gangajal or Sarayu/Yamuna Jal, (2) Sanctified Bhasma, Sindoor, or Radha Rani Chandan, (3) Energized Raksha Sutra (Kalava), and (4) Sacred deity token/Charan Paduka for your home altar.",
  },
  {
    q: "How does delivery work for remote towns and villages across India?",
    hindiQ: "भारत के छोटे शहरों और गांवों में डिलीवरी कैसे की जाती है?",
    a: "We partner with Bluedart Air Express and India Speed Post to service all 19,000+ PIN codes across India. Orders dispatched from holy dhams reach metropolitan cities in 2-3 days and tier-2/3 towns in 3-4 days with end-to-end live WhatsApp SMS tracking.",
  },
  {
    q: "Can non-technical Indian elders easily order by phone or WhatsApp?",
    hindiQ: "क्या बुजुर्ग या फोन से अपरिचित श्रद्धालु फोन/व्हाट्सएप द्वारा ऑर्डर कर सकते हैं?",
    a: "Absolutely! Devotees and elders can call or WhatsApp our dedicated Seva Helpline (+91 98765 43210). Our sevaks will record your family Gotra, preferred temple prasad, and address directly without requiring online payments.",
  },
  {
    q: "Can this prasad be used for Graha Pravesh, Annaprashan, or Festivals?",
    hindiQ: "क्या यह प्रसाद गृह प्रवेश, जन्मदिन अथवा मांगलिक अवसरों के लिए मंगा सकते हैं?",
    a: "Yes! Many devotees order our consecrated hampers for family festivals (Diwali, Janmashtami, Shivratri, Ram Navami), elder birthdays, Griha Pravesh, and corporate gifting. Custom Gotra blessing cards are included free of charge.",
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
  const { addToCart, setSelectedProductForDetail, pincode, pincodeCity, deliveryDays } = useCart();

  // Filter States
  const [activeDhamTab, setActiveDhamTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSweetType, setSelectedSweetType] = useState<string>("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Visual Animation & Feedback States
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);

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
    setTimeout(() => {
      setAddedProductId(null);
    }, 1800);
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

      {/* 1. Auspicious Top Sacred Mantra Ribbon */}
      <div className="bg-gradient-to-r from-[#4A0E0E] via-[#651515] to-[#4A0E0E] text-amber-200 border-b border-[#D4AF37]/40 py-2 px-4 shadow-inner">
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

          {/* Live Delivery Dispatch Pill */}
          <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/40 border border-[#D4AF37]/50 text-[11px] font-semibold text-amber-100">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Daily Sanctum Dispatch Active Across India</span>
          </div>
        </div>
      </div>

      {/* 2. Royal Page Hero Header Section */}
      <section className="relative bg-royal-maroon text-white pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#D4AF37] overflow-hidden">
        {/* Subtle Decorative Golden Mandala Watermark */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-6">
          {/* Auspicious Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/30 to-amber-500/20 text-amber-200 text-xs sm:text-sm font-extrabold uppercase tracking-widest border border-[#D4AF37] shadow-lg">
              <Flame className="w-4 h-4 text-[#FFB300]" />
              <span>100% Consecrated Temple Prasadam • सिद्ध महाप्रसाद</span>
              <OmIcon className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-xs font-bold">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>FSSAI Grade-A Satvik</span>
            </div>
          </div>

          {/* Majestic Dual Heading */}
          <div className="text-center max-w-4xl mx-auto space-y-3">
            <p className="font-devanagari text-lg sm:text-2xl font-bold text-amber-300 tracking-wide">
              ॥ घर बैठे प्राप्त करें समस्त पावन धामों का नित्य आरती सिद्ध महाप्रसाद ॥
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Sacred Temple <span className="gold-foil-text font-black">Prasad Catalog</span>
            </h1>
            <p className="text-stone-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto font-medium">
              Sanctified directly at the sanctum sanctorum of India's holiest dhams. Prepared strictly with{" "}
              <strong className="text-amber-200">100% Pure Desi Cow Ghee</strong>, vacuum-sealed in gold-embossed
              boxes with sealed <strong className="text-amber-200">Holy Gangajal</strong> and sacred{" "}
              <strong className="text-amber-200">Raksha Sutra</strong>.
            </p>
          </div>

          {/* 4 Royal Assurance Pillars Header Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-4xl mx-auto pt-4">
            <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-[#D4AF37]/40 text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-[#D4AF37] text-amber-300 flex items-center justify-center mx-auto text-xs font-bold">
                ॐ
              </div>
              <p className="text-xs sm:text-sm font-bold text-amber-200">100% Pure Cow Ghee</p>
              <p className="text-[10px] sm:text-[11px] text-amber-100/70 font-devanagari">शुद्ध देसी गाय का घी</p>
            </div>

            <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-[#D4AF37]/40 text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-[#D4AF37] text-amber-300 flex items-center justify-center mx-auto text-xs font-bold">
                <Clock className="w-4 h-4 text-amber-300" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-amber-200">30-Day Freshness</p>
              <p className="text-[10px] sm:text-[11px] text-amber-100/70 font-devanagari">निर्वात सीलबंद गारंटी</p>
            </div>

            <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-[#D4AF37]/40 text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-[#D4AF37] text-amber-300 flex items-center justify-center mx-auto text-xs font-bold">
                <Droplets className="w-4 h-4 text-amber-300" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-amber-200">Gangajal & Kalava</p>
              <p className="text-[10px] sm:text-[11px] text-amber-100/70 font-devanagari">पवित्र जल एवं रक्षा सूत्र</p>
            </div>

            <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-[#D4AF37]/40 text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-[#D4AF37] text-amber-300 flex items-center justify-center mx-auto text-xs font-bold">
                <Truck className="w-4 h-4 text-amber-300" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-amber-200">Express Delivery</p>
              <p className="text-[10px] sm:text-[11px] text-amber-100/70 font-devanagari">19,000+ पिनकोड कवरेज</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dham Switcher Tabs Navigation */}
      <section className="sticky top-[68px] z-40 bg-[#FAF4E6]/95 backdrop-blur-md border-b-2 border-[#D4AF37]/60 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5">
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-bold text-stone-600 uppercase tracking-wider hidden lg:inline-flex items-center gap-1 mr-1">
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
                        : "bg-white text-stone-700 hover:text-[#7A1B1B] hover:bg-amber-50/80 border-stone-200"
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
                          : "bg-stone-100 text-stone-600"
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

      {/* 4. Commercial-Grade Search, Filters & Sorting Bar */}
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs font-bold p-1"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Sweet Category Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D4AF37]/50 shadow-xs">
                <span className="text-[11px] font-bold text-stone-500 pl-2 pr-1 hidden sm:inline">Type:</span>
                <select
                  value={selectedSweetType}
                  onChange={(e) => setSelectedSweetType(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Sweets & Offerings (समस्त प्रकार)</option>
                  <option value="laddoo">Desi Ghee Laddoos (देसी घी लड्डू)</option>
                  <option value="peda">Traditional Peda (पारंपरिक पेड़ा)</option>
                  <option value="bhog">Chhappan Bhog (छप्पन भोग)</option>
                  <option value="akshat">Sacred Akshat & Coins (अक्षत एवं सिक्के)</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D4AF37]/50 shadow-xs">
                <span className="text-[11px] font-bold text-stone-500 pl-2 pr-1 hidden sm:inline">Dakshina:</span>
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Prices (समस्त दक्षिणा)</option>
                  <option value="under-500">Under ₹500 (₹500 से कम)</option>
                  <option value="501-550">₹501 to ₹550</option>
                  <option value="above-550">Above ₹550 (₹550 से अधिक)</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D4AF37]/50 shadow-xs">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A1B1B] ml-2" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-stone-800 pr-3 py-1.5 focus:outline-none cursor-pointer"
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
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-[#7A1B1B] bg-red-50 hover:bg-red-100 border border-red-200 transition cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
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

      {/* 5. Main Product Cards Grid Section */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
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
              className="btn-gold-luxury text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-md transition"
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
                  className="gold-bevel-card rounded-3xl overflow-hidden flex flex-col transition-all duration-300 group hover:-translate-y-1.5"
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
                        <h2 className="font-serif text-lg sm:text-xl font-bold text-[#261612] group-hover:text-[#7A1B1B] transition leading-snug">
                          {product.name}
                        </h2>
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

                    {/* Pricing, Purity Tag & Action Buttons */}
                    <div className="pt-3 border-t border-amber-200/80 space-y-3">
                      {/* Pricing Row */}
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                            Dakshina • सेवा दक्षिणा
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-black text-[#7A1B1B]">
                              ₹{product.price}
                            </span>
                            <span className="text-xs sm:text-sm text-stone-400 line-through font-medium">
                              ₹{product.originalPrice}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] sm:text-xs font-bold border border-emerald-300">
                              {discountPercent}% OFF
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            Zero Hidden Charges
                          </span>
                        </div>
                      </div>

                      {/* Interactive Actions: Add to Sacred Thali & View Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {/* Primary: Add to Thali Button */}
                        <button
                          type="button"
                          onClick={(e) => handleAddToCart(product, e)}
                          className={`w-full py-2.5 sm:py-3 px-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
                            isAdded
                              ? "bg-emerald-700 text-white shadow-emerald-700/30 ring-2 ring-emerald-500"
                              : "btn-gold-luxury text-white hover:shadow-lg ring-1 ring-[#D4AF37]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4 text-emerald-200 animate-bounce" />
                              <span>Thali Added! • जोड़ा गया</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 text-amber-200 flex-shrink-0" />
                              <span>Add to Sacred Thali</span>
                            </>
                          )}
                        </button>

                        {/* Secondary: View Details */}
                        <button
                          type="button"
                          onClick={() => setSelectedProductForDetail(product)}
                          className="w-full py-2.5 sm:py-3 px-3 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-amber-50 text-[#7A1B1B] border-2 border-[#D4AF37]/70 shadow-xs hover:border-[#7A1B1B] transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#7A1B1B]" />
                          <span>Sanctum Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. Purity, Vedic Sanctity & Packaging Promise Banner */}
      <section className="bg-gradient-to-b from-[#2D0A0A] via-[#3E0E0E] to-[#2D0A0A] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t-2 border-b-2 border-[#D4AF37] relative overflow-hidden">
        {/* Subtle Diya Glow Watermark */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-[#D4AF37]/60">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Vedic Sanctity & Purity Standards • परम शुचिता</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              The Sacred <span className="gold-foil-text font-black">Purity & Packaging</span> Promise
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Every offering follows rigid Shastric protocols of Satvik preparation, daily temple sanctum aarti consecration, and medical-grade food safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Pillar 1 */}
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xl">
                🥛
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-amber-200">
                100% Desi Cow Ghee
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Cooked strictly in pure bilona A2 cow ghee. Zero vegetable oil, dalda, palm oil, or artificial adulterants.
              </p>
              <span className="text-[11px] font-devanagari text-amber-300/80 block font-semibold">
                शुद्ध देशी गाय का बिलोना घी
              </span>
            </div>

            {/* Pillar 2 */}
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xl">
                🍃
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-amber-200">
                Zero Preservatives
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Hospital-grade multi-layer hermetic vacuum sealing preserves freshness and natural aroma for 30 days without chemicals.
              </p>
              <span className="text-[11px] font-devanagari text-amber-300/80 block font-semibold">
                रासायनिक परिरक्षकों से पूर्णतः मुक्त
              </span>
            </div>

            {/* Pillar 3 */}
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xl">
                🪔
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-amber-200">
                Daily Sanctum Aarti Dispatch
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Consecrated directly at dawn Mangala and Rajbhog Aartis by authorized temple archakas before express same-day dispatch.
              </p>
              <span className="text-[11px] font-devanagari text-amber-300/80 block font-semibold">
                नित्य मंगला आरती में सिद्ध प्रसाद
              </span>
            </div>

            {/* Pillar 4 */}
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3 hover:border-[#D4AF37] transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xl">
                🎁
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-amber-200">
                Royal Gold Presentation Box
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Presented in sacred gold-embossed presentation boxes with tamper-evident seal, energized Gangajal, and Raksha Sutra.
              </p>
              <span className="text-[11px] font-devanagari text-amber-300/80 block font-semibold">
                स्वर्ण-अंकित पावन भेंट पेटी
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dedicated Devotee Reviews Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-200/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37]">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Devotee Experiences • भक्तों के पावन अनुभव</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#261612]">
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

      {/* 8. Prasad FAQs Accordion Section */}
      <section className="bg-[#FAF6EE] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/40">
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
              href="tel:+919876543210"
              className="btn-gold-luxury text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Call Seva Helpline: +91 98765 43210</span>
            </a>
          </div>
        </div>
      </section>

      {/* Global Vedic Footer */}
      <VedicFooter />

      {/* Interactive Modals & Drawers */}
      <CartDrawer />
      <CheckoutModal />
      <TrackOrderModal />
      <ProductDetailModal />
      <PujaBookingModal />
    </main>
  );
}
