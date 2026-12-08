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
    mantra: "सियावर रामचंद्र की जय",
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

export const PRASAD_PRODUCTS: PrasadItem[] = [
  {
    id: "kashi-vishwanath-mahaprasad",
    name: "Kashi Vishwanath Mahaprasad Box",
    hindiName: "श्री काशी विश्वनाथ महाप्रसाद",
    slug: "kashi-vishwanath-mahaprasad",
    destination: "kashi",
    templeName: "Shri Kashi Vishwanath Jyotirlinga Mandir",
    hindiTempleName: "श्री काशी विश्वनाथ ज्योतिर्लिंग मंदिर",
    shortDesc:
      "Authentic sacred prasad box sanctified during the Mahadev Shringar Aarti, featuring pure Banarasi Lal Peda, blessed Bhasma, Belpatra, and sealed Holy Ganga Jal.",
    longDesc:
      "Experience the eternal divinity of Mahadev directly at your home altar. Sourced fresh through certified temple sevadars, each box is prepared under strict Vedic purity guidelines, sprinkled with sacred Gangajal, and vacuum-sealed in a food-safe golden presentation box.",
    price: 551,
    originalPrice: 751,
    rating: 4.96,
    reviewCount: 1420,
    inStock: true,
    shelfLifeDays: 14,
    packageWeight: "450 grams",
    badge: "Most Auspicious • सर्वाधिक पूजित",
    images: [
      "/hero_prasad_box.jpg",
      "/hero_kashi_temple.jpg",
    ],
    inclusions: [
      {
        icon: "Candy",
        title: "Banarasi Lal Peda (200g)",
        desc: "Slow-roasted pure milk mawa peda infused with green cardamom and pure desi ghee.",
      },
      {
        icon: "Droplets",
        title: "Sanctified Ganga Jal (50ml)",
        desc: "Directly sealed from the Brahmavart Ghat, blessed at the Jyotirlinga sanctum.",
      },
      {
        icon: "Sparkles",
        title: "Bhasma Aarti Sacred Vibhuti",
        desc: "Sanctified holy bhasma from the morning Mangala & Bhasma Aarti.",
      },
      {
        icon: "Leaf",
        title: "Blessed Belpatra & Rudraksha Bead",
        desc: "Offered on the Shivling with personalized family Sankalp chants.",
      },
      {
        icon: "Scroll",
        title: "Personalized Blessing Certificate",
        desc: "Printed certificate with your family Gotra & consecrated temple seal.",
      },
    ],
    spiritualSignificance:
      "Receiving prasad from Kashi Vishwanath is believed to destroy all accumulated sins (Kashi-vasi Moksha) and bring peace, longevity, and spiritual liberation to the household.",
    sourcingDetails:
      "Collected daily by dedicated sevaks following dawn rituals, certified food-grade packaging under hygienic conditions.",
  },
  {
    id: "ayodhya-ram-lalla-prasad",
    name: "Ayodhya Ram Lalla Mahaprasad Box",
    hindiName: "श्री राम लला जन्मभूमि महाप्रसाद",
    slug: "ayodhya-ram-lalla-prasad",
    destination: "ayodhya",
    templeName: "Shri Ram Janmabhoomi Mandir",
    hindiTempleName: "श्री राम जन्मभूमि मंदिर, अयोध्या",
    shortDesc:
      "Sanctified offering from the sanctum sanctorum of Prabhu Shri Ram Lalla, including pure Desi Ghee Besan Laddoo, holy Sarayu water, Tulsi mala, and Ram Yantra.",
    longDesc:
      "Bring home the sacred euphoria of Ram Janmabhoomi. Sanctified in the newly consecrated grand temple of Ayodhya, this divine box carries the fragrance of Maryada Purushottam's divine blessings.",
    price: 601,
    originalPrice: 851,
    rating: 4.98,
    reviewCount: 2890,
    inStock: true,
    shelfLifeDays: 12,
    packageWeight: "500 grams",
    badge: "Bestseller • जन-जन की आस्था",
    images: [
      "/prasad_ayodhya_ram_lalla.jpg",
    ],
    inclusions: [
      {
        icon: "Candy",
        title: "Ayodhya Pure Ghee Besan Laddoo (250g)",
        desc: "Prepared in pure cow ghee and roasted gram flour according to ancient royal recipe.",
      },
      {
        icon: "Droplets",
        title: "Holy Sarayu Jal (50ml)",
        desc: "Sacred waters of the Sarayu river where Prabhu Ram performed his divine leelas.",
      },
      {
        icon: "Disc",
        title: "Silver-Plated Ram Lalla Charan Paduka Yantra",
        desc: "Consecrated yantra for your home temple pooja mandir.",
      },
      {
        icon: "CircleDot",
        title: "Sacred Tulsi Kanthi Mala",
        desc: "Handcrafted natural Tulsi wood mala touched to Ram Lalla's lotus feet.",
      },
      {
        icon: "Ribbon",
        title: "Sacred Ayodhya Raksha Sutra (Kalava)",
        desc: "Protective thread consecrated in the sanctum sanctorum.",
      },
    ],
    spiritualSignificance:
      "Prasad from Shri Ram Lalla infuses the home with righteous harmony, courage, family prosperity, and protection from negative energies.",
    sourcingDetails:
      "Direct authorized sourcing through local verified kitchen sevas adhering to strict Satvik parameters.",
  },
  {
    id: "vrindavan-banke-bihari-chhappan-bhog",
    name: "Banke Bihari Chhappan Bhog Prasad",
    hindiName: "ठाकुर बांके बिहारी छप्पन भोग प्रसाद",
    slug: "vrindavan-banke-bihari-chhappan-bhog",
    destination: "vrindavan",
    templeName: "Shri Banke Bihari Ji Mandir, Vrindavan",
    hindiTempleName: "श्री बांके बिहारी जी मंदिर, वृन्दावन",
    shortDesc:
      "Sweet nectar offerings dedicated to the loving deity of Vrindavan. Includes authentic Mathura Peda, Panchamrit dry mix, sacred Brajraj dust, and Chandan paste.",
    longDesc:
      "Filled with the sweet pastimes of Shri Krishna and Radha Rani. Experience the tender affection of Bihari Ji through authentic Mathura Peda cooked slowly with caramelized condensed milk.",
    price: 521,
    originalPrice: 699,
    rating: 4.95,
    reviewCount: 1650,
    inStock: true,
    shelfLifeDays: 15,
    packageWeight: "420 grams",
    badge: "Radhe Radhe Special",
    images: [
      "/prasad_banke_bihari_chhappan_bhog.jpg",
    ],
    inclusions: [
      {
        icon: "Candy",
        title: "Traditional Mathura Peda (200g)",
        desc: "Original brown peda of Mathura-Vrindavan infused with fragrant nutmeg and cardamom.",
      },
      {
        icon: "Feather",
        title: "Radha Rani Gopichandan Tilak",
        desc: "Auspicious yellow Chandan paste for daily forehead tilak.",
      },
      {
        icon: "Sparkles",
        title: "Sacred Brajraj Holy Soil Vial",
        desc: "Blessed dust from the holy groves of Nidhivan & Raman Reti.",
      },
      {
        icon: "Droplets",
        title: "Sacred Yamuna Jal",
        desc: "Purified Yamuna water collected from Keshi Ghat.",
      },
      {
        icon: "Leaf",
        title: "Consecrated Tulsi Patra & Prasad Misri",
        desc: "Crystal misri consecrated during the Rajbhog Aarti.",
      },
    ],
    spiritualSignificance:
      "Bihari Ji's prasad awakens divine devotion (Bhakti), removes anxiety and family disputes, and fills the home with joyous harmony.",
    sourcingDetails:
      "Sourced each morning post Rajbhog Aarti from authorized Vrindavan sevaks.",
  },
  {
    id: "ayodhya-hanuman-garhi-sindoor-laddoo",
    name: "Hanuman Garhi Sindoor & Boondi Laddoo",
    hindiName: "श्री हनुमान गढ़ी सिन्दूर एवं लड्डू",
    slug: "ayodhya-hanuman-garhi-sindoor-laddoo",
    destination: "ayodhya",
    templeName: "Hanuman Garhi Mandir, Ayodhya",
    hindiTempleName: "श्री हनुमान गढ़ी मंदिर, अयोध्या",
    shortDesc:
      "Maha Prasad from the guardian deity of Ayodhya. Includes authentic Boondi Laddoo, sanctified Bajrangbali Chola Sindoor, and Hanuman Chalisa booklet.",
    longDesc:
      "Before visiting Shri Ram, every devotee must seek the blessings of Kotwal Hanuman Ji. Now receive the potent protective blessings of Hanuman Garhi at your doorstep.",
    price: 451,
    originalPrice: 599,
    rating: 4.97,
    reviewCount: 980,
    inStock: true,
    shelfLifeDays: 10,
    packageWeight: "380 grams",
    badge: "Sankat Mochan",
    images: [
      "/prasad_hanuman_garhi.jpg",
    ],
    inclusions: [
      {
        icon: "Candy",
        title: "Pure Desi Ghee Boondi Laddoo (200g)",
        desc: "Crisp gram flour boondi pearls soaked in fragrant saffron sugar syrup.",
      },
      {
        icon: "Flame",
        title: "Sanctified Hanuman Ji Chola Sindoor",
        desc: "Sacred orange vermillion offered directly to the deity for victory & protection.",
      },
      {
        icon: "BookOpen",
        title: "Pocket Hanuman Chalisa & Sundarkand Excerpt",
        desc: "Consecrated holy text in clean Devanagari script.",
      },
      {
        icon: "Ribbon",
        title: "Blessed Bajrang Raksha Dhaga",
        desc: "Red sacred thread blessed with 108 Hanuman Chalisa recitations.",
      },
    ],
    spiritualSignificance:
      "Destroys fear, negative vibrations, health obstacles, and planetary afflictions (especially Saturn/Shani doshas).",
    sourcingDetails:
      "Fresh daily collection from top of the 76 steps of Hanuman Garhi fortress.",
  },
  {
    id: "kashi-annapurna-akshat-seva",
    name: "Maa Annapurna Akshat & Mahaprasad",
    hindiName: "माँ अन्नपूर्णा धन-धान्य अक्षत प्रसाद",
    slug: "kashi-annapurna-akshat-seva",
    destination: "kashi",
    templeName: "Maa Annapurna Mandir, Kashi",
    hindiTempleName: "माँ अन्नपूर्णा मंदिर, काशी",
    shortDesc:
      "Sacred grain offering blessed by the divine mother of nourishment, featuring consecrated golden Akshat, Khaza prasad, and silver Lakshmi-Annapurna coin.",
    longDesc:
      "In Kashi, no soul sleeps hungry under the grace of Maa Annapurna. Keeping consecrated Annapurna Akshat in your kitchen grain jars guarantees eternal abundance.",
    price: 499,
    originalPrice: 650,
    rating: 4.93,
    reviewCount: 670,
    inStock: true,
    shelfLifeDays: 30,
    packageWeight: "350 grams",
    badge: "Kitchen Abundance • अन्नपूर्णा कृपा",
    images: [
      "/prasad_kashi_annapurna.jpg",
    ],
    inclusions: [
      {
        icon: "Wheat",
        title: "Consecrated Akshat Rice Pouch (100g)",
        desc: "Golden turmeric rice blessed in the golden sanctum of Maa Annapurna.",
      },
      {
        icon: "Disc",
        title: "Consecrated Silver-Plated Blessing Coin",
        desc: "Auspicious keepsake with Maa Annapurna giving bhiksha to Lord Shiva.",
      },
      {
        icon: "Candy",
        title: "Crisp Khaza Devotional Sweets (150g)",
        desc: "Traditional layered flaky sweet offered during Anna Bhog.",
      },
      {
        icon: "Droplets",
        title: "Holy Kashi Ganga Jal",
        desc: "Purifying holy river water from Dashashwamedh Ghat.",
      },
    ],
    spiritualSignificance:
      "Brings never-ending food abundance, kitchen prosperity, and Lakshmi blessings into the family.",
    sourcingDetails:
      "Consecrated directly in the sanctum adjacent to Kashi Vishwanath temple.",
  },
  {
    id: "vrindavan-radha-vallabh-peda",
    name: "Radha Vallabh Ji Kheer Mohan & Peda",
    hindiName: "श्री राधा वल्लभ जी पेड़ा एवं महाप्रसाद",
    slug: "vrindavan-radha-vallabh-peda",
    destination: "vrindavan",
    templeName: "Shri Radha Vallabh Temple, Vrindavan",
    hindiTempleName: "श्री राधा वल्लभ मंदिर, वृन्दावन",
    shortDesc:
      "Devotional sweet offerings consecrated during morning Mangala darshan, with authentic caramelized Peda, Yamuna water, and fragrant Itra (attar).",
    longDesc:
      "Celebrate the nectar of Rasik tradition of Vrindavan. The divine essence of Radha Vallabh Ji brings sweet devotion, peace, and family harmony.",
    price: 541,
    originalPrice: 720,
    rating: 4.94,
    reviewCount: 520,
    inStock: true,
    shelfLifeDays: 14,
    packageWeight: "400 grams",
    badge: "Rasik Sampradaya",
    images: [
      "/prasad_radha_vallabh.jpg",
    ],
    inclusions: [
      {
        icon: "Candy",
        title: "Vrindavan Kheer Peda (200g)",
        desc: "Rich reduced milk sweets made strictly with A2 cow milk.",
      },
      {
        icon: "Sparkles",
        title: "Consecrated Sandalwood Itra (Attar 3ml)",
        desc: "Pure natural floral fragrance offered to the deity during Shringar.",
      },
      {
        icon: "Feather",
        title: "Radhe Radhe Auspicious Angavastram",
        desc: "Soft consecrated devotional stole for your home altar.",
      },
      {
        icon: "Droplets",
        title: "Holy Yamuna Jal Vial",
        desc: "Purified sacred river water from Chir Ghat.",
      },
    ],
    spiritualSignificance:
      "Removes bitterness in relationships, elevates devotional ecstasy, and sanctifies domestic atmosphere.",
    sourcingDetails:
      "Authorized daily collection by registered Sevait priests of Radha Vallabh Mandir.",
  },
  {
    id: "haridwar-brahma-kund-gangajal-prasad",
    name: "Har Ki Pauri Brahma Kund Gangajal & Chandi Devi Prasad",
    hindiName: "श्री हरिद्वार ब्रह्मकुंड गंगाजल एवं चंडी देवी महाप्रसाद",
    slug: "haridwar-brahma-kund-gangajal-prasad",
    destination: "haridwar",
    templeName: "Har Ki Pauri & Maa Chandi Devi Mandir, Haridwar",
    hindiTempleName: "हर की पौड़ी एवं माँ चंडी देवी मंदिर, हरिद्वार",
    shortDesc:
      "Sacred offering from the sanctum of Devbhumi Haridwar. Includes pure Har Ki Pauri Brahma Kund Gangajal in consecrated copper flask, Chandi Devi Khoya peda, Mansa Devi Raksha Sutra, and Himalayan dhoop.",
    longDesc:
      "Experience the purifying surge of Devbhumi Haridwar right in your daily pooja. Directly sourced during the world-renowned evening Ganga Aarti at Har Ki Pauri, each set includes holy Ganga jal sealed at Brahma Kund, alongside consecrated shakti offerings from Siddh Peeth Mansa Devi and Chandi Devi.",
    price: 499,
    originalPrice: 699,
    rating: 4.96,
    reviewCount: 840,
    inStock: true,
    shelfLifeDays: 21,
    packageWeight: "450 grams",
    badge: "Moksha Dhara • देवभूमि कृपा",
    images: [
      "/hero_haridwar_dham.jpg",
      "/hero_prasad_box.jpg",
    ],
    inclusions: [
      {
        icon: "Droplets",
        title: "Brahma Kund Holy Gangajal (100ml)",
        desc: "Untouched purest Ganga water collected from Har Ki Pauri sanctum during Amrit Vela.",
      },
      {
        icon: "Candy",
        title: "Chandi Devi Siddh Peda (200g)",
        desc: "Pure milk khoya sweet sanctified at the hilltop Siddh Peeth temple.",
      },
      {
        icon: "Ribbon",
        title: "Mansa Devi Raksha Sutra & Sindoor",
        desc: "Blessed orange vermillion and sacred protective thread for family well-being.",
      },
      {
        icon: "Sparkles",
        title: "Haridwar Ganga Aarti Chandan & Itra",
        desc: "Fragrant Himalayan sandalwood paste and natural roll-on itra offered in aarti.",
      },
      {
        icon: "CircleDot",
        title: "Panchmukhi Rudraksha Bead",
        desc: "Natural consecrated 5-Mukhi Rudraksha dipped in Himalayan Ganga jal.",
      },
    ],
    spiritualSignificance:
      "Cleanses ancestral and karmic impurities, bestows inner tranquility, and shields the home from negative planetary influences.",
    sourcingDetails:
      "Direct daily collection by verified temple sevaks at Har Ki Pauri and authorized shrine board kitchens.",
  },
];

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
    hindiTitle: "बांके बिहारी जी छप्पन भोग एवं विशेष श्रृंगार",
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
