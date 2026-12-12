export interface PrasadItem {
  id: string;
  name: string;
  hindiName: string;
  slug: string;
  destination: "kashi" | "ayodhya" | "vrindavan" | "haridwar" | "shani-shingnapur";
  templeName: string;
  hindiTempleName: string;
  shortDesc: string;
  longDesc: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  shelfLifeDays: number;
  packageWeight: string;
  badge?: string;
  images: string[];
  inclusions: {
    icon: string;
    title: string;
    desc: string;
  }[];
  spiritualSignificance: string;
  sourcingDetails: string;
  itemType?: "prasad" | "chadhava";
}

export interface DestinationInfo {
  id: "kashi" | "ayodhya" | "vrindavan" | "haridwar";
  name: string;
  hindiName: string;
  mantra: string;
  tagline: string;
  description: string;
  mainDeity: string;
  heroImage: string;
  templesCount: number;
  pilgrimCountYearly: string;
  colorTheme: string;
  iconName: string;
}

export interface PujaPreviewItem {
  id: string;
  title: string;
  hindiTitle: string;
  destination: "kashi" | "ayodhya" | "vrindavan" | "haridwar" | "shani-shingnapur";
  temple: string;
  duration: string;
  description: string;
  startingPrice: number;
  onlinePrice: number;
  inPersonPrice: number;
  includesPrasad: boolean;
  image: string;
  tag: string;
}

export const DESTINATIONS: DestinationInfo[] = [
  {
    id: "kashi",
    name: "Kashi (Varanasi)",
    hindiName: "श्री काशी विश्वनाथ धाम",
    mantra: "ॐ नमः शिवाय",
    tagline: "The Eternal City of Lord Shiva & Moksha",
    description:
      "Perched on the sacred crescent of Maa Ganga, Kashi is the eternal abode of Mahadev. Receive sacred Bhasma, Belpatra, Lal Peda, and Holy Gangajal blessed at the Jyotirlinga sanctum.",
    mainDeity: "Lord Shiva (Kashi Vishwanath)",
    heroImage: "/hero_kashi_temple.jpg",
    templesCount: 3000,
    pilgrimCountYearly: "70M+",
    colorTheme: "from-amber-700 via-orange-600 to-amber-900",
    iconName: "Flame",
  },
  {
    id: "ayodhya",
    name: "Ayodhya Dham",
    hindiName: "श्री अयोध्या धाम",
    mantra: "सियावर रामचन्द्र की जय",
    tagline: "Sacred Janmabhoomi of Maryada Purushottam",
    description:
      "The divine birthplace of Prabhu Shri Ram on the banks of the sacred Sarayu. Receive sanctified Besan Laddoo, holy Sarayu Jal, Tulsi mala, and Ram Lalla Charan Paduka replica.",
    mainDeity: "Prabhu Shri Ram (Ram Lalla)",
    heroImage: "/hero_ayodhya_mandir.jpg",
    templesCount: 1200,
    pilgrimCountYearly: "50M+",
    colorTheme: "from-amber-600 via-yellow-600 to-amber-800",
    iconName: "Sun",
  },
  {
    id: "vrindavan",
    name: "Vrindavan & Mathura",
    hindiName: "श्री वृन्दावन धाम",
    mantra: "राधे राधे",
    tagline: "The Divine Leela Sthali of Thakur Banke Bihari",
    description:
      "The land of divine love, flute melodies, and sacred Yamuna ghats. Receive authentic Mathura Peda, Brajraj sacred dust, Radha Rani Chandan, and Chhappan Bhog offerings.",
    mainDeity: "Thakur Shri Banke Bihari Ji",
    heroImage: "/hero_vrindavan_dham.jpg",
    templesCount: 5000,
    pilgrimCountYearly: "40M+",
    colorTheme: "from-emerald-700 via-teal-600 to-amber-700",
    iconName: "Flower2",
  },
  {
    id: "haridwar",
    name: "Haridwar & Rishikesh",
    hindiName: "श्री हरिद्वार एवं ऋषिकेश धाम",
    mantra: "हर हर गंगे • नमामि गंगे",
    tagline: "Devbhumi Ganga Dwar & Yoga Kshetra",
    description:
      "The sacred threshold where Maa Ganga descends from the Himalayas. Receive consecrated Har Ki Pauri Brahma Kund Gangajal, Mansa Devi Raksha Sutra, and Chandi Devi dry prasad blessed during the evening Maha Aarti.",
    mainDeity: "Maa Ganga & Devadhidev Mahadev",
    heroImage: "/hero_haridwar_dham.jpg",
    templesCount: 1800,
    pilgrimCountYearly: "45M+",
    colorTheme: "from-teal-800 via-cyan-700 to-amber-800",
    iconName: "Waves",
  },
];

