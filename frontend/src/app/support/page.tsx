"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  Flame,
  ArrowRight,
  ExternalLink,
  Globe,
  Award,
  Heart,
  HelpCircle,
  Send,
  FileText,
  RefreshCw,
  AlertCircle,
  Video,
  UserCheck,
  Building2,
  Calendar,
  Languages,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  OmIcon,
  MandirIcon,
  TempleBellIcon,
  ShankhIcon,
} from "@/components/icons/VedicIcons";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";

// ============================================================================
// DATA STRUCTURES & DEFINITIONS
// ============================================================================

interface TempleOffice {
  id: string;
  tirthName: string;
  hindiName: string;
  deity: string;
  mantra: string;
  address: string;
  pincode: string;
  inCharge: string;
  inChargeTitle: string;
  phone: string;
  officeHours: string;
  aartiTimings: string;
  sanctumSpecialty: string;
  landmarks: string;
  icon: React.ReactNode;
  accentColor: string;
}

const TEMPLE_OFFICES: TempleOffice[] = [
  {
    id: "varanasi",
    tirthName: "Shri Kashi Vishwanath Dham Seva Kendra",
    hindiName: "श्री काशी विश्वनाथ धाम सेवा केंद्र • वाराणसी",
    deity: "Mahadev Lord Shiva",
    mantra: "॥ ॐ नमः शिवाय • हर हर महादेव ॥",
    address: "Near Gate No. 4, Shri Kashi Vishwanath Corridor, Dashashwamedh Ward, Varanasi",
    pincode: "221001",
    inCharge: "Acharya Ramendra Nath Tripathi",
    inChargeTitle: "Pradhan Mandir Seva Coordinator & Vedic Archaka",
    phone: "+91 98765 43211",
    officeHours: "05:00 AM – 10:00 PM IST (Mangala to Shayan Aarti, All 7 Days)",
    aartiTimings: "Mangala Aarti: 03:00 AM | Bhog: 11:30 AM | Sandhya: 07:00 PM | Shayan: 10:30 PM",
    sanctumSpecialty:
      "Daily Bhasma Aarti consecration, authentic Dashashwamedh Ghat Gangajal crystal collection, Banarasi Pure Desi Ghee Lal Peda inspection & packaging.",
    landmarks: "Opposite Shri Annapurna Temple, 2-minute walk from Dashashwamedh Ghat entrance.",
    icon: <TrishulIcon className="w-5 h-5 text-amber-300" />,
    accentColor: "from-[#C62828] via-[#111111] to-[#3D0C0C]",
  },
  {
    id: "ayodhya",
    tirthName: "Ayodhya Ram Janmabhoomi Seva Karyalay",
    hindiName: "श्री राम जन्मभूमि तीर्थ सेवा कार्यालय • अयोध्या धाम",
    deity: "Maryada Purushottam Prabhu Shri Ram Lalla",
    mantra: "॥ मंगल भवन अमंगल हारी • जय सिया राम ॥",
    address: "Ram Janmabhoomi Path, Near Sugriva Qila, Ranopali, Ayodhya Dham",
    pincode: "224123",
    inCharge: "Pandit Vishwambhar Das",
    inChargeTitle: "Ayodhya Dham Seva Incharge & Gotra Sankalp Custodian",
    phone: "+91 98765 43212",
    officeHours: "06:00 AM – 09:30 PM IST (Shringaar Aarti to Sandhya Aarti)",
    aartiTimings: "Shringaar Aarti: 06:30 AM | Bhog: 12:00 PM | Sandhya: 07:30 PM | Shayan: 09:30 PM",
    sanctumSpecialty:
      "Consecration at Ram Janmabhoomi sanctum, sacred Sarayu Jal bottling, Hanuman Garhi Sindoor Seva, Satvik Besan Ladoo dispatch within 3 hours of Bhog.",
    landmarks: "Main Ram Path Promenade, Adjacent to Sugriva Fort Complex.",
    icon: <BowArrowIcon className="w-5 h-5 text-amber-300" />,
    accentColor: "from-[#BF360C] via-[#C62828] to-[#111111]",
  },
  {
    id: "vrindavan",
    tirthName: "Vrindavan Banke Bihari Seva Niketan",
    hindiName: "श्री बांके बिहारी मंदिर सेवा निकेतन • वृन्दावन",
    deity: "Thakur Shri Banke Bihari Ji Maharaj",
    mantra: "॥ राधे राधे • श्री बांके बिहारी लाल की जय ॥",
    address: "Banke Bihari Mandir Marg, Near Raman Reti, Vrindavan, Mathura District",
    pincode: "281121",
    inCharge: "Goswami Shyam Bihari Maharaj",
    inChargeTitle: "Vrindavan Dham Seva Adhyaksha & Prasad Supervisor",
    phone: "+91 98765 43213",
    officeHours: "06:30 AM – 09:00 PM IST (Morning Shringaar to Shayan Darshan)",
    aartiTimings: "Shringaar Darshan: 07:45 AM | Rajbhog: 12:00 PM | Utthapan: 05:30 PM | Shayan: 09:30 PM",
    sanctumSpecialty:
      "Gir Cow A2 Desi Ghee Mathura Peda, energized Braj Raj holy soil, sacred Tulsi Mala consecration, and Yamuna Jal blessings.",
    landmarks: "200 meters from Mandir Gate No. 2, near Radha Vallabh Chowk.",
    icon: <PeacockFeatherIcon className="w-5 h-5 text-amber-300" />,
    accentColor: "from-[#166534] via-[#0F5132] to-[#0B3B24]",
  },
];

interface FAQItem {
  id: string;
  category: "prasad" | "puja" | "shipping" | "policy";
  question: string;
  hindiQuestion: string;
  answer: string;
  highlight: string;
  tag: string;
}

