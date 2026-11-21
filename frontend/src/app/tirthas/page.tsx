"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { PRASAD_PRODUCTS, ACTIVE_PUJAS, PrasadItem, PujaPreviewItem } from "@/data/tirthData";
import { toast } from "sonner";
import {
  Clock,
  MapPin,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Flame,
  ArrowRight,
  PhoneCall,
  Star,
  Play,
  ChevronDown,
  ChevronUp,
  Info,
  Heart,
  Share2,
  Check,
  Sun,
  X,
  Award,
  HelpCircle,
  Video,
  Eye,
  AlertCircle,
  Volume2,
  Package,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  OmIcon,
  LotusIcon,
  BajrangFlagIcon,
  AnnapurnaGrainIcon,
} from "@/components/icons/VedicIcons";

// Types for Dham showcase
interface AartiScheduleItem {
  name: string;
  hindiName: string;
  timing: string;
  period: "Pratah (प्रातः)" | "Madhyahna (मध्याह्न)" | "Sandhya (सायं)" | "Ratri (रात्रि)";
  description: string;
  darshanTip: string;
}

interface DhamDetail {
  id: "kashi" | "ayodhya" | "vrindavan" | "haridwar";
  slug: string;
  title: string;
  hindiTitle: string;
  deity: string;
  hindiDeity: string;
  location: string;
  river: string;
  heroImage: string;
  mantra: string;
  mantraDevanagari: string;
  mantraMeaning: string;
  summary: string;
  spiritualSignificance: string;
  highlights: string[];
  bestTimeToVisit: {
    idealMonths: string;
    auspiciousTithis: string[];
    seniorCitizenTips: string;
    connectivity: string;
  };
  aartiSchedule: AartiScheduleItem[];
  associatedPrasadIds: string[];
  associatedPujaId: string;
}