export const PRASAD_PRODUCTS: PrasadItem[] = [];

export const ACTIVE_PUJAS: PujaPreviewItem[] = [
  {
    id: "rudrabhishek-kashi",
    title: "Maha Rudrabhishek with Ganga Jal & Bilva Patra",
    hindiTitle: "श्री काशी विश्वनाथ महा रुद्राभिषेक",
    destination: "kashi",
    temple: "Shri Kashi Vishwanath Dham",
    duration: "60-90 Mins",
    description:
      "Perform potent Vedic Rudrabhishek chanting all 11 Anuvakas of Sri Rudram in your family name and Gotra directly at the Jyotirlinga sanctum. Available both remotely (Live WhatsApp Video) and in-person with VIP temple entry.",
    startingPrice: 2100,
    onlinePrice: 2100,
    inPersonPrice: 3500,
    includesPrasad: true,
    image: "/hero_kashi_temple.jpg",
    tag: "Most Popular Puja",
  },
  {
    id: "ram-lalla-archana",
    title: "Shri Ram Lalla Sahasranama Archana & Pushpanjali",
    hindiTitle: "श्री राम लला सहस्रनाम अर्चना",
    destination: "ayodhya",
    temple: "Shri Ram Janmabhoomi Mandir",
    duration: "45 Mins",
    description:
      "1008 holy names of Prabhu Shri Ram chanted with fragrant Tulsi and lotus flowers dedicated with your personal Sankalp. Choose between remote Live Darshan or in-person temple priest assistance.",
    startingPrice: 1501,
    onlinePrice: 1501,
    inPersonPrice: 2800,
    includesPrasad: true,
    image: "/hero_ayodhya_mandir.jpg",
    tag: "Ram Janmabhoomi",
  },
  {
    id: "banke-bihari-chhappan-bhog-seva",
    title: "Thakur Banke Bihari Chhappan Bhog & Shringar Seva",
    hindiTitle: "बांके बिहारी जी छप्पन भोग एवं विशेष शृंगार",
    destination: "vrindavan",
    temple: "Shri Banke Bihari Ji Mandir",
    duration: "Full Day Seva",
    description:
      "Special dedication of devotional sweets, fresh rose garlands, and chandan tilak offered during Rajbhog Darshan. Available as an online offering or personal physical visit with priest seva.",
    startingPrice: 3100,
    onlinePrice: 3100,
    inPersonPrice: 5100,
    includesPrasad: true,
    image: "/hero_vrindavan_dham.jpg",
    tag: "Supreme Devotion",
  },
  {
    id: "ganga-aarti-sankalp-haridwar",
    title: "Maha Ganga Aarti Sankalp & Navagraha Shanti Seva",
    hindiTitle: "हर की पौड़ी महा गंगा आरती एवं नवग्रह शांति संकल्प",
    destination: "haridwar",
    temple: "Har Ki Pauri Ghat, Haridwar",
    duration: "45-60 Mins",
    description:
      "Participate in the world-renowned Har Ki Pauri evening Maha Ganga Aarti with personalized family Gotra Sankalp and deepdaan. Watch live via WhatsApp video call and receive consecrated Gangajal & prasad at home.",
    startingPrice: 1800,
    onlinePrice: 1800,
    inPersonPrice: 3100,
    includesPrasad: true,
    image: "/hero_haridwar_dham.jpg",
    tag: "Devbhumi Moksha",
  },
];

export const UPCOMING_PUJAS = ACTIVE_PUJAS;