const FAQS: FAQItem[] = [
  // Category 1: Sacred Prasad & Freshness
  {
    id: "faq-shelf-life",
    category: "prasad",
    question: "What is the shelf-life of the consecrated Mahaprasad sweets, and how is freshness maintained?",
    hindiQuestion: "महाप्रसाद की शेल्फ-लाइफ कितनी है और यह बिना किसी रसायन के कैसे ताजा रहता है?",
    answer:
      "Our temple prasad sweets are prepared strictly with 100% pure satvik A2 Gir Cow Desi Ghee and traditional sulfur-free khand. Sweets are immediately packaged inside food-grade multi-layer hermetic pouches with pharmaceutical-grade oxygen absorbers. This natural preservation maintains sanctum freshness, aroma, and crisp texture for up to 30 days without a single artificial preservative or chemical additive. An auspicious date seal confirms the exact morning Aarti of consecration.",
    highlight: "30-Day Freshness Guarantee • Hermetically Vacuum-Sealed with Zero Chemicals",
    tag: "Shelf Life & Packaging",
  },
  {
    id: "faq-ghee-purity",
    category: "prasad",
    question: "How can devotees be certain about the 100% purity of Cow Ghee and satvik ingredients?",
    hindiQuestion: "गाय के शुद्ध देसी घी और सात्विक शुद्धता का क्या प्रमाण है?",
    answer:
      "Every single batch of prasad prepared for Kashi Vishwanath, Ayodhya Ram Mandir, and Vrindavan is audited under strict Vedic Satvik kitchen protocols. We source pure Desi Ghee exclusively from indigenous Gir and Sahiwal cow gaushalas managed by traditional temple trusts. Offerings are 100% vegetarian, free from white refined sugar, artificial colorings, or animal fat derivatives. Devotees receive a certified Satvik Purity Guarantee card inside every tamper-proof hamper.",
    highlight: "Pure A2 Gaushala Desi Ghee • Lab-Verified & Temple Trust Certified",
    tag: "Pure Cow Ghee",
  },
  {
    id: "faq-delivery-timelines",
    category: "prasad",
    question: "What are the exact delivery timelines across India, especially for small towns and rural pincodes?",
    hindiQuestion: "भारत के प्रमुख शहरों एवं ग्रामीण पिनकोडों तक डिलीवरी में कितना समय लगता है?",
    answer:
      "Metro & Tier-1 cities (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai, Pune) typically receive delivery within 24 to 48 hours of consecration via Bluedart Air Express. Tier-2 and Tier-3 cities receive delivery within 2 to 4 business days. For remote pilgrimage circuits and rural pincodes across all 28 Indian States, we partner with India Speed Post with end-to-end SMS & WhatsApp GPS dispatch updates. Live tracking is dispatched the moment your package leaves the temple packaging facility.",
    highlight: "24-48 Hours Metro Delivery • 100% All-India Pincode Coverage",
    tag: "Delivery Speed",
  },
  {
    id: "faq-sacred-inclusions",
    category: "prasad",
    question: "What sacred items are included alongside the prasad in every holy hamper?",
    hindiQuestion: "प्रसाद के साथ हर डिब्बे में और कौन-कौन सी पावन वस्तुएं प्राप्त होती हैं?",
    answer:
      "Along with the consecrated sweets (e.g. Kashi Lal Peda, Ayodhya Besan Ladoo, or Vrindavan Peda), every hamper is accompanied by: (1) A sealed 50ml crystal vial of authentic Dashashwamedh Gangajal or Sarayu Jal, (2) Temple-energized Raksha Sutra / Kalava tied during morning aarti, (3) Blessed Bhasma or Chandan tilak, (4) A laminated sanctum darshan blessing card, and (5) A personalized Gotra Sankalp certificate blessed by the Head Pandit.",
    highlight: "Complete Home Puja Kit Included: Gangajal, Kalava, Chandan & Blessings Token",
    tag: "Sacred Inclusions",
  },

  // Category 2: Online Puja & Gotra Recitation
  {
    id: "faq-video-darshan",
    category: "puja",
    question: "How do I receive the puja video darshan, and can our family participate live?",
    hindiQuestion: "पूजा का वीडियो दर्शन कैसे प्राप्त होगा, क्या हम लाइव जुड़ सकते हैं?",
    answer:
      "Devotees can choose between two modes: (1) Live Video Call via WhatsApp / Google Meet during the ritual, where the pandit connects directly to your home altar, or (2) Full HD 1080p Recorded Darshan delivered to your registered WhatsApp and email within 3 to 6 hours of ritual completion. The video clearly captures the temple altar, the burning sacrificial fire (Havan), the deity's Shringaar, and your personalized sankalp recitation.",
    highlight: "Live WhatsApp Video Darshan or Private 1080p HD Recording Dispatched Within 6 Hours",
    tag: "Live Video Darshan",
  },
  {
    id: "faq-gotra-recitation",
    category: "puja",
    question: "How can I verify that my family Gotra, Nakshatra, and names were properly recited in the Sankalp?",
    hindiQuestion: "गोत्र, नक्षत्र एवं परिजनों के नामों का उच्चारण मन्त्रों में हुआ, इसका क्या प्रमाण है?",
    answer:
      "VedaTirth maintains an auditable Vedic Sankalp protocol. Before beginning the Archana or Homa, our Head Archaka speaks directly into the microphone, clearly pronouncing your family lineage (e.g., 'Shri Kashyap Gotrotpanna...'), the names of all included family members, your residential city, and your specific prayer objective (Arogya, Vivah, Karobar, or Santaan Prapti). In the video proof, this Sankalp segment is recorded with crisp high-definition audio so your entire family can listen and meditate.",
    highlight: "Audible High-Definition Voice Recording of Family Names & Gotra Recited by Head Acharya",
    tag: "Gotra Recitation Proof",
  },
  {
    id: "faq-dakshina-policy",
    category: "puja",
    question: "Are there any hidden costs, or do I need to pay extra Dakshina to the temple priests?",
    hindiQuestion: "क्या पंडित जी को अलग से दक्षिणा देनी होगी या कोई अतिरिक्त शुल्क है?",
    answer:
      "Absolutely not. VedaTirth adheres to a strict Zero Hidden Dakshina policy. The booking dakshina shown on the platform covers the complete sacred samagri, desi cow ghee for havan, temple trust registration fees, archaka honorarium, express courier packing, and doorstep delivery. You will NEVER be contacted or pressured for additional tipping or pandit dakshina. Furthermore, a portion of every booking is contributed directly to the Sri Gaushala Seva Fund.",
    highlight: "Transparent All-Inclusive Dakshina • Zero Demands for Extra Tips or Charges",
    tag: "Priest Dakshina",
  },
  {
    id: "faq-elder-gotra-help",
    category: "puja",
    question: "I am an elder or do not know my Gotra or Nakshatra. Can I still book a puja?",
    hindiQuestion: "यदि मुझे अपना गोत्र या नक्षत्र नहीं पता है, तो क्या मैं पूजा करा सकता हूँ?",
    answer:
      "Yes, absolutely. According to the ancient Dharmashastras and Parashara Smriti, if a devotee's biological Gotra is unknown or forgotten, the ritual is consecrated under 'Kashyap Gotra' (अज्ञाते काश्यपो गोत्रः), as Sage Kashyap is reverenced as the universal progenitor of humanity. You can also simply select 'Do Not Know' on our booking form or call our Toll-Free helpline; our Acharyas will happily guide you through astrological nakshatra lookup based on birth date or janma rashi.",
    highlight: "Shastric Kashyap Gotra Sankalp for Unknown Lineages • Free Acharya Phone Guidance",
    tag: "Elder Devotee Support",
  },

  // Category 3: International Shipments & Customs
  {
    id: "faq-international-shipping",
    category: "shipping",
    question: "Do you ship sanctified temple prasad to the USA, UK, Canada, Australia, and UAE?",
    hindiQuestion: "क्या आप अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया और खाड़ी देशों में प्रसाद भेजते हैं?",
    answer:
      "Yes! VedaTirth ships consecrated Mahaprasad to over 38 countries across North America, Europe, the Middle East, and Asia-Pacific via DHL Express and FedEx International Priority. Sweets are vacuum-sealed inside FDA-compliant containers accompanied by official Phytosanitary and Satvik food safety documentation. Delivery to the USA, UK, and UAE typically takes 4 to 6 business days from the date of sanctum consecration.",
    highlight: "Express International Delivery to 38+ Countries via DHL Express & FedEx Priority",
    tag: "International Shipments",
  },
  {
    id: "faq-customs-regulations",
    category: "shipping",
    question: "How are international customs inspections and agricultural food clearances managed?",
    hindiQuestion: "विदेशी सीमा शुल्क (कस्टम्स) और खाद्य सुरक्षा नियमों का पालन कैसे किया जाता है?",
    answer:
      "All international hampers are packaged in certified export-grade facilities. The parcels are clearly labelled with comprehensive ingredient declarations, HSN codes, and official non-perishable confectionery clearance.gangajal crystal vials are double-sealed in leak-proof acrylic casings. Parcels clear customs smoothly without devotee intervention.",
    highlight: "Customs-Cleared Export Packaging • Certified Vegetarian & Food-Safe Compliant",
    tag: "Customs & Clearance",
  },

  // Category 4: Orders, Cancellations & Sanctity Guarantee
  {
    id: "faq-cancellation-policy",
    category: "policy",
    question: "Can I cancel or reschedule my online puja or prasad booking?",
    hindiQuestion: "क्या पूजा की तिथि बदली जा सकती है या बुकिंग रद्द की जा सकती है?",
    answer:
      "For Online Pujas, you can reschedule the auspicious date or update family member details free of charge up to 24 hours prior to the scheduled puja muhurat by messaging our WhatsApp helpline. For Consecrated Prasad deliveries, orders can be modified or cancelled prior to morning Aarti dispatch (08:00 AM IST). Once the prasad is offered at the deity's lotus feet, it is considered sanctified and dispatched immediately; hence cancellations post-consecration cannot be honored due to ritual sanctity.",
    highlight: "Free Date Rescheduling Up to 24 Hours Before Puja • Instant WhatsApp Assistance",
    tag: "Cancellation & Rescheduling",
  },
  {
    id: "faq-damage-guarantee",
    category: "policy",
    question: "What is your Sanctity & Damage Guarantee if the holy package is delayed or outer seal is broken?",
    hindiQuestion: "यदि पार्सल रास्ते में क्षतिग्रस्त हो जाए या सील टूटी मिले तो क्या होगा?",
    answer:
      "We treat every holy parcel with utmost divine reverence. If your package arrives with a compromised tamper-evident seal, transit box damage, or if delivery is unusually delayed, simply send a photo to our WhatsApp Devotee Helpline (+91 98765 43210). Without any interrogation or delay, our Seva desk will immediately dispatch a fresh, reconsecrated Mahaprasad box from the next morning's Aarti with zero additional dakshina. That is our inviolable Devotee Seva Vow.",
    highlight: "Zero-Hassle Instant Reconsecrated Replacement • 100% Divine Reverence Guarantee",
    tag: "Sanctity Guarantee",
  },
];

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function DevoteeSupportPage() {
  // FAQ Filter & Search state
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>("faq-shelf-life");

  // Temple Offices Tab state
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>("varanasi");

  // Form State
  const [formData, setFormData] = useState({
    devoteeName: "",
    mobileNumber: "",
    emailAddress: "",
    gotra: "",
    templeSanctum: "kashi",
    inquiryType: "prasad-delivery",
    orderReference: "",
    message: "",
  });

  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [referenceId, setReferenceId] = useState<string>("");
  const [copiedRef, setCopiedRef] = useState<boolean>(false);

  // Filter FAQs based on category and search query
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory =
      activeFaqCategory === "all" || faq.category === activeFaqCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.hindiQuestion.includes(searchQuery) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.highlight.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);

    // Simulate authentic API response with reference ID generation
    setTimeout(() => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const generatedRef = `VT-SEVA-${randomNum}`;
      setReferenceId(generatedRef);
      setFormSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const copyReferenceToClipboard = () => {
    if (referenceId) {
      navigator.clipboard.writeText(referenceId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  const resetForm = () => {
    setFormData({
      devoteeName: "",
      mobileNumber: "",
      emailAddress: "",
      gotra: "",
      templeSanctum: "kashi",
      inquiryType: "prasad-delivery",
      orderReference: "",
      message: "",
    });
    setFormSubmitted(false);
    setReferenceId("");
  };

  const selectedOffice =
    TEMPLE_OFFICES.find((o) => o.id === selectedOfficeId) || TEMPLE_OFFICES[0];

  // ContactPoint Schema JSON-LD
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://vedatirth.com/#organization",
        name: "VedaTirth Seva",
        url: "https://www.vedastructure.com/",
        logo: "/veda-structure-logo.avif",
        sameAs: [
          "https://www.youtube.com/@vedastructure",
          "https://www.instagram.com/vedastructure.official/",
          "https://www.linkedin.com/in/veda-structure-ba7517355/",
          "https://www.facebook.com/vedastructure/",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-96213-40116",
            contactType: "Devotee Support & Helpdesk",
            areaServed: "IN",
            availableLanguage: [
              "Hindi",
              "English",
              "Sanskrit",
              "Gujarati",
              "Marathi",
              "Bengali",
              "Telugu",
            ],
            contactOption: "TollFree",
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "06:00",
              closes: "22:00",
            },
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-96213-40116",
            contactType: "WhatsApp Devotee Helpline",
            areaServed: ["IN", "US", "GB", "CA", "AE", "AU"],
            availableLanguage: ["Hindi", "English"],
            contactOption: "InstantChat",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://vedatirth.com/support#faq",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: `${faq.question} (${faq.hindiQuestion})`,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      {/* JSON-LD Schema for SEO Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Global Navigation */}
      <Navbar />

      {/* ================================================================== */}
      {/* 1. ROYAL PAGE HEADER (MAJESTIC VEDIC BANNER) */}
      {/* ================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#111111] via-[#2E0707] to-[#1C0404] text-white py-5 sm:py-8 md:py-12 border-b-2 border-[#D9A441] shadow-2xl">
        {/* Authentic Devotee Seva Temple Background Banner - Vivid & Prominent */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="w-full h-full bg-cover bg-center opacity-80 scale-105"
            style={{ backgroundImage: `url('/hero_vrindavan_dham.jpg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        </div>

        {/* Sacred Geometry Watermark Overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:26px_26px]" />

        {/* Auspicious Golden Halos */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[750px] h-[360px] bg-[#D9A441]/15 rounded-[8px] blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 -left-28 w-[400px] h-[400px] bg-[#E65100]/15 rounded-[8px] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 -right-28 w-[400px] h-[400px] bg-[#D9A441]/12 rounded-[8px] blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-2.5 sm:space-y-4">
          {/* Breadcrumb Navigation */}
          <nav className="hidden sm:flex items-center justify-center gap-2 text-[13px] font-medium text-amber-200/80">
            <Link href="/" className="hover:text-amber-300 transition flex items-center gap-1">
              <MandirIcon className="w-3.5 h-3.5" />
              <span>VedaTirth Home</span>
            </Link>
            <span>/</span>
            <span className="text-[#D9A441] font-semibold">Devotee Support & Helpdesk</span>
          </nav>

          {/* Top Auspicious Inscription Pill */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-[8px] bg-black/60 border border-[#D9A441]/80 shadow-lg ">
            <DiyaIcon className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#D9A441]" />
            <span className="text-[13px] sm:text-sm font-devanagari font-bold text-amber-200 tracking-wider">
              ॥ अतिथिदेवो भव • सेवा परमो धर्मः ॥
            </span>
          </div>

          {/* Royal Headline */}
          <div className="space-y-1 sm:space-y-2 max-w-4xl mx-auto">
            <h1 className="font-sans text-lg xs:text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              <span className="sm:hidden">
                <span className="text-[#D9A441]">Devotee Satsang</span> & Temple Helpdesk
              </span>
              <span className="hidden sm:inline">
                ॥ देवो भव ॥ <br />
                <span className="text-[#D9A441]">Dedicated Devotee Satsang</span> & Temple Helpdesk
              </span>
            </h1>
            <p className="text-[13px] sm:text-sm md:text-base text-amber-100/90 font-sans max-w-2xl mx-auto leading-relaxed">
              <span className="sm:hidden font-devanagari">॥ सेवा परमो धर्मः • 24x7 तीर्थ सेवा एवं सहायता ॥</span>
              <span className="hidden sm:inline">
                We stand in humble seva of every devotee across Bharat and overseas. Speak with
                consecrated temple coordinators for personalized gotra assistance, daily Aarti tracking,
                or direct helpdesk resolution.
              </span>
            </p>
          </div>

          {/* Live Sanctum Status Ribbon */}
          <div className="inline-flex items-center justify-center gap-2 sm:gap-6 bg-black/40 border border-[#D9A441]/50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl  text-[13px] text-amber-200 shadow-inner">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[8px] bg-emerald-400 animate-pulse" />
              <span className="font-bold text-emerald-300">Sanctum Desks Active</span>
            </div>
            <span className="hidden sm:inline text-amber-200/40">•</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <TempleBellIcon className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>Aarti Consecrations On Schedule</span>
            </div>
            <span className="hidden sm:inline text-amber-200/40">•</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              <span>Avg Phone Response: &lt; 5 Mins</span>
            </div>
          </div>

          {/* Quick Jump Buttons for Elders */}
          <div className="pt-1 sm:pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[13px] sm:text-sm">
            <a
              href="#instant-channels"
              className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-[#D9A441]/40 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>Instant Call & WhatsApp</span>
            </a>
            <a
              href="#temple-offices"
              className="hidden sm:flex px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-[#D9A441]/40 transition items-center gap-1.5 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>Temple Offices</span>
            </a>
            <a
              href="#devotee-faq"
              className="hidden sm:flex px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-[#D9A441]/40 transition items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>Devotee FAQs</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. THREE DIRECT INSTANT CONTACT CHANNELS */}
      {/* ================================================================== */}
      <section id="instant-channels" className="py-6 sm:py-10 -mt-4 sm:-mt-6 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            
            {/* 1. WhatsApp Devotee Helpline */}
            <div className="veda-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-[#25D366] transition-all">
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#25D366]/10 rounded-bl-full pointer-events-none transition group-hover:scale-110" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 rounded-2xl bg-[#25D366]/15 border-2 border-[#25D366] text-[#25D366] flex items-center justify-center shadow-md">
                    <MessageCircle className="w-7 h-7 fill-[#25D366]" />
                  </div>
                  <span className="text-[13px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[8px] bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-[8px] bg-emerald-500 animate-ping" />
                    Instant Chat
                  </span>
                </div>

                <div>
                  <p className="text-[13px] font-bold text-stone-500 uppercase tracking-wider">
                    Official WhatsApp Helpdesk
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#111111]">
                    +91 98765 43210
                  </h3>
                  <p className="font-devanagari text-[13px] text-[#C62828] font-bold mt-0.5">
                    व्हाट्सएप सहायता • त्वरित प्रत्युत्तर
                  </p>
                </div>

                <p className="text-stone-600 text-[13px] sm:text-sm leading-relaxed">
                  Best for non-technical elders! Send voice notes, gotra details, address corrections,
                  or ask our sevaks for live dispatch photos.
                </p>

                <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200 text-[13px] text-emerald-900 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>Devotee Sevak on duty • Voice notes warmly received</span>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="https://wa.me/919876543210?text=Pranam%20VedaTirth%20Seva%2C%20I%20am%20a%20devotee%20seeking%20assistance%20with%20my%20prasad%2Fpuja%20seva."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Start WhatsApp Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 2. Toll-Free Sacred Helpline */}
            <div className="veda-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-[#D9A441] transition-all">
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#D9A441]/15 rounded-bl-full pointer-events-none transition group-hover:scale-110" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 rounded-2xl bg-amber-100 border-2 border-[#D9A441] text-[#C62828] flex items-center justify-center shadow-md">
                    <Phone className="w-7 h-7 text-[#C62828]" />
                  </div>
                  <span className="text-[13px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[8px] bg-amber-50 text-[#C62828] border border-[#D9A441] flex items-center gap-1">
                    <Award className="w-3 h-3 text-[#E65100]" />
                    Toll-Free All India
                  </span>
                </div>

                <div>
                  <p className="text-[13px] font-bold text-stone-500 uppercase tracking-wider">
                    National Devotee Helpline
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#111111]">
                    1800-VEDA-TIRTH
                  </h3>
                  <p className="text-[13px] text-stone-500 font-mono font-semibold">
                    (1800-833-2847)
                  </p>
                </div>

                <div className="space-y-1.5 text-stone-600 text-[13px] sm:text-sm leading-relaxed">
                  <p className="flex items-center gap-1.5 font-medium text-stone-700">
                    <Clock className="w-4 h-4 text-[#D9A441] flex-shrink-0" />
                    <span>Mon – Sun: 06:00 AM – 10:00 PM IST</span>
                  </p>
                  <p className="text-[13px] text-stone-500">
                    Active 365 Days a year, including all Ekadashi, Purnima & Festival Days.
                  </p>
                </div>

                <div className="bg-amber-50/80 p-2.5 rounded-xl border border-amber-200 text-[13px] text-[#C62828] flex items-center gap-2">
                  <Languages className="w-4 h-4 text-[#E65100] flex-shrink-0" />
                  <span>Hindi, English, Sanskrit, Gujarati, Marathi, Bengali & Telugu</span>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="tel:18008332847"
                  className="w-full bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 1800-VEDA-TIRTH</span>
                </a>
              </div>
            </div>

            {/* 3. Official Seva Patra (Email) */}
            <div className="veda-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-[#C62828] transition-all">
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#C62828]/10 rounded-bl-full pointer-events-none transition group-hover:scale-110" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 rounded-2xl bg-rose-50 border-2 border-[#C62828] text-[#C62828] flex items-center justify-center shadow-md">
                    <Mail className="w-7 h-7 text-[#C62828]" />
                  </div>
                  <span className="text-[13px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[8px] bg-stone-100 text-stone-700 border border-stone-300">
                    Temple Trust Mail
                  </span>
                </div>

                <div>
                  <p className="text-[13px] font-bold text-stone-500 uppercase tracking-wider">
                    Written Seva Inquiries
                  </p>
                  <h3 className="font-sans text-lg sm:text-xl lg:text-2xl font-bold text-[#111111] break-all">
                    support@vedastructure.com
                  </h3>
                  <p className="font-devanagari text-[13px] text-[#C62828] font-bold mt-0.5">
                    ईमेल सेवा • आधिकारिक पत्राचार
                  </p>
                </div>

                <p className="text-stone-600 text-[13px] sm:text-sm leading-relaxed">
                  Ideal for detailed Gotra family genealogies, international bulk shipments,
                  mandir trust inquiries, and formal grievance documentation.
                </p>

                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-[13px] text-stone-700 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>Guaranteed response within 2 to 4 business hours</span>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="mailto:support@vedastructure.com?subject=Devotee%20Seva%20Inquiry%20-%20VedaStructure"
                  className="w-full bg-[#4A0E0E] hover:bg-[#380A0A] text-amber-200 font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm border border-[#D9A441]/50 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Official Email</span>
                </a>
              </div>
            </div>

          </div>

          {/* Dedicated Elderly Devotee Reassurance Banner */}
          <div className="mt-8 bg-[#FAF5EB] via-[#FAF5EB] to-orange-50 border-2 border-[#D9A441]/60 rounded-2xl p-4 sm:p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="w-11 h-11 rounded-[8px] bg-amber-500/20 border border-[#D9A441] text-[#C62828] flex items-center justify-center flex-shrink-0 shadow-inner">
                <Heart className="w-5 h-5 text-[#E65100]" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-sans font-bold text-base sm:text-lg text-[#111111]">
                  Are you an elder devotee or booking on behalf of elderly parents?
                </h4>
                <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                  Call our toll-free number or tap the WhatsApp button. Our sevaks will personally note down
                  gotra names, recite the sankalp over the phone, and track the delivery to your doorstep.
                </p>
              </div>
            </div>
            <a
              href="tel:18008332847"
              className="px-4 py-2 rounded-xl bg-[#C62828] text-amber-200 font-bold text-[13px] sm:text-sm whitespace-nowrap shadow hover:bg-[#5C1414] transition border border-[#D9A441]/60 flex items-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Elder Care Priority Line</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. SANCTUM TEMPLE SEVA OFFICES (PHYSICAL TRUST LOCATIONS) */}
      {/* ================================================================== */}
      <section id="temple-offices" className="py-6 sm:py-10 bg-[#F7F1E5] border-y border-[#D9A441]/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[8px] bg-amber-100 border border-[#D9A441] text-[#C62828] text-[13px] font-bold uppercase tracking-wider">
              <MandirIcon className="w-3.5 h-3.5 text-[#E65100]" />
              Physical Presence • प्रत्यक्ष मंदिर सेवा केंद्र
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111]">
              Sanctum <span className="text-[#D9A441] font-black">Temple Seva Offices</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              We operate registered on-ground Seva offices adjacent to the holy sanctum sanctorums.
              Devotees visiting the pilgrim shrines are warmly welcome to meet our Archakas in person.
            </p>
          </div>

          {/* Interactive Office Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {TEMPLE_OFFICES.map((office) => {
              const isSelected = selectedOfficeId === office.id;
              return (
                <button
                  key={office.id}
                  onClick={() => setSelectedOfficeId(office.id)}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-[13px] sm:text-sm transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                    isSelected
                      ? "bg-gradient-to-r from-[#C62828] to-[#4A0E0E] text-amber-200 border-2 border-[#D9A441] shadow-lg scale-105"
                      : "bg-white text-stone-700 hover:bg-amber-50 border border-stone-300"
                  }`}
                >
                  {office.icon}
                  <span>
                    {office.id === "varanasi"
                      ? "Kashi Vishwanath Office"
                      : office.id === "ayodhya"
                      ? "Ayodhya Ram Mandir Office"
                      : "Vrindavan Banke Bihari Office"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Office Showcase Card */}
          <div className="bg-white rounded-3xl border-2 border-[#D9A441]/50 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Left Column: Office Identity & Sacred Inscription */}
              <div className={`lg:col-span-5 bg-gradient-to-br ${selectedOffice.accentColor} text-white p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D9A441]/40 relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D9A441_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <div className="space-y-4 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-white/10 border border-[#D9A441]/60 text-amber-300 text-[13px] font-semibold">
                    {selectedOffice.icon}
                    <span>Mandir Sansthan Kendra</span>
                  </div>

                  <div>
                    <p className="font-devanagari text-amber-300 text-sm font-bold">
                      {selectedOffice.hindiName}
                    </p>
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white mt-1">
                      {selectedOffice.tirthName}
                    </h3>
                  </div>

                  {/* Sacred Mantra Vignette */}
                  <div className="p-3 bg-[#111111]/35 border border-[#D9A441]/50 rounded-xl ">
                    <p className="font-devanagari text-[13px] sm:text-sm font-bold text-amber-200 text-center tracking-wide">
                      {selectedOffice.mantra}
                    </p>
                  </div>

                  {/* In-charge Person Badge */}
                  <div className="pt-2 border-t border-white/10 space-y-1">
                    <span className="text-[13px] text-amber-300/80 uppercase tracking-wider font-semibold">
                      Temple Seva In-Charge
                    </span>
                    <p className="font-bold text-white text-sm sm:text-base">
                      {selectedOffice.inCharge}
                    </p>
                    <p className="text-[13px] text-amber-100/70">
                      {selectedOffice.inChargeTitle}
                    </p>
                  </div>
                </div>

                <div className="pt-6 relative z-10">
                  <div className="flex items-center gap-2 text-[13px] text-amber-200/90 bg-white/10 p-2.5 rounded-xl border border-white/15">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Registered with District Pilgrim Administration & Temple Trust</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Physical Address, Timings & Services */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                
                {/* Physical Location */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[13px] font-bold text-[#C62828] uppercase tracking-wider">
                    <MapPin className="w-4 h-4 text-[#E65100]" />
                    <span>Exact Physical Location & Postal Address</span>
                  </div>
                  <p className="text-stone-800 font-semibold text-base sm:text-lg">
                    {selectedOffice.address}
                  </p>
                  <p className="text-[13px] text-stone-500 font-medium">
                    PIN Code: <span className="font-bold text-stone-800">{selectedOffice.pincode}</span> • Landmark: {selectedOffice.landmarks}
                  </p>
                </div>

                {/* Operating & Aarti Timings */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#C62828]">
                      <Clock className="w-3.5 h-3.5 text-[#E65100]" />
                      <span>Office Open Hours</span>
                    </div>
                    <p className="text-[13px] sm:text-sm font-semibold text-stone-800">
                      {selectedOffice.officeHours}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#E65100]">
                      <Flame className="w-3.5 h-3.5 text-[#E65100]" />
                      <span>Sanctum Aarti Timings</span>
                    </div>
                    <p className="text-[13px] font-medium text-stone-700 leading-snug">
                      {selectedOffice.aartiTimings}
                    </p>
                  </div>
                </div>

                {/* Sanctum Seva Capabilities */}
                <div className="space-y-1.5">
                  <span className="text-[13px] font-bold text-stone-500 uppercase tracking-wider block">
                    Special Sanctum Operations Conducted Here:
                  </span>
                  <p className="text-[13px] sm:text-sm text-stone-700 leading-relaxed bg-[#FFFFFF] p-3 rounded-xl border border-stone-200">
                    {selectedOffice.sanctumSpecialty}
                  </p>
                </div>

                {/* Direct Office Contact Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${selectedOffice.phone.replace(/\s+/g, "")}`}
                    className="flex-1 bg-[#E65100] hover:bg-[#BF360C] text-white text-white text-[13px] sm:text-sm font-bold py-2.5 px-4 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {selectedOffice.phone}</span>
                  </a>

                  <a
                    href={`https://wa.me/${selectedOffice.phone.replace(/[^0-9]/g, "")}?text=Pranam%2C%20I%20am%20inquiring%20about%20the%20${encodeURIComponent(selectedOffice.tirthName)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[13px] sm:text-sm font-bold py-2.5 px-4 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Sanctum Desk</span>
                  </a>
                </div>

              </div>

            </div>
          </div>

          {/* All 3 Offices Summary Quick Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {TEMPLE_OFFICES.map((off) => (
              <div
                key={off.id}
                onClick={() => setSelectedOfficeId(off.id)}
                className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
                  selectedOfficeId === off.id
                    ? "border-[#D9A441] ring-2 ring-[#D9A441]/30 shadow-md"
                    : "border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {off.icon}
                  <h4 className="font-sans font-bold text-sm text-[#111111]">
                    {off.id === "varanasi"
                      ? "Varanasi (Kashi)"
                      : off.id === "ayodhya"
                      ? "Ayodhya Dham"
                      : "Vrindavan"}
                  </h4>
                </div>
                <p className="text-[13px] text-stone-600 line-clamp-1">{off.address}</p>
                <p className="text-[13px] text-[#C62828] font-bold mt-1">📞 {off.phone}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. INTERACTIVE CATEGORIZED DEVOTEE FAQ ACCORDION */}
      {/* ================================================================== */}
      <section id="devotee-faq" className="py-6 sm:py-10 bg-[#FFFFFF] via-[#FAF5EB] to-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Section Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[8px] bg-amber-100 border border-[#D9A441] text-[#C62828] text-[13px] font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#E65100]" />
              Devotee Questions & Doubts Resolved • शंका समाधान
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111]">
              Frequently Asked <span className="text-[#D9A441] font-black">Devotee Questions</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Transparent answers regarding sacred shelf-life, A2 Desi Cow Ghee authenticity,
              live video darshan, gotra recitation proof, and doorstep delivery guarantees.
            </p>
          </div>

          {/* Search Bar for Elder Devotees */}
          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-[#D9A441] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword (e.g. gotra, cow ghee, video, tracking, shelf-life)..."
              className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-2xl bg-white border-2 border-[#D9A441]/50 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm text-stone-800 placeholder-stone-400 font-medium shadow-md transition outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[13px] text-stone-400 hover:text-stone-700 bg-stone-100 px-2 py-0.5 rounded cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-2">
            {[
              { id: "all", label: "All Questions (12)" },
              { id: "prasad", label: "Sacred Prasad & Freshness (4)" },
              { id: "puja", label: "Online Puja & Gotra (4)" },
              { id: "shipping", label: "International Shipments (2)" },
              { id: "policy", label: "Sanctity Guarantee & Orders (2)" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFaqCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-[13px] sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeFaqCategory === cat.id
                    ? "bg-[#C62828] text-amber-200 border border-[#D9A441] shadow-sm font-bold"
                    : "bg-white text-stone-700 border border-stone-200 hover:bg-amber-50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion Questions List */}
          <div className="space-y-3 pt-2">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-2xl border border-stone-200 p-6 space-y-2">
                <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                <p className="font-bold text-stone-700 text-sm">No matching questions found.</p>
                <p className="text-[13px] text-stone-500">
                  Try searching for another keyword or ask our Sevak directly on WhatsApp.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveFaqCategory("all");
                  }}
                  className="mt-2 text-[13px] text-[#C62828] font-bold underline cursor-pointer"
                >
                  View All Questions
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = expandedFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl transition-all border ${
                      isOpen
                        ? "bg-white border-[#D9A441] shadow-lg ring-1 ring-[#D9A441]/30"
                        : "bg-white/80 hover:bg-white border-stone-200 hover:border-[#D9A441]/50 shadow-xs"
                    }`}
                  >
                    <button
                      onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                      className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-50 text-[#C62828] border border-amber-200">
                            {faq.tag}
                          </span>
                          <span className="text-[13px] font-devanagari text-amber-700 font-bold">
                            {faq.hindiQuestion}
                          </span>
                        </div>
                        <h3 className="font-sans font-bold text-stone-900 text-sm sm:text-base leading-snug">
                          {faq.question}
                        </h3>
                      </div>
                      <div
                        className={`w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0 transition-transform ${
                          isOpen
                            ? "bg-[#C62828] text-amber-200 rotate-180"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-0 border-t border-amber-100/60 mt-1 space-y-3">
                        <p className="text-stone-700 text-[13px] sm:text-sm leading-relaxed pt-3">
                          {faq.answer}
                        </p>
                        
                        {/* Shastric Trust Highlight Pill */}
                        <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[13px] sm:text-[13px] font-semibold text-[#C62828] flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>{faq.highlight}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Quick FAQ Footer Callout */}
          <div className="text-center pt-4">
            <p className="text-[13px] text-stone-500">
              Have a question not listed here? Connect with our Acharya directly on{" "}
              <a
                href="https://wa.me/919876543210"
                className="text-[#C62828] font-bold underline hover:text-[#E65100]"
              >
                WhatsApp Devotee Helpline
              </a>{" "}
              or call Toll-Free{" "}
              <a href="tel:18008332847" className="text-[#C62828] font-bold underline">
                1800-VEDA-TIRTH
              </a>
              .
            </p>
          </div>

        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. DEDICATED DEVOTEE CONTACT & INQUIRY FORM */}
      {/* ================================================================== */}
      <section id="inquiry-form" className="py-6 sm:py-10 bg-[#FFFFFF] border-t border-[#D9A441]/40 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          
          {/* Section Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[8px] bg-orange-100 border border-[#D9A441] text-[#C62828] text-[13px] font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-[#E65100]" />
              Official Seva Desk • निवेदन पत्र
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111]">
              Submit Devotee <span className="text-[#D9A441] font-black">Inquiry & Seva Request</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Every inquiry receives an official Seva Reference ID tracked directly by our
              temple archakas. We reply via WhatsApp, phone, or email within 2-4 hours.
            </p>
          </div>

          {/* Form Container */}
          <div className="veda-card rounded-3xl p-4 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Auspicious Watermark */}
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none p-6">
              <OmIcon className="w-56 h-56 text-[#D9A441]" />
            </div>

            {formSubmitted ? (
              /* Success State with Reference ID */
              <div className="text-center py-6 sm:py-10 space-y-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[8px] bg-emerald-100 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
                </div>

                <div className="space-y-2">
                  <p className="font-devanagari text-base font-bold text-[#C62828]">
                    ॥ ॐ श्री गणेशाय नमः • निवेदनम् स्वीकृतम् ॥
                  </p>
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#111111]">
                    Devotee Seva Request Registered
                  </h3>
                  <p className="text-stone-600 text-[13px] sm:text-sm max-w-md mx-auto leading-relaxed">
                    Pranam, <strong>{formData.devoteeName}</strong>! Your inquiry has been received at our
                    sanctum helpdesk. An Acharya has been assigned to assist you.
                  </p>
                </div>

                {/* Generated Reference ID Box */}
                <div className="max-w-md mx-auto bg-amber-50 border-2 border-[#D9A441] rounded-2xl p-4 sm:p-6 space-y-2 shadow-inner">
                  <span className="text-[13px] font-bold text-stone-500 uppercase tracking-widest block">
                    Your Official Seva Tracking ID
                  </span>
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-mono text-2xl sm:text-3xl font-black text-[#C62828] tracking-wider">
                      {referenceId}
                    </span>
                    <button
                      type="button"
                      onClick={copyReferenceToClipboard}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#D9A441] text-[13px] font-bold text-[#C62828] hover:bg-amber-100 transition flex items-center gap-1 cursor-pointer shadow-xs"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[13px] text-stone-500">
                    A confirmation message has been queued for your WhatsApp number:{" "}
                    <strong>{formData.mobileNumber}</strong>
                  </p>
                </div>

                {/* Action Buttons for Devotee */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/919876543210?text=Pranam%20VedaTirth%20Seva%2C%20I%20have%20submitted%20inquiry%20ticket%20${referenceId}.%20Kindly%20assist.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3 px-6 rounded-xl shadow transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Follow Up on WhatsApp with ID</span>
                  </a>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-semibold transition cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              /* Active Form */
              <form onSubmit={handleFormSubmit} className="space-y-5 sm:space-y-6 relative z-10">
                
                {/* Devotee Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111] flex items-center justify-between">
                      <span>Devotee Full Name / भक्त का नाम *</span>
                      <span className="text-[13px] text-stone-400 font-normal">श्री / श्रीमती</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.devoteeName}
                      onChange={(e) => setFormData({ ...formData, devoteeName: e.target.value })}
                      placeholder="e.g. Rameshwar Sharma"
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111] flex items-center justify-between">
                      <span>WhatsApp Mobile Number *</span>
                      <span className="text-[13px] text-emerald-600 font-semibold">For instant resolution</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition"
                    />
                  </div>
                </div>

                {/* Email Address & Gotra */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111] flex items-center justify-between">
                      <span>Email Address</span>
                      <span className="text-[13px] text-stone-400 font-normal">Optional</span>
                    </label>
                    <input
                      type="email"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      placeholder="e.g. devotee@example.com"
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111] flex items-center justify-between">
                      <span>Devotee Gotra / कुल गोत्र</span>
                      <span className="text-[13px] text-amber-700 font-medium">For Puja Inquiries</span>
                    </label>
                    <input
                      type="text"
                      value={formData.gotra}
                      onChange={(e) => setFormData({ ...formData, gotra: e.target.value })}
                      placeholder="e.g. Kashyap, Shandilya, Bharadwaj (or Unknown)"
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition"
                    />
                  </div>
                </div>

                {/* Temple Sanctum Selection & Inquiry Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111]">
                      Temple Sanctum of Interest / सम्बद्ध तीर्थ
                    </label>
                    <select
                      value={formData.templeSanctum}
                      onChange={(e) => setFormData({ ...formData, templeSanctum: e.target.value })}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition cursor-pointer"
                    >
                      <option value="kashi">Shri Kashi Vishwanath Dham (Varanasi)</option>
                      <option value="ayodhya">Shri Ram Janmabhoomi (Ayodhya Dham)</option>
                      <option value="vrindavan">Shri Banke Bihari Mandir (Vrindavan)</option>
                      <option value="all">General Pilgrimage Helpdesk (All Tirthas)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] sm:text-sm font-bold text-[#111111]">
                      Nature of Seva Inquiry / विषय श्रेणी
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition cursor-pointer"
                    >
                      <option value="prasad-delivery">Prasad Freshness, Sanctity & Pincode Delivery</option>
                      <option value="puja-booking">Online Puja, Live Video Darshan & Gotra Sankalp</option>
                      <option value="elder-assistance">Elderly Devotee Assistance over Phone</option>
                      <option value="order-status">Existing Order Tracking / Seal Concern</option>
                      <option value="international">International Courier (USA, UK, UAE, etc.)</option>
                      <option value="trust-donation">Temple Trust / Gaushala Seva Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Optional Order Reference Number */}
                <div className="space-y-1.5">
                  <label className="text-[13px] sm:text-sm font-bold text-[#111111] flex items-center justify-between">
                    <span>Order Reference Number (if existing booking)</span>
                    <span className="text-[13px] text-stone-400 font-normal">Optional</span>
                  </label>
                  <input
                    type="text"
                    value={formData.orderReference}
                    onChange={(e) => setFormData({ ...formData, orderReference: e.target.value })}
                    placeholder="e.g. VT-ORD-78234 or leave blank"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition"
                  />
                </div>

                {/* Sacred Message / Query Details */}
                <div className="space-y-1.5">
                  <label className="text-[13px] sm:text-sm font-bold text-[#111111]">
                    Devotee Prayer Request or Inquiry Details / अपना संदेश लिखें *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Kindly describe your inquiry, gotra details, or delivery query in English or Hindi..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-stone-300 focus:border-[#D9A441] focus:ring-2 focus:ring-[#D9A441]/20 text-[13px] sm:text-sm font-medium text-stone-800 outline-none transition resize-y"
                  />
                </div>

                {/* Form Action & Guarantee */}
                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-extrabold py-3.5 px-6 rounded-xl shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formSubmitting ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span>Chanting Sankalp & Registering Seva Ticket...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 text-amber-200" />
                        <span>Submit Seva Request • Get Reference ID</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[13px] text-stone-500">
                    🔒 Devotee Privacy Guaranteed: Your telephone number and family Gotra are never shared with commercial entities.
                  </p>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. SANCTITY ASSURANCE PILLARS & TRUST BADGES */}
      {/* ================================================================== */}
      <section className="py-6 sm:py-10 bg-[#1F0707] text-amber-100 border-t-2 border-[#D9A441]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="space-y-2 p-3">
              <div className="w-12 h-12 rounded-[8px] bg-amber-500/20 border border-[#D9A441] text-amber-300 flex items-center justify-center mx-auto shadow-inner">
                <MandirIcon className="w-6 h-6" />
              </div>
              <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                100% Sanctum Consecrated
              </h4>
              <p className="text-[13px] text-amber-200/70 leading-relaxed">
                Offerings blessed directly at Mangala & Bhog Aarti of the primary sanctum.
              </p>
            </div>

            <div className="space-y-2 p-3">
              <div className="w-12 h-12 rounded-[8px] bg-amber-500/20 border border-[#D9A441] text-amber-300 flex items-center justify-center mx-auto shadow-inner">
                <DiyaIcon className="w-6 h-6" />
              </div>
              <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                Pure A2 Gaushala Ghee
              </h4>
              <p className="text-[13px] text-amber-200/70 leading-relaxed">
                Prepared strictly with pure Desi Cow Ghee and traditional satvik ingredients.
              </p>
            </div>

            <div className="space-y-2 p-3">
              <div className="w-12 h-12 rounded-[8px] bg-amber-500/20 border border-[#D9A441] text-amber-300 flex items-center justify-center mx-auto shadow-inner">
                <Video className="w-6 h-6" />
              </div>
              <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                Audible Gotra Video Proof
              </h4>
              <p className="text-[13px] text-amber-200/70 leading-relaxed">
                Personalized high-definition recording capturing your family name recitation.
              </p>
            </div>

            <div className="space-y-2 p-3">
              <div className="w-12 h-12 rounded-[8px] bg-amber-500/20 border border-[#D9A441] text-amber-300 flex items-center justify-center mx-auto shadow-inner">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                Zero-Hassle Damage Vow
              </h4>
              <p className="text-[13px] text-amber-200/70 leading-relaxed">
                Instant reconsecrated replacement if the outer holy seal is ever compromised.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Global Sacred Vedic Footer */}
      <VedicFooter />

      {/* Global Interactive Drawers */}
      <CartDrawer />
    </main>
  );
}