const DHAM_SHOWCASES: DhamDetail[] = [
  {
    id: "kashi",
    slug: "kashi-vishwanath",
    title: "Shri Kashi Vishwanath Dham",
    hindiTitle: "श्री काशी विश्वनाथ ज्योतिर्लिंग धाम",
    deity: "Lord Shiva (Devadhidev Mahadev / Vishweshwara)",
    hindiDeity: "भगवान देवाधिदेव महादेव (काशी विश्वनाथ)",
    location: "Varanasi, Uttar Pradesh",
    river: "Sacred Crescent Maa Ganga (उत्तरवाहिनी गंगा)",
    heroImage: "/hero_kashi_temple.jpg",
    mantra: "Om Namah Shivaya • Om Tryambakam Yajamahe",
    mantraDevanagari: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥",
    mantraMeaning:
      "We worship the three-eyed Lord Shiva, fragrant and nourishing all beings. May He liberate us from death and samsara into immortality, just as a ripe melon is detached from the vine.",
    summary:
      "Perched on the eternal northern crescent of Maa Ganga, Kashi is the cosmic city of Lord Shiva standing atop His divine Trishul. According to the Skanda Purana, even a single drop of Gangajal and sacred Belpatra offered at the Jyotirlinga sanctum destroys karmic sins of countless births, bestowing eternal Mukti (liberation).",
    spiritualSignificance:
      "Kashi is the primordial spiritual center where Lord Shiva Himself whispers the Taraka Mantra into the ears of departing souls. The divine corridor, consecrated golden spire, and immortal Manikarnika ghat embody the ultimate spiritual bridge between humanity and the cosmos.",
    highlights: [
      "12 Jyotirlingas of Bharat: The 7th Jyotirlinga, the Vishweshwara Sanctum Sanctorum",
      "Immortal Maa Ganga Ghats: Dashashwamedh Maha Aarti, Manikarnika, and Assi Ghat",
      "Maa Annapurna Sanctum: The Divine Mother of Food Abundance offering bhiksha to Shiva",
      "Golden Dome Consecration: Majestic 18th-century gold leaf spire restored to imperial glory",
    ],
    bestTimeToVisit: {
      idealMonths: "October to March (Pleasant winter climate & auspicious river breezes)",
      auspiciousTithis: ["Maha Shivratri (Phalguna)", "Dev Deepawali (Kartik Purnima)", "Shravan Somwar (July-Aug)", "Pradosh Vrats"],
      seniorCitizenTips:
        "Battery-operated golf carts operate from Godowlia crossing to Temple Gate 4. Wheelchair ramps are installed throughout the corridor. Specialized Senior Citizen VIP darshan token counter available at Gate 4.",
      connectivity:
        "Lal Bahadur Shastri Airport (VNS, Babatpur) 24km. Varanasi Cantt (BSB) & Pt. Deen Dayal Upadhyaya Junction (DDU). Direct Vande Bharat Express from New Delhi.",
    },
    aartiSchedule: [
      {
        name: "Mangala Aarti",
        hindiName: "मंगला आरती एवं भस्म लेपन",
        timing: "03:00 AM – 04:00 AM",
        period: "Pratah (प्रातः)",
        description: "Awakening of Mahadev with holy Vedic Rudri chants, Panchamrit snan, and consecrated sacred Bhasma alankaram.",
        darshanTip: "Advance booking strictly required 1-2 months prior via Temple Board or our personalized priority token seva.",
      },
      {
        name: "Bhog / Madhyahna Aarti",
        hindiName: "मध्याह्न भोग आरती",
        timing: "11:15 AM – 12:20 PM",
        period: "Madhyahna (मध्याह्न)",
        description: "Royal 56 Bhog offering consecrated with pure Banarasi milk peda, seasonal fruits, and fragrant betel leaves.",
        darshanTip: "Sanctum gates re-open for general devotee darshan immediately following the bhog offering at 12:30 PM.",
      },
      {
        name: "Saptarishi Aarti",
        hindiName: "सप्तऋषि महाआरती",
        timing: "07:00 PM – 08:15 PM",
        period: "Sandhya (सायं)",
        description: "Ritual conducted simultaneously by 7 authorized Vedic Brahmins representing the cosmic Seven Sages.",
        darshanTip: "Most mesmerizing visual and acoustic chanting experience of Kashi. Arrive 45 minutes prior for hall seating.",
      },
      {
        name: "Shringar Aarti",
        hindiName: "रात्रि श्रृंगार आरती",
        timing: "09:00 PM – 10:15 PM",
        period: "Sandhya (सायं)",
        description: "Lord Shiva is adorned in grand royal robes, silver crown, fragrant lotus garlands, and sacred itra (sandalwood oil).",
        darshanTip: "Deep meditative silence descends over the temple complex. Ideal for peaceful visual contemplation.",
      },
      {
        name: "Shayan Aarti",
        hindiName: "शयन आरती एवं विश्राम",
        timing: "10:30 PM – 11:00 PM",
        period: "Ratri (रात्रि)",
        description: "Final lullabies and camphor flame rituals before Mahadev's nocturnal rest and sanctum closure.",
        darshanTip: "Sanctum doors close at 11:00 PM sharp until next morning's Mangala Aarti.",
      },
    ],
    associatedPrasadIds: ["kashi-vishwanath-mahaprasad", "kashi-annapurna-akshat-seva"],
    associatedPujaId: "rudrabhishek-kashi",
  },
  {
    id: "ayodhya",
    slug: "ayodhya-ram-janmabhoomi",
    title: "Shri Ayodhya Ram Janmabhoomi",
    hindiTitle: "श्री अयोध्या राम जन्मभूमि धाम",
    deity: "Prabhu Shri Ram (Ram Lalla Virajman)",
    hindiDeity: "मर्यादा पुरुषोत्तम प्रभु श्री राम (राम लला)",
    location: "Ayodhya, Uttar Pradesh",
    river: "Holy Sarayu River (पावन सरयू नदी)",
    heroImage: "/hero_ayodhya_mandir.jpg",
    mantra: "Mangal Bhavan Amangal Haari • Siyavar Ramchandra Ki Jai",
    mantraDevanagari: "मंगल भवन अमंगल हारी । द्रबहु सुदसरथ अजिर बिहारी ॥ सियावर रामचंद्र की जय ॥",
    mantraMeaning:
      "May that divine home of all auspiciousness and destroyer of all distress, Prabhu Shri Ram, who blessed the courtyard of King Dasharatha, bestow grace upon our lives.",
    summary:
      "The divine capital of the Suryavanshi kings on the serene banks of the sacred Sarayu. The consecration of Prabhu Shri Ram Lalla in the grand Nagara-style temple marked an unprecedented golden era of civilizational devotion. Receiving sanctified prasad and offering Sankalp here invites righteous fortune, familial peace, and divine protection.",
    spiritualSignificance:
      "The soil of Ram Janmabhoomi is sanctified by the divine footprint of Vishnu's seventh avatar. Visiting the temple and Hanuman Garhi fulfills all heart-cherished prayers, removes negative obstacles, and blesses generations with harmony and truth.",
    highlights: [
      "The Grand Nagara Temple: Carved from pink Bansi Paharpur stone with no iron or steel",
      "Prabhu Ram Lalla Idol: Enchanting 51-inch black granite Krishna Shila depicting 5-year-old Ram",
      "Kotwal Hanuman Garhi: Ancient hill-fort where Bajrangbali guards the sacred kingdom of Ayodhya",
      "Sarayu Ghats & Ram Ki Paidi: Evening illuminated laser water aartis and holy dip cleansing",
    ],
    bestTimeToVisit: {
      idealMonths: "October to March (Pleasant weather, ideal for walking along Ram Path)",
      auspiciousTithis: ["Ram Navami (Chaitra Shukla Navami)", "Deepotsav / Diwali", "Vivaha Panchami (Margashirsha)", "Hanuman Jayanti"],
      seniorCitizenTips:
        "Free electric battery shuttle carts run from Sugriva Qila and parking plazas to the Temple gate. Covered pathway with mist coolers and wooden benches throughout the Parikrama Marg for elders.",
      connectivity:
        "Maharishi Valmiki International Airport (AYJ, Ayodhya Dham) 8km. Ayodhya Cantt (AYC) and Ayodhya Dham Junction (AY). Direct flights from Delhi, Mumbai, Bengaluru, Ahmedabad.",
    },
    aartiSchedule: [
      {
        name: "Mangala Aarti",
        hindiName: "मंगला आरती (प्रभु जागरण)",
        timing: "04:30 AM – 05:00 AM",
        period: "Pratah (प्रातः)",
        description: "Gentle awakening of child Prabhu Ram Lalla with sweet Vedic Stuti chanting and fresh cow milk offering.",
        darshanTip: "Passes required via Shri Ram Janmabhoomi Teerth Kshetra portal or VIP assistance desk.",
      },
      {
        name: "Shringar Aarti",
        hindiName: "श्रृंगार आरती",
        timing: "06:30 AM – 07:00 AM",
        period: "Pratah (प्रातः)",
        description: "Adorning Ram Lalla with traditional Pitambar silk, golden bow, diamond tilak, and fresh lotus garland.",
        darshanTip: "Morning queue moves smoothly; elders are recommended to visit between 07:00 AM and 09:00 AM.",
      },
      {
        name: "Bhog Aarti",
        hindiName: "भोग आरती (माधुर्य भोग)",
        timing: "12:00 PM – 12:30 PM",
        period: "Madhyahna (मध्याह्न)",
        description: "Pure cow ghee Besan laddoo, seasonal fruits, Rabri, and Panjiri offered to the child deity.",
        darshanTip: "Temple remains closed for general darshan during deity midday rest from 12:30 PM to 01:30 PM.",
      },
      {
        name: "Sandhya Aarti",
        hindiName: "सायं सन्ध्या महाआरती",
        timing: "07:30 PM – 08:00 PM",
        period: "Sandhya (सायं)",
        description: "Resonant conch shells, copper bell chimes, and 108-wick camphor brass lamps lit in divine salutation.",
        darshanTip: "Combine this with the nearby Sarayu River Maha Aarti held at Ram Ki Paidi at 06:30 PM.",
      },
      {
        name: "Shayan Aarti",
        hindiName: "शयन आरती (शयन श्लोक)",
        timing: "10:00 PM – 10:30 PM",
        period: "Ratri (रात्रि)",
        description: "Lori (devotional lullaby) sung by temple priests to soothe Ram Lalla to slumber before night curtain falls.",
        darshanTip: "Final sanctum darshan concludes at 10:30 PM sharp.",
      },
    ],
    associatedPrasadIds: ["ayodhya-ram-lalla-prasad", "ayodhya-hanuman-garhi-sindoor-laddoo"],
    associatedPujaId: "ram-lalla-archana",
  },
  {
    id: "vrindavan",
    slug: "vrindavan-banke-bihari",
    title: "Shri Banke Bihari & Radha Vallabh Dham",
    hindiTitle: "श्री वृन्दावन एवं मथुरा धाम",
    deity: "Thakur Shri Banke Bihari Ji & Shri Radha Vallabh Lal",
    hindiDeity: "ठाकुर श्री बांके बिहारी जी एवं राधा वल्लभ लाल",
    location: "Vrindavan & Mathura, Uttar Pradesh",
    river: "Holy Yamuna River (यमुना महारानी)",
    heroImage: "/hero_vrindavan_dham.jpg",
    mantra: "Radhe Radhe Govardhan Dhari • Shri Radha Vallabhaya Namah",
    mantraDevanagari: "राधे राधे गोवर्धन धारी । बांके बिहारी नवल किशोरी ॥ ॐ श्री राधावल्लभाय नमः ॥",
    mantraMeaning:
      "Chanting the sacred name of Radha Rani, we surrender to the enchanting Flute Bearer, Thakur Banke Bihari, who embodies the supreme ocean of divine love and grace.",
    summary:
      "Vrindavan is the enchanted forest of eternal love where Shri Krishna and Radha Rani performed divine Raas Leela. Thakur Banke Bihari manifested from the heartfelt music of Swami Haridas in Nidhivan. Unlike other shrines, Bihari Ji has no morning bell; he is awakened gently with tender affection and intermittent curtain darshan (Parda) to keep devotees mesmerized.",
    spiritualSignificance:
      "Brajraj (the sacred dust of Vrindavan) has the celestial power to grant prem-bhakti (unconditional divine love), resolve ancestral distress, and infuse domestic life with blissful joy. Savoring Mathura peda and offering 56 Bhog awakens spiritual contentment.",
    highlights: [
      "Banke Bihari Ji Parda Tradition: Rapid curtain openings to prevent devotees from fainting in devotional ecstasy",
      "Sacred Nidhivan & Seva Kunj: Mystical groves where divine celestial dance continues every midnight",
      "Shri Radha Vallabh Temple: The supreme throne of Hit Harivansh Mahaprabhu’s Rasik tradition",
      "Holy Yamuna Ghats: Keshi Ghat, Chir Ghat, and evening boat aarti ceremonies",
    ],
    bestTimeToVisit: {
      idealMonths: "October to March (Pleasant weather; sweet Braj festive atmosphere)",
      auspiciousTithis: ["Janmashtami (Bhadrapada)", "Radhashtami", "Sharad Purnima (Raasotsav)", "Braj Holi (Phalguna)"],
      seniorCitizenTips:
        "Banke Bihari alleys are narrow and crowded during peak noon. Elders should visit during early morning Shringar Darshan (08:00 AM) or book authorized VIP Sevait lane tokens.",
      connectivity:
        "Nearest Airport: Agra (Kheria) 65km; New Delhi IGI 150km via 6-lane Yamuna Expressway (2.5 hrs). Mathura Junction Railway Station (12km).",
    },
    aartiSchedule: [
      {
        name: "Shringar Darshan",
        hindiName: "श्रृंगार दर्शन (प्रातः जागरण)",
        timing: "07:45 AM – 08:30 AM",
        period: "Pratah (प्रातः)",
        description: "Bihari Ji is adorned in seasonal vibrant silk, gold flute, mor-pankh crown, and fragrant Chandan tilak.",
        darshanTip: "No harsh Mangala bell is rung in Vrindavan to ensure Thakur Ji is not startled from sleep.",
      },
      {
        name: "Rajbhog Aarti",
        hindiName: "राजभोग आरती एवं दर्शन",
        timing: "11:30 AM – 12:00 PM",
        period: "Madhyahna (मध्याह्न)",
        description: "Maha Naivedyam offering featuring authentic Mathura caramelized mawa peda, kachori, mishri, and milk.",
        darshanTip: "The most sought-after darshan of the day. Doors close at 12:00 PM noon for deity afternoon rest.",
      },
      {
        name: "Utthapan Darshan",
        hindiName: "उत्थापन दर्शन",
        timing: "05:00 PM – 05:30 PM",
        period: "Sandhya (सायं)",
        description: "Evening awakening of the Lord with fresh fruit juices, panchamrit, and sweet floral scents.",
        darshanTip: "Cooler temperature makes this darshan very comfortable for elderly family members.",
      },
      {
        name: "Sandhya Aarti",
        hindiName: "सायं सन्ध्या आरती",
        timing: "07:30 PM – 08:00 PM",
        period: "Sandhya (सायं)",
        description: "Lighting of fragrant guggul incense, silver diyas, and synchronized chanting of 'Radhe Radhe' by thousands.",
        darshanTip: "Electrifying atmosphere inside the courtyard. Keep hands free and mobile phones secured.",
      },
      {
        name: "Shayan Aarti",
        hindiName: "शयन आरती",
        timing: "09:15 PM – 09:30 PM",
        period: "Ratri (रात्रि)",
        description: "Final evening salutation with silver fan seva before Bihari Ji departs for his nocturnal leelas in Nidhivan.",
        darshanTip: "Temple gates close immediately following Shayan Aarti at 09:30 PM.",
      },
    ],
    associatedPrasadIds: ["vrindavan-banke-bihari-chhappan-bhog", "vrindavan-radha-vallabh-peda"],
    associatedPujaId: "banke-bihari-chhappan-bhog-seva",
  },
  {
    id: "haridwar",
    slug: "haridwar-rishikesh",
    title: "Haridwar & Rishikesh Devbhumi Dham",
    hindiTitle: "श्री हरिद्वार एवं ऋषिकेश देवभूमि धाम",
    deity: "Maa Ganga & Devadhidev Mahadev",
    hindiDeity: "मोक्षदायिनी माँ गङ्गा एवं देवाधिदेव महादेव",
    location: "Haridwar & Rishikesh, Uttarakhand",
    river: "Pure Himalayan Maa Ganga (हर की पौड़ी ब्रह्मकुंड)",
    heroImage: "/hero_haridwar_dham.jpg",
    mantra: "Har Har Gange • Namami Gange Devi Narmade",
    mantraDevanagari: "गङ्गे च यमुने चैव गोदावरि सरस्वति । नर्मदे सिन्धु कावेरि जलेऽस्मिन् संनिधिं कुरु ॥",
    mantraMeaning:
      "O sacred holy rivers Ganga, Yamuna, Godavari, Saraswati, Narmada, Sindhu, and Kaveri: Please sanctify this water with your divine presence and purify our heart, mind, and soul.",
    summary:
      "Haridwar (Gateway to the Gods) is where holy Maa Ganga descends from the Shivalik Himalayas into the plains of Bharat. During the celestial churning of the ocean (Samudra Manthan), sacred drops of divine Amrit spilled at Har Ki Pauri's Brahma Kund. Every evening, the riverbanks glow with hundreds of roaring brass tiered lamps during the world-renowned Maha Ganga Aarti.",
    spiritualSignificance:
      "A sacred holy snan in Brahma Kund destroys ten kinds of past karmic sins. Alongside the twin hilltop Siddh Peeths of Maa Mansa Devi and Maa Chandi Devi, and the yogic silence of Rishikesh Triveni Ghat, this tirth grounds the devotee in ultimate spiritual purification and ancestral peace (Pitru Shanti).",
    highlights: [
      "Har Ki Pauri Brahma Kund: The supreme sanctum where celestial nectar (Amrit) touched earth",
      "World-Renowned Maha Ganga Aarti: Synchronized evening Vedic fire chanting with floating marigold leaf lamps",
      "Siddh Peeth Mansa Devi & Chandi Devi: Hilltop shrines accessible by panoramic ropeway (Udan Khatola)",
      "Rishikesh Gateway to the Himalayas: Ancient Bharat Mandir, Triveni Ghat snan, and serene ashrams",
    ],
    bestTimeToVisit: {
      idealMonths: "September to April (Crisp mountain air, crystal-clear emerald Ganga water)",
      auspiciousTithis: ["Ganga Dussehra (Jyeshtha)", "Somvati Amavasya", "Kartik Purnima", "Makar Sankranti", "Kumbh / Ardh Kumbh"],
      seniorCitizenTips:
        "Har Ki Pauri has specialized handrails and gentle stepped platforms for safe holy water touch. Electric golf carts and wheelchair services operate from parking to the ghats. Udan Khatola cable cars provide effortless hill access.",
      connectivity:
        "Jolly Grant Airport Dehradun (DED) 35km. Haridwar Junction (HW) with direct Vande Bharat and Shatabdi trains from New Delhi (3.5 hrs). Direct 4-lane highway from Delhi NCR.",
    },
    aartiSchedule: [
      {
        name: "Pratah Snan & Dhyan Darshan",
        hindiName: "प्रातः स्नान एवं ध्यान दर्शन",
        timing: "05:00 AM – 06:00 AM",
        period: "Pratah (प्रातः)",
        description: "Dawn salutation to Surya Dev and Maa Ganga with pristine Himalayan waters, conch blowing, and Gayatrī mantra chanting.",
        darshanTip: "Pristine, least crowded hour of the day. Perfect for peaceful Gangajal filling and personal sankalp.",
      },
      {
        name: "Mansa Devi Archana",
        hindiName: "माँ मनसा देवी सिद्धपीठ दर्शन",
        timing: "07:30 AM – 11:30 AM",
        period: "Pratah (प्रातः)",
        description: "Hilltop archana, tying of sacred wish-fulfilling thread (Maanat Raksha Sutra), and vermillion offering.",
        darshanTip: "Take the morning ropeway before 09:00 AM to avoid midday weekend queues.",
      },
      {
        name: "Chandi Devi Bhog Seva",
        hindiName: "माँ चंडी देवी भोग सेवा",
        timing: "12:00 PM – 01:00 PM",
        period: "Madhyahna (मध्याह्न)",
        description: "Midday pure mawa sweet and coconut naivedyam offered at the summit of Neel Parvat.",
        darshanTip: "Panoramic views of Haridwar valley and the Ganga river network from the temple overlook.",
      },
      {
        name: "Har Ki Pauri Maha Ganga Aarti",
        hindiName: "हर की पौड़ी सायं महा गंगा आरती",
        timing: "06:15 PM – 07:15 PM",
        period: "Sandhya (सायं)",
        description: "The world's most glorious river aarti: soaring multi-tiered camphor lamps, resonating bells, and thousands of floating diyas.",
        darshanTip: "Secure ghat seating across Malviya Dweep by 05:30 PM for unobstructed front-row views.",
      },
      {
        name: "Ganga Snan Shanti Seva",
        hindiName: "रात्रि गंगा शान्ति दर्शन",
        timing: "08:30 PM – 09:30 PM",
        period: "Ratri (रात्रि)",
        description: "Peaceful nocturnal reflection along the tranquil illuminated waters of Brahma Kund.",
        darshanTip: "Ideal time for serene family prayers and peaceful meditation away from daytime crowds.",
      },
    ],
    associatedPrasadIds: ["haridwar-brahma-kund-gangajal-prasad"],
    associatedPujaId: "ganga-aarti-sankalp-haridwar",
  },
];

// Testimonials data with WhatsApp video proof tags
interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  dham: string;
  rating: number;
  date: string;
  review: string;
  serviceUsed: string;
  videoDuration: string;
  priestName: string;
  familyGotra: string;
}

const DEVOTEE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Suresh & Sharda Narayanan",
    location: "Bengaluru, Karnataka",
    dham: "Kashi Vishwanath Dham",
    rating: 5,
    date: "Received 3 days ago",
    review:
      "My 78-year-old mother had not been able to travel to Kashi for years due to knee surgery. Through VedaTirth, we ordered the Kashi Vishwanath Mahaprasad box and booked the online Maha Rudrabhishek. The box arrived in Bengaluru in just 48 hours—still fragrant with fresh Banarasi Lal Peda, pure Belpatra, and real sealed Gangajal! The priest performed our Gotra Sankalp on live WhatsApp call. Seeing my mother's tears of joy was priceless.",
    serviceUsed: "Kashi Vishwanath Mahaprasad Box & Maha Rudrabhishek",
    videoDuration: "14:20 Mins Sankalp Recording",
    priestName: "Acharya Ramakant Shastri (Kashi Sanctum)",
    familyGotra: "Kashyap Gotra",
  },
  {
    id: "rev-2",
    name: "Col. Arvind & Meenakshi Deshmukh",
    location: "Pune, Maharashtra",
    dham: "Ayodhya Ram Janmabhoomi",
    rating: 5,
    date: "Received 5 days ago",
    review:
      "The authenticity of this prasad is beyond question. The Besan Laddoo has that unmistakable pure cow desi ghee aroma of Ayodhya mandir kitchens. The brass Charan Paduka and Tulsi Kanthi mala have been placed right inside our home mandir. Also received full WhatsApp video proof showing our name and gotra announced in the Ayodhya temple courtyard. Truly royal Vedic seva!",
    serviceUsed: "Ayodhya Ram Lalla Mahaprasad & Sahasranama Archana",
    videoDuration: "08:45 Mins Sankalp Recording",
    priestName: "Pandit Devendra Pandey (Ayodhya Dham)",
    familyGotra: "Bhardwaj Gotra",
  },
  {
    id: "rev-3",
    name: "Radhika Mathur & Family",
    location: "Kolkata, West Bengal",
    dham: "Vrindavan Banke Bihari Dham",
    rating: 5,
    date: "Received 1 week ago",
    review:
      "When we opened the Banke Bihari Chhappan Bhog box, the entire living room was filled with the divine scent of sandalwood itra and caramelized Mathura peda! The vial of Brajraj sacred dust has given us immense peace. We apply the Gopichandan tilak every morning before our daily pooja. Thank you for making holy Vrindavan accessible to us.",
    serviceUsed: "Banke Bihari Chhappan Bhog & Radha Vallabh Prasad",
    videoDuration: "11:30 Mins Chhappan Bhog Recording",
    priestName: "Goswami Krishnakant Ji (Vrindavan)",
    familyGotra: "Vashishta Gotra",
  },
  {
    id: "rev-4",
    name: "Dr. Gaurav Sharma & Smt. Vandana",
    location: "Jaipur, Rajasthan",
    dham: "Haridwar & Rishikesh Dham",
    rating: 5,
    date: "Received 4 days ago",
    review:
      "We booked the Har Ki Pauri Maha Ganga Aarti sankalp on the occasion of our 25th wedding anniversary. Watching our family names recited by the Vedic priest right as the colossal multi-tiered diyas were lit on Har Ki Pauri was an unforgettable experience. The pure copper flask containing untouched Brahma Kund Gangajal arrived safely vacuum-packed. Highly recommend VedaTirth!",
    serviceUsed: "Har Ki Pauri Maha Ganga Aarti & Brahma Kund Gangajal",
    videoDuration: "16:15 Mins Ganga Aarti Recording",
    priestName: "Pandit Brijmohan Gairola (Ganga Sabha Haridwar)",
    familyGotra: "Gautama Gotra",
  },
];

// FAQs data
const TIRTH_FAQS = [
  {
    question: "How do you guarantee that the Prasad is authentically sourced from the Temple Sanctum?",
    answer:
      "Every single prasad box delivered by VedaTirth is collected directly through certified local temple trusts, authorized sevak networks, and registered priests immediately following the principal daily aartis (Mangala, Rajbhog, and Shringar). We do not use commercial third-party sweets. Each package includes an authorized Temple Sanctum Certificate featuring your family name, consecration seal, and date stamp.",
  },
  {
    question: "How is the Mahaprasad kept completely fresh and Satvik during express delivery?",
    answer:
      "All perishable offerings such as pure milk pedas and desi ghee laddoos are prepared strictly according to traditional satvik guidelines (pure A2 cow ghee, zero preservatives, no onion/garlic, 100% vegetarian). They are vacuum-sealed in multi-layered, food-grade golden boxes within 2 hours of ritual offering. This natural airtight barrier keeps the prasad freshly consecrated with a guaranteed shelf life of 12 to 25 days.",
  },
  {
    question: "How does the Online Vedic Puja & Gotra Sankalp process work?",
    answer:
      "When you book an online puja, our Vedic priests take your Gotra, Nakshatra, Devotee Name, and family members' names. At the auspicious temple muhurat, the priest chants your personal Sankalp directly before the deity sanctum. You can join the live ceremony via a scheduled WhatsApp video call, or receive an unedited, high-definition WhatsApp video recording containing the complete chant, priest darshan, and sanctified offering verification.",
  },
  {
    question: "What facilities are available for elderly parents and senior citizens visiting in person?",
    answer:
      "All four grand Dhaams now have modern senior citizen accommodations. Kashi Vishwanath features direct battery golf-carts from Godowlia to Gate 4 with wheelchair corridor ramps. Ayodhya Ram Mandir provides electric golf shuttles, shaded parikrama resting lounges, and dedicated elderly lanes. Haridwar features the Udan Khatola cable-car for Mansa Devi and Chandi Devi hills. Our in-person Puja booking includes dedicated priest escort assistance to bypass exhausting general queues.",
  },
  {
    question: "Can I send sacred Prasad and holy Gangajal to friends, relatives, or NRIs abroad?",
    answer:
      "Yes! You can specify the recipient's address across India during checkout and include a personalized devotional blessing note. For international devotees residing in the US, UK, Canada, UAE, and Singapore, express international shipping with leakproof, tamper-evident customs-approved seals is available via our express devotee helpline.",
  },
  {
    question: "Is the holy Gangajal untouched and sealed directly at the sacred Ghats?",
    answer:
      "Yes, absolutely. The holy Gangajal provided with Kashi and Haridwar prasad is hand-drawn directly at the sanctified ghats (Brahmavart & Manikarnika in Kashi, and Brahma Kund in Haridwar) during early morning Amrit Vela. It is filtered through traditional 3-stage pure linen mesh into leak-proof food-grade and copper-finish containers without any chemical alteration, preserving its eternal purity.",
  },
];

export default function TirthasPage() {
  const { addToCart, openPujaBooking, setIsCartOpen } = useCart();

  // Active filter tab
  const [activeDhamFilter, setActiveDhamFilter] = useState<string>("all");

  // Sticky navbar observer state
  const [isStickyActive, setIsStickyActive] = useState(false);
  const stickyRef = useRef<HTMLDivElement>(null);

  // FAQ open/close accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inline expanded states (Zero-Modal Architecture)
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(null);

  // Order Prasad Quick Feedback Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Monitor scroll for sticky Dham bar
  useEffect(() => {
    const handleScroll = () => {
      if (stickyRef.current) {
        const top = stickyRef.current.getBoundingClientRect().top;
        setIsStickyActive(top <= 75);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    toast.success(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleOrderPrasadQuick = (product: PrasadItem) => {
    addToCart(product, 1);
    showToast(`🙏 Consecrated "${product.name}" added to your Sacred Thali!`);
  };

  const scrollToDham = (dhamId: string) => {
    setActiveDhamFilter(dhamId);
    if (dhamId === "all") {
      window.scrollTo({ top: 380, behavior: "smooth" });
    } else {
      const element = document.getElementById(`dham-${dhamId}`);
      if (element) {
        const yOffset = -120;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  // Filtered showcases
  const displayedDhams =
    activeDhamFilter === "all"
      ? DHAM_SHOWCASES
      : DHAM_SHOWCASES.filter((dham) => dham.id === activeDhamFilter);

  return (
    <main className="min-h-screen bg-[#FFFDF9] text-[#261612]">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      {/* Floating Sacred Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-4 sm:right-8 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300 max-w-md w-full">
          <div className="bg-[#4A0E0E] text-amber-100 p-4 rounded-2xl shadow-2xl border-2 border-[#D4AF37] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#4A0E0E] flex items-center justify-center font-bold text-sm shadow-xs flex-shrink-0">
                ॐ
              </span>
              <p className="text-xs sm:text-sm font-semibold">{toastMessage}</p>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-[#D4AF37] hover:bg-amber-400 text-[#4A0E0E] text-xs font-bold py-1.5 px-3 rounded-xl whitespace-nowrap cursor-pointer transition shadow-xs"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      {/* 2. Elder Devotee Accessibility Bar */}
      <aside aria-label="Devotee accessibility and helpline tools" className="bg-[#4A0E0E] text-amber-100/90 py-2 px-4 border-b border-[#D4AF37]/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-amber-300 font-bold text-[11px]">
              <DiyaIcon className="w-3.5 h-3.5 text-amber-300" />
              <span>शुभ दर्शन बेला • Live Aarti Darshan Active</span>
            </span>
            <span className="hidden md:inline text-amber-200/60">|</span>
            <span className="hidden md:inline text-amber-200/90 font-medium">
              100% Consecrated Mandir Sanctum Mahaprasad Sourcing
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">

            {/* Toll-Free Devotee Helpline */}
            <a
              href="tel:18008332847"
              className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:text-white transition"
              title="Call Devotee Helpline"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">Toll Free: </span>1800-VEDA-TIRTH
            </a>
          </div>
        </div>
      </aside>

      {/* 3. Royal Page Header with Auspicious Vedic Invocation */}
      <section className="relative py-5 sm:py-8 md:py-10 bg-black text-amber-50 overflow-hidden border-b-4 border-[#D4AF37]">
        {/* Authentic Background Temple Banner - Vivid & Clear */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="w-full h-full bg-cover bg-center opacity-85 scale-105"
            style={{ backgroundImage: `url('/hero_haridwar_dham.jpg')` }}
          />
          {/* Clean Subtle Dark Vignette for Banner Visibility & Legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
        </div>

        {/* Subtle Background Vedic Mandala Geometry */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

        {/* Ambient Divine Glow Diya Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3 sm:space-y-3.5">
          {/* Mangalacharan Sacred Invocation Banner */}
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-3 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#D4AF37]/80 text-amber-200 text-xs sm:text-sm font-semibold shadow-lg mx-auto">
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse flex-shrink-0" />
            <span className="font-devanagari tracking-wider font-bold text-[#D4AF37]">
              <span className="sm:hidden">॥ भारत के चार परम पावन महातीर्थ ॥</span>
              <span className="hidden sm:inline">ॐ नमः शिवाय । सियावर रामचंद्र की जय । राधे राधे । हर हर गंगे</span>
            </span>
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse flex-shrink-0 hidden sm:inline" />
          </div>

          {/* Majestic Royal Heading */}
          <div className="space-y-1 sm:space-y-2 max-w-4xl mx-auto">
            <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
              Sacred Tirth Dhaams{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-[#D4AF37] bg-clip-text text-transparent font-black drop-shadow-md">
                of Holy Bharat
              </span>
            </h1>
            <p className="font-devanagari text-xs sm:text-sm md:text-base text-amber-200 font-semibold tracking-wide drop-shadow-md">
              <span className="sm:hidden">अखण्डमण्डलाकारं व्याप्तं येन चराचरम्</span>
              <span className="hidden sm:inline">अखण्डमण्डलाकारं व्याप्तं येन चराचरम् । भारत के परम पावन महातीर्थ द्वार</span>
            </p>
          </div>

          <p className="hidden sm:block max-w-2xl mx-auto text-xs sm:text-sm text-stone-100 leading-relaxed font-sans drop-shadow-sm font-medium">
            Journey through the primordial spiritual sanctuaries of Sanatana Dharma. Experience authentic daily
            sanctum Aarti schedules, direct temple-sourced prasad delivery with untouched holy Gangajal, and
            perform personal family Gotra Sankalp pujas directly at the deity's lotus feet.
          </p>

          {/* 4 Grand Pillars Summary Badges (Desktop/Tablet) */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 max-w-5xl mx-auto pt-2 sm:pt-3">
            <div className="bg-black/65 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-[#D4AF37]/50 text-left space-y-1 hover:border-[#D4AF37] shadow-lg transition">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <TrishulIcon className="w-4 h-4" />
                <span className="font-serif font-bold text-xs uppercase tracking-wider text-amber-200">
                  Kashi Vishwanath
                </span>
              </div>
              <p className="font-devanagari text-xs text-amber-100/90">
                मोक्ष दायिनी गंगा धारा • ज्योतिर्लिंग
              </p>
            </div>

            <div className="bg-black/65 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-[#D4AF37]/50 text-left space-y-1 hover:border-[#D4AF37] shadow-lg transition">
              <div className="flex items-center gap-2 text-amber-300">
                <BowArrowIcon className="w-4 h-4" />
                <span className="font-serif font-bold text-xs uppercase tracking-wider text-amber-200">
                  Ayodhya Dham
                </span>
              </div>
              <p className="font-devanagari text-xs text-amber-100/90">
                श्री राम लला जन्मभूमि • पावन सरयू
              </p>
            </div>

            <div className="bg-black/65 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-[#D4AF37]/50 text-left space-y-1 hover:border-[#D4AF37] shadow-lg transition">
              <div className="flex items-center gap-2 text-emerald-400">
                <PeacockFeatherIcon className="w-4 h-4" />
                <span className="font-serif font-bold text-xs uppercase tracking-wider text-amber-200">
                  Vrindavan Dham
                </span>
              </div>
              <p className="font-devanagari text-xs text-amber-100/90">
                ठाकुर बांके बिहारी • छप्पन भोग
              </p>
            </div>

            <div className="bg-black/65 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-[#D4AF37]/50 text-left space-y-1 hover:border-[#D4AF37] shadow-lg transition">
              <div className="flex items-center gap-2 text-cyan-300">
                <KalashIcon className="w-4 h-4" />
                <span className="font-serif font-bold text-xs uppercase tracking-wider text-amber-200">
                  Haridwar Ganga Dwar
                </span>
              </div>
              <p className="font-devanagari text-xs text-amber-100/90">
                हर की पौड़ी ब्रह्मकुंड • महा गंगा आरती
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-row items-center justify-center gap-2 sm:gap-3.5 pt-1 sm:pt-2">
            <button
              onClick={() => scrollToDham("kashi")}
              className="bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] hover:from-amber-400 hover:to-amber-300 text-[#4A0E0E] font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-xl text-xs sm:text-sm shadow-xl hover:shadow-amber-500/20 transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <span>Explore The 4 Holy Dhaams</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <a
              href="#tirth-faqs"
              className="hidden sm:flex bg-black/30 hover:bg-black/40 text-amber-200 border border-[#D4AF37]/60 font-semibold px-5 py-3 rounded-xl text-xs sm:text-sm transition items-center gap-2 cursor-pointer"
            >
              <Info className="w-4 h-4 text-[#D4AF37]" />
              <span>Pilgrim Guidelines & FAQs</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Sticky Interactive Dham Navigator Tabs */}
      <div
        ref={stickyRef}
        className={`sticky top-[58px] sm:top-[68px] z-40 w-full transition-all duration-300 ${
          isStickyActive
            ? "bg-[#FFFDF9]/95 backdrop-blur-md shadow-md border-b-2 border-[#D4AF37]"
            : "bg-[#F7F1E5] border-b border-[#D4AF37]/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-1.5 sm:space-x-2 flex-nowrap min-w-max">
            <span className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider hidden lg:inline mr-2 flex-shrink-0">
              Select Holy Dham:
            </span>

            <button
              onClick={() => scrollToDham("all")}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeDhamFilter === "all"
                  ? "bg-[#4A0E0E] text-white shadow-md ring-2 ring-[#D4AF37]"
                  : "bg-white hover:bg-amber-50 text-stone-700 border border-stone-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>All 4 Dhaams (समस्त धाम)</span>
            </button>

            <button
              onClick={() => scrollToDham("kashi")}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeDhamFilter === "kashi"
                  ? "bg-[#4A0E0E] text-white shadow-md ring-2 ring-[#D4AF37]"
                  : "bg-white hover:bg-amber-50 text-stone-700 border border-stone-200"
              }`}
            >
              <TrishulIcon className="w-3.5 h-3.5 text-amber-500" />
              <span>Kashi Vishwanath</span>
            </button>

            <button
              onClick={() => scrollToDham("ayodhya")}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeDhamFilter === "ayodhya"
                  ? "bg-[#4A0E0E] text-white shadow-md ring-2 ring-[#D4AF37]"
                  : "bg-white hover:bg-amber-50 text-stone-700 border border-stone-200"
              }`}
            >
              <BowArrowIcon className="w-3.5 h-3.5 text-orange-500" />
              <span>Ayodhya Ram Mandir</span>
            </button>

            <button
              onClick={() => scrollToDham("vrindavan")}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeDhamFilter === "vrindavan"
                  ? "bg-[#4A0E0E] text-white shadow-md ring-2 ring-[#D4AF37]"
                  : "bg-white hover:bg-amber-50 text-stone-700 border border-stone-200"
              }`}
            >
              <PeacockFeatherIcon className="w-3.5 h-3.5 text-emerald-600" />
              <span>Vrindavan Banke Bihari</span>
            </button>

            <button
              onClick={() => scrollToDham("haridwar")}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeDhamFilter === "haridwar"
                  ? "bg-[#4A0E0E] text-white shadow-md ring-2 ring-[#D4AF37]"
                  : "bg-white hover:bg-amber-50 text-stone-700 border border-stone-200"
              }`}
            >
              <KalashIcon className="w-3.5 h-3.5 text-teal-600" />
              <span>Haridwar & Rishikesh</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <Link
              href="/puja-booking"
              className="bg-gradient-to-r from-[#E65100] to-[#BF360C] hover:from-[#BF360C] hover:to-[#E65100] text-white text-xs font-bold py-2 px-3.5 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5 text-amber-200" />
              <span>Book Online Puja</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 5. The 4 Grand Holy Dhaams Showcases */}
      <section className="py-6 sm:py-12 space-y-8 sm:space-y-12 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
        {displayedDhams.map((dham, index) => {
          // Get products belonging to this dham
          const dhamProducts = PRASAD_PRODUCTS.filter((p) =>
            dham.associatedPrasadIds.includes(p.id)
          );

          // Get puja belonging to this dham
          const dhamPuja = ACTIVE_PUJAS.find((pu) => pu.id === dham.associatedPujaId);

          return (
            <article
              key={dham.id}
              id={`dham-${dham.id}`}
              className="scroll-mt-32 rounded-none sm:rounded-3xl bg-white border-y-2 sm:border-2 border-[#D4AF37]/60 shadow-xl overflow-hidden hover:border-[#D4AF37] transition-all"
            >
              {/* Dham Top Grand Header with Devanagari Banner */}
              <div className="bg-gradient-to-r from-[#4A0E0E] via-[#621414] to-[#4A0E0E] text-amber-100 px-3.5 sm:px-8 py-5 sm:py-8 border-b-2 border-[#D4AF37] relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-6">
                  {dham.id === "kashi" && <TrishulIcon className="w-48 h-48 text-[#D4AF37]" />}
                  {dham.id === "ayodhya" && <BowArrowIcon className="w-48 h-48 text-[#D4AF37]" />}
                  {dham.id === "vrindavan" && <PeacockFeatherIcon className="w-48 h-48 text-[#D4AF37]" />}
                  {dham.id === "haridwar" && <KalashIcon className="w-48 h-48 text-[#D4AF37]" />}
                </div>

                <div className="relative z-10 space-y-4 max-w-4xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#4A0E0E] font-bold text-xs flex items-center justify-center shadow-xs">
                      {index + 1}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#2B0808] border border-[#D4AF37]/60 text-amber-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{dham.location}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#2B0808] border border-amber-500/40 text-amber-200 text-xs font-semibold">
                      {dham.river}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                      {dham.title}
                    </h2>
                    <p className="font-devanagari text-lg sm:text-xl text-amber-300 font-bold mt-1">
                      {dham.hindiTitle}
                    </p>
                  </div>

                  {/* Sacred Devanagari Mantra Card */}
                  <div className="bg-[#2B0808]/90 p-3.5 sm:p-5 rounded-2xl border border-[#D4AF37]/70 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                      <DiyaIcon className="w-4 h-4 text-[#D4AF37]" />
                      <span>परम पावन मन्त्र • Sacred Consecrated Invocation</span>
                    </div>
                    <p className="font-devanagari text-base sm:text-xl font-bold text-amber-100 leading-relaxed">
                      {dham.mantraDevanagari}
                    </p>
                    <p className="text-xs text-amber-200/80 italic">
                      "{dham.mantraMeaning}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Dham Body Content - Zero Waste Mobile Left/Right Padding */}
              <div className="px-2 sm:px-8 py-5 sm:py-8 space-y-8 sm:space-y-10">
                {/* Visual Overview Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Real Public Image with Royal Golden Arch Frame */}
                  <div className="lg:col-span-5 relative group">
                    <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={dham.heroImage}
                        alt={`${dham.title} Temple`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Image Overlays */}
                      <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#4A0E0E]/90 text-amber-300 font-bold text-[11px] border border-[#D4AF37]/60 shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Sanctum Authorized Seva</span>
                        </span>
                        <p className="font-serif font-bold text-base text-amber-100">
                          {dham.deity}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Narrative & Highlights */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                        Spiritual Glory & Sanctity
                      </h3>
                      <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                        {dham.summary}
                      </p>
                      <p className="text-stone-600 text-xs sm:text-sm leading-relaxed italic bg-amber-50/80 p-3 rounded-xl border border-amber-200">
                        {dham.spiritualSignificance}
                      </p>
                    </div>

                    {/* Highlights bullet list */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-serif text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Key Pilgrimage Dimensions:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-800">
                        {dham.highlights.map((h, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 bg-[#FFFDF9] p-2.5 rounded-xl border border-stone-200 shadow-2xs"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#E65100] flex-shrink-0 mt-0.5" />
                            <span className="leading-snug">{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 1. Daily Aarti & Darshan Schedule Table */}
                <div className="space-y-4 pt-4 border-t border-stone-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#E65100]" />
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#261612]">
                          Daily Sanctum Aarti & Darshan Timetable
                        </h3>
                      </div>
                      <p className="text-xs text-stone-500 font-devanagari mt-0.5">
                        दैनिक आरती एवं दर्शन समय-सारणी (Verified Temple Trust Schedule)
                      </p>
                    </div>

                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5 w-fit">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Updated for Current Tithi</span>
                    </span>
                  </div>

                  {/* Responsive Table / Card Container */}
                  <div className="overflow-x-auto border-2 border-[#D4AF37]/40 rounded-2xl shadow-xs">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#4A0E0E] text-amber-100 uppercase text-[11px] font-bold tracking-wider border-b border-[#D4AF37]/50">
                        <tr>
                          <th className="py-3 px-4">Aarti & Seva (आरती)</th>
                          <th className="py-3 px-4">Timings (समय)</th>
                          <th className="py-3 px-4 hidden md:table-cell">Spiritual Significance</th>
                          <th className="py-3 px-4">Devotee Darshan Tip</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-100/60 bg-[#FFFDF9]">
                        {dham.aartiSchedule.map((aarti, aIdx) => (
                          <tr key={aIdx} className="hover:bg-amber-50/60 transition">
                            <td className="py-3.5 px-4">
                              <p className="font-serif font-bold text-[#4A0E0E] text-sm">
                                {aarti.name}
                              </p>
                              <p className="font-devanagari text-xs text-stone-500 font-medium">
                                {aarti.hindiName}
                              </p>
                              <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-[#7A1B1B]">
                                {aarti.period}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap font-bold text-[#E65100]">
                              {aarti.timing}
                            </td>
                            <td className="py-3.5 px-4 text-stone-600 text-xs hidden md:table-cell max-w-xs">
                              {aarti.description}
                            </td>
                            <td className="py-3.5 px-4 text-stone-700 text-xs">
                              <div className="flex items-start gap-1.5">
                                <Info className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                                <span>{aarti.darshanTip}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Sanctified Prasad Offerings from this Dham */}
                <div className="space-y-4 pt-4 border-t border-stone-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-[#E65100]" />
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#261612]">
                          Sanctified Prasad Boxes Available for Home Delivery
                        </h3>
                      </div>
                      <p className="text-xs text-stone-500">
                        Prepared under strict Vedic Satvik guidelines • Includes Consecrated Gangajal & Raksha Sutra
                      </p>
                    </div>

                    <Link
                      href="/#prasad-catalog"
                      className="text-xs font-bold text-[#E65100] hover:text-[#BF360C] flex items-center gap-1 transition"
                    >
                      <span>View Complete Prasad Catalog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Prasad Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {dhamProducts.map((product) => (
                      <div
                        key={product.id}
                        className="bg-white rounded-2xl border-2 border-amber-200 hover:border-[#D4AF37] p-3.5 sm:p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                      >
                        <div className="flex gap-4">
                          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 border border-amber-200 bg-amber-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.images[0] || "/hero_prasad_box.jpg"}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-[#7A1B1B] uppercase tracking-wider">
                              {product.badge || "Sanctified Prasad"}
                            </span>
                            <h4 className="font-serif font-bold text-sm sm:text-base text-[#261612] truncate">
                              {product.name}
                            </h4>
                            <p className="font-devanagari text-xs text-stone-500 truncate">
                              {product.hindiName}
                            </p>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="font-extrabold text-base sm:text-lg text-[#E65100]">
                                ₹{product.price}
                              </span>
                              <span className="text-xs text-stone-400 line-through">
                                ₹{product.originalPrice}
                              </span>
                              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                In Stock
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Inclusions summary */}
                        <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1">
                          <p className="font-bold text-stone-700 text-[11px] uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                            <span>Sacred Inclusions:</span>
                          </p>
                          <p className="text-[11px] line-clamp-2">
                            {product.inclusions.map((inc) => inc.title).join(" • ")}
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2.5 pt-1">
                          <button
                            onClick={() => handleOrderPrasadQuick(product)}
                            className="flex-1 bg-gradient-to-r from-[#E65100] to-[#FF6F00] hover:from-[#BF360C] hover:to-[#E65100] text-white py-2.5 px-4 rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-amber-200" />
                            <span>Order Prasad Box</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setExpandedProductId((prev) => (prev === product.id ? null : product.id))}
                            className="px-3 py-2.5 rounded-xl border border-amber-300 hover:bg-amber-50 text-stone-700 text-xs font-semibold transition cursor-pointer flex items-center gap-1"
                            title="View Prasad Box Details & Inclusions"
                            aria-expanded={expandedProductId === product.id}
                          >
                            {expandedProductId === product.id ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5 text-[#7A1B1B]" />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5 text-[#7A1B1B]" />
                                <span>Details</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Inline Expandable Inclusions Tray (Zero-Modal Architecture) */}
                        {expandedProductId === product.id && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-[#FAF5EB] border border-[#D4AF37]/60 text-xs text-stone-700 space-y-2.5 animate-in fade-in duration-200">
                            <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-amber-200">
                              <span className="font-bold text-[#7A1B1B] flex items-center gap-1">
                                <Package className="w-3.5 h-3.5 text-[#E65100]" />
                                Weight: {product.packageWeight}
                              </span>
                              <span className="font-semibold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md border border-emerald-300">
                                Shelf Life: {product.shelfLifeDays} Days
                              </span>
                            </div>

                            <div>
                              <p className="font-bold text-[#261612] text-[11px] mb-1 font-serif">
                                Consecrated Box Inclusions:
                              </p>
                              <ul className="space-y-1">
                                {product.inclusions.map((inc, i) => (
                                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-stone-600">
                                    <span className="text-[#E65100] font-bold text-xs leading-none">ॐ</span>
                                    <span>
                                      <strong>{inc.title}</strong> — {inc.desc}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-1.5 border-t border-amber-200/80 flex items-center justify-between text-[11px]">
                              <span className="text-stone-500">Satvik & FSSAI Certified</span>
                              <Link
                                href={`/prasad#product-${product.id}`}
                                className="font-bold text-[#7A1B1B] hover:text-[#961F1F] inline-flex items-center gap-1 underline underline-offset-2"
                              >
                                <span>Full Prasad View</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Live Vedic Puja Seva Available */}
                {dhamPuja && (
                  <div className="space-y-4 pt-4 border-t border-stone-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Flame className="w-5 h-5 text-[#E65100]" />
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#261612]">
                            Live Vedic Puja & Personalized Gotra Sankalp
                          </h3>
                        </div>
                        <p className="text-xs text-stone-500">
                          Performed by Authorized Temple Priests with Live WhatsApp Video Call & Recorded Proof
                        </p>
                      </div>

                      <span className="text-[11px] font-bold text-[#7A1B1B] bg-amber-100 px-3 py-1 rounded-full border border-[#D4AF37] flex items-center gap-1.5 w-fit">
                        <Video className="w-3.5 h-3.5 text-[#E65100]" />
                        <span>WhatsApp Video Proof Guaranteed</span>
                      </span>
                    </div>

                    {/* Puja Banner Card */}
                    <div className="bg-gradient-to-r from-[#2B0808] to-[#4A0E0E] text-amber-100 rounded-2xl border-2 border-[#D4AF37] p-4 sm:p-6 shadow-md flex flex-col lg:flex-row items-center justify-between gap-6">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#D4AF37] text-[#4A0E0E] uppercase tracking-wider">
                            {dhamPuja.tag}
                          </span>
                          <span className="text-xs text-amber-200/80">
                            Duration: {dhamPuja.duration}
                          </span>
                        </div>
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-white">
                          {dhamPuja.title}
                        </h4>
                        <p className="font-devanagari text-xs text-amber-300">
                          {dhamPuja.hindiTitle}
                        </p>
                        <p className="text-xs text-amber-100/80 max-w-2xl leading-relaxed">
                          {dhamPuja.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-amber-200 pt-1">
                          <span className="flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-[#D4AF37]" /> Personalized Sankalp in Your Gotra
                          </span>
                          <span className="flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-[#D4AF37]" /> Includes Full Mahaprasad Box Delivery
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 w-full lg:w-auto">
                        <div className="text-center lg:text-right">
                          <p className="text-[11px] text-amber-200/70 uppercase">Starting From</p>
                          <p className="font-serif text-2xl font-black text-[#D4AF37]">
                            ₹{dhamPuja.startingPrice}
                          </p>
                        </div>
                        <Link
                          href={`/puja-booking?puja=${dhamPuja.id}&mode=online`}
                          className="w-full sm:w-auto bg-gradient-to-r from-[#D4AF37] via-amber-300 to-[#D4AF37] hover:bg-amber-300 text-[#4A0E0E] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Flame className="w-4 h-4 text-[#4A0E0E]" />
                          <span>Book Puja Now</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Best Time to Visit & Senior Citizen Accessibility */}
                <div className="space-y-4 pt-4 border-t border-stone-200 bg-[#FFFDF9] p-4 sm:p-5 rounded-2xl border border-stone-200">
                  <h4 className="font-serif text-base font-bold text-[#4A0E0E] flex items-center gap-2">
                    <Sun className="w-4 h-4 text-[#D4AF37]" />
                    <span>Pilgrim Travel Guide & Senior Citizen Accessibility</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-stone-700">
                    <div className="space-y-1">
                      <p className="font-bold text-stone-900 uppercase text-[10px] tracking-wider text-amber-800">
                        Best Time to Visit:
                      </p>
                      <p className="leading-relaxed">{dham.bestTimeToVisit.idealMonths}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-stone-900 uppercase text-[10px] tracking-wider text-amber-800">
                        Auspicious Tithis & Melas:
                      </p>
                      <p className="leading-relaxed">
                        {dham.bestTimeToVisit.auspiciousTithis.join(" • ")}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-stone-900 uppercase text-[10px] tracking-wider text-amber-800">
                        Elderly & Wheelchair Support:
                      </p>
                      <p className="leading-relaxed">{dham.bestTimeToVisit.seniorCitizenTips}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-stone-900 uppercase text-[10px] tracking-wider text-amber-800">
                        Flight & Train Connectivity:
                      </p>
                      <p className="leading-relaxed">{dham.bestTimeToVisit.connectivity}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 6. Devotee Pilgrimage Testimonials & WhatsApp Video Proof */}
      <section className="py-6 sm:py-10 bg-gradient-to-b from-[#F7F1E5] via-[#FFFDF9] to-[#F7F1E5] border-t-2 border-b-2 border-[#D4AF37]/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider border border-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>100% Verified Devotee Experiences</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612]">
              Blessed Families & WhatsApp Video Proof
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
              Hear from devoted families across India and the globe who received authentic Mahaprasad and performed
              live Gotra Sankalp pujas through VedaTirth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {DEVOTEE_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white p-6 rounded-3xl border-2 border-amber-200/80 shadow-md hover:border-[#D4AF37] transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#4A0E0E] to-[#7A1B1B] text-amber-200 font-serif font-bold flex items-center justify-center text-sm shadow-xs border border-[#D4AF37]">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-sm sm:text-base text-[#261612]">
                          {t.name}
                        </h4>
                        <p className="text-xs text-stone-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#D4AF37]" /> {t.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                    "{t.review}"
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-stone-100">
                  <div className="flex flex-wrap items-center justify-between text-[11px] text-stone-500 gap-1">
                    <span className="font-semibold text-[#7A1B1B]">{t.serviceUsed}</span>
                    <span className="bg-amber-50 px-2 py-0.5 rounded text-stone-600 font-medium">{t.date}</span>
                  </div>

                  {/* WhatsApp Video Proof Button (Zero-Modal Inline Player) */}
                  <button
                    type="button"
                    onClick={() => setExpandedVideoId((prev) => (prev === t.id ? null : t.id))}
                    className="w-full bg-gradient-to-r from-emerald-50 to-teal-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold py-2.5 px-3 rounded-xl border border-emerald-300 transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                    aria-expanded={expandedVideoId === t.id}
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-700 fill-emerald-700" />
                    <span>{expandedVideoId === t.id ? "Hide Video Proof Player" : `Watch WhatsApp Video Proof (${t.videoDuration})`}</span>
                  </button>

                  {/* Inline Embedded WhatsApp Video Proof (Zero-Modal Architecture) */}
                  {expandedVideoId === t.id && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-[#1C0605] border-2 border-[#D4AF37] text-white space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#D4AF37]/40">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#4A0E0E] text-[10px] font-bold flex items-center justify-center">ॐ</span>
                          <span className="font-serif font-bold text-amber-200">{t.dham} Sanctum Proof</span>
                        </div>
                        <span className="text-[10px] text-emerald-400 font-mono">1080p Consecration Record</span>
                      </div>

                      <div className="relative aspect-video rounded-xl overflow-hidden bg-stone-950 border border-[#D4AF37]/40 flex items-center justify-center group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            t.dham.includes("Kashi")
                              ? "/hero_kashi_temple.jpg"
                              : t.dham.includes("Ayodhya")
                              ? "/hero_ayodhya_mandir.jpg"
                              : t.dham.includes("Vrindavan")
                              ? "/hero_vrindavan_dham.jpg"
                              : "/hero_haridwar_dham.jpg"
                          }
                          alt={`${t.name} Ceremony Preview`}
                          className="w-full h-full object-cover opacity-65"
                        />
                        <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center p-3 text-center">
                          <div className="w-11 h-11 rounded-full bg-[#D4AF37] text-[#4A0E0E] flex items-center justify-center shadow-lg mb-1.5">
                            <Play className="w-5 h-5 fill-[#4A0E0E] ml-0.5" />
                          </div>
                          <p className="font-serif font-bold text-amber-100 text-xs">
                            {t.priestName} chanting Sanctum Sankalp
                          </p>
                          <p className="text-[10px] text-amber-200/80">
                            Reciting {t.name}'s Family Gotra ({t.familyGotra})
                          </p>
                        </div>
                        <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-0.5 rounded text-[9px] text-amber-300 font-mono flex items-center gap-1 border border-[#D4AF37]/30">
                          <Clock className="w-2.5 h-2.5 text-[#D4AF37]" />
                          <span>Time-Stamped Sanctum Recording</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px] bg-white/10 p-2.5 rounded-xl border border-white/10 text-amber-100">
                        <div>
                          <span className="text-amber-300 block font-bold">Authorized Archaka:</span>
                          <span>{t.priestName}</span>
                        </div>
                        <div>
                          <span className="text-amber-300 block font-bold">Devotee Gotra:</span>
                          <span>{t.familyGotra}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Tirth Pilgrimage & Sanctity FAQs Accordion */}
      <section id="tirth-faqs" className="py-6 sm:py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-[#7A1B1B] font-bold text-xs uppercase tracking-wider border border-[#D4AF37]">
            <HelpCircle className="w-3.5 h-3.5 text-[#E65100]" />
            <span>Devotee Inquiries & Pilgrimage Guidance</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612]">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm max-w-xl mx-auto">
            Everything you need to know about our authentic Mandir sanctum prasad delivery, online Vedic pujas,
            and elder citizen travel guidance.
          </p>
        </div>

        <div className="space-y-3">
          {TIRTH_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border-2 border-stone-200 bg-white overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-[#261612] hover:text-[#E65100] transition cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#E65100] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 bg-[#FFFDF9]">
                    <p className="pl-9">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Final Devotee Help & Reassurance Banner */}
      <section className="bg-gradient-to-r from-[#2B0808] via-[#4A0E0E] to-[#2B0808] text-amber-100 py-10 px-4 sm:px-6 lg:px-8 border-t-2 border-[#D4AF37]">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-amber-300 text-xs font-semibold">
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Need Help Booking for Elder Parents?</span>
          </div>

          <h3 className="font-serif text-xl sm:text-3xl font-bold text-white">
            Speak Directly with our Certified Temple Sevaks
          </h3>

          <p className="text-xs sm:text-sm text-amber-200/80 max-w-2xl mx-auto leading-relaxed">
            Whether you need assistance choosing an auspicious Gotra Sankalp date, custom prasad box requirements
            for Griha Pravesh or weddings, or physical VIP darshan tokens for senior citizens, our sevaks are here to assist.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="tel:18008332847"
              className="bg-[#D4AF37] hover:bg-amber-400 text-[#4A0E0E] font-bold text-xs sm:text-sm py-3 px-6 rounded-xl transition shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#4A0E0E]" />
              <span>Call Toll-Free: 1800-VEDA-TIRTH (1800-833-2847)</span>
            </a>
            <Link
              href="/puja-booking"
              className="bg-black/30 hover:bg-black/50 text-amber-200 border border-[#D4AF37]/60 font-semibold text-xs sm:text-sm py-3 px-5 rounded-xl transition flex items-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Book Online Vedic Puja</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Sacred Vedic Footer */}
      <VedicFooter />

      {/* 11. Interactive Drawers */}
      <CartDrawer />
    </main>
  );
}
