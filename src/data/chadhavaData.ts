import { TirthDestination } from "./pujaData";

export type ChadhavaCategory = "Pushpa & Patra" | "Vastra & Shringar" | "Bhog & Annadaan" | "Deepdaan & Aarti";

export interface ChadhavaOffering {
  id: string;
  name: string;
  hindiName: string;
  deityName?: string;
  destination: TirthDestination | "shani-shingnapur";
  templeName: string;
  templeLocation?: string;
  category: ChadhavaCategory;
  price: number;
  image: string;
  description: string;
  maxQuantity: number;
  featured?: boolean;
}

export const CHADHAVA_OFFERINGS: ChadhavaOffering[] = [
  // Featured Sacred Chadhava Offerings (₹101 - ₹251)
  {
    id: "kashi-bilva-gangajal",
    name: "Bilva Patra & Ganga Jal Arpan",
    hindiName: "बिल्वपत्र एवं गंगाजल अर्पण",
    deityName: "Bhagwan Shiva (Jyotirlinga)",
    destination: "kashi",
    templeName: "Shri Kashi Vishwanath Mandir",
    templeLocation: "Varanasi, Uttar Pradesh",
    category: "Pushpa & Patra",
    price: 151,
    image: "/hero_kashi_temple.jpg",
    description: "Fresh tripartite Bilva leaves and sacred Gangajal offered directly at the Kashi Vishwanath sanctum.",
    maxQuantity: 11,
    featured: true,
  },
  {
    id: "ayodhya-hanuman-sindoor",
    name: "Chola & Sindoor Arpan",
    hindiName: "चोला एवं सिन्दूर अर्पण",
    deityName: "Sankatmochan Hanuman Ji",
    destination: "ayodhya",
    templeName: "Ayodhya Hanuman Garhi",
    templeLocation: "Ayodhya Dham, Uttar Pradesh",
    category: "Vastra & Shringar",
    price: 251,
    image: "/prasad_hanuman_garhi.jpg",
    description: "Jasmine oil, sacred orange Sindoor, and Chola offered to Sankatmochan Hanuman Ji at Hanuman Garhi.",
    maxQuantity: 5,
    featured: true,
  },
  {
    id: "haridwar-ganga-deepdaan",
    name: "Ganga Aarti Deep Daan",
    hindiName: "गंगा आरती दीप दान",
    deityName: "Maa Ganga",
    destination: "haridwar",
    templeName: "Har Ki Pauri Brahma Kund",
    templeLocation: "Haridwar, Uttarakhand",
    category: "Deepdaan & Aarti",
    price: 101,
    image: "/hero_haridwar_ganga_aarti_altar.jpg",
    description: "Pure ghee leaf-diya lit and floated on Maa Ganga during the evening Sandhya Aarti.",
    maxQuantity: 21,
    featured: true,
  },
  {
    id: "shani-shingnapur-tel-abhishek",
    name: "Shani Tel Abhishek",
    hindiName: "शनि देव तैल अभिषेक",
    deityName: "Shri Shani Dev",
    destination: "shani-shingnapur",
    templeName: "Shani Shingnapur Swayambhu Dham",
    templeLocation: "Ahmednagar, Maharashtra",
    category: "Deepdaan & Aarti",
    price: 201,
    image: "/hero_vedic_altar_banner.jpg",
    description: "Sacred mustard oil (Til/Sarso Tel) and black sesame offering for Shani Dosha peace and protection.",
    maxQuantity: 5,
    featured: true,
  },
  {
    id: "kashi-belpatra-archana",
    name: "108 Bilva Patra & Dhatura Arpan",
    hindiName: "१०८ बिल्वपत्र एवं धतूरा अर्पण",
    destination: "kashi",
    templeName: "Shri Kashi Vishwanath Jyotirlinga Mandir",
    category: "Pushpa & Patra",
    price: 251,
    image: "/hero_kashi_temple.jpg",
    description: "Fresh tripartite Bilva leaves and sacred Dhatura offered directly at the Jyotirlinga sanctum.",
    maxQuantity: 11,
  },
  {
    id: "kashi-rudraksha-mala",
    name: "Consecrated Rudraksha Mala Arpan",
    hindiName: "अभिमंत्रित रुद्राक्ष माला अर्पण",
    destination: "kashi",
    templeName: "Shri Kashi Vishwanath Jyotirlinga Mandir",
    category: "Vastra & Shringar",
    price: 551,
    image: "/hero_vedic_altar_banner.jpg",
    description: "Sacred Rudraksha garland offered to Lord Vishwanath during Shringar.",
    maxQuantity: 5,
  },
  {
    id: "kashi-bhasma-chandan",
    name: "Mahadev Bhasma & Ashtagandha Chandan",
    hindiName: "भस्म एवं अष्टगंध चन्दन लेपन",
    destination: "kashi",
    templeName: "Shri Kashi Vishwanath Jyotirlinga Mandir",
    category: "Vastra & Shringar",
    price: 351,
    image: "/hero_consecrated_prasad_thali.jpg",
    description: "Pure temple Bhasma and Ashtagandha sandalwood paste offered during Abhishekam.",
    maxQuantity: 5,
  },
  {
    id: "kashi-ganga-deepdaan",
    name: "Dashashwamedh Ganga Deepdaan (11 Diyas)",
    hindiName: "दशाश्वमेध गंगा दीपदान (११ दीपक)",
    destination: "kashi",
    templeName: "Dashashwamedh Ghat, Kashi",
    category: "Deepdaan & Aarti",
    price: 451,
    image: "/hero_haridwar_ganga_aarti_altar.jpg",
    description: "Eleven pure ghee earthen lamps lit and offered on the sacred banks of Maa Ganga.",
    maxQuantity: 11,
  },
  {
    id: "kashi-annapurna-bhog",
    name: "Maa Annapurna Anna Daan Seva",
    hindiName: "माँ अन्नपूर्णा अन्नदान सेवा",
    destination: "kashi",
    templeName: "Shri Annapurna Devi Mandir, Kashi",
    category: "Bhog & Annadaan",
    price: 751,
    image: "/prasad_kashi_annapurna.jpg",
    description: "Contribute toward sacred Annadaan and satvik bhojan distribution in Kashi.",
    maxQuantity: 11,
  },

  // Ayodhya Dham
  {
    id: "ayodhya-tulsi-mala",
    name: "Sacred Tulsi Mala & Pushpa Arpan",
    hindiName: "पवित्र तुलसी माला एवं पुष्प अर्पण",
    destination: "ayodhya",
    templeName: "Shri Ram Janmabhoomi Mandir, Ayodhya",
    category: "Pushpa & Patra",
    price: 251,
    image: "/hero_ayodhya_ram_mandir_altar.jpg",
    description: "Fresh hand-woven Tulsi garland and seasonal flowers offered to Prabhu Shri Ram.",
    maxQuantity: 11,
  },
  {
    id: "ayodhya-pitambar-vastra",
    name: "Ram Lalla Pitambari Vastra Arpan",
    hindiName: "रामलला पीताम्बरी वस्त्र अर्पण",
    destination: "ayodhya",
    templeName: "Shri Ram Janmabhoomi Mandir, Ayodhya",
    category: "Vastra & Shringar",
    price: 1100,
    image: "/hero_ayodhya_mandir.jpg",
    description: "Traditional yellow silk Pitambari vastra offered in the sanctum Seva.",
    maxQuantity: 3,
  },
  {
    id: "ayodhya-hanuman-sindoor",
    name: "Hanuman Garhi Chola & Sindoor Arpan",
    hindiName: "हनुमान गढ़ी चोला एवं सिन्दूर अर्पण",
    destination: "ayodhya",
    templeName: "Shri Hanuman Garhi Mandir, Ayodhya",
    category: "Vastra & Shringar",
    price: 551,
    image: "/prasad_hanuman_garhi.jpg",
    description: "Jasmine oil, sacred orange Sindoor, and Chola offered to Sankatmochan Hanuman Ji.",
    maxQuantity: 5,
  },
  {
    id: "ayodhya-sarayu-deepdaan",
    name: "Sarayu Ghat Deepdaan (11 Diyas)",
    hindiName: "सरयू तट दीपदान (११ दीपक)",
    destination: "ayodhya",
    templeName: "Ram Ki Paidi, Sarayu Ghat, Ayodhya",
    category: "Deepdaan & Aarti",
    price: 451,
    image: "/prasad_ayodhya_ram_lalla.jpg",
    description: "Eleven pure ghee lamps offered at Ram Ki Paidi during evening Sarayu Aarti.",
    maxQuantity: 11,
  },

  // Vrindavan Dham
  {
    id: "vrindavan-makhan-mishri",
    name: "Thakur Ji Makhan Mishri Bhog",
    hindiName: "ठाकुर जी माखन मिश्री भोग",
    destination: "vrindavan",
    templeName: "Shri Banke Bihari Mandir, Vrindavan",
    category: "Bhog & Annadaan",
    price: 351,
    image: "/prasad_banke_bihari_chhappan_bhog.jpg",
    description: "Freshly churned white butter and rock sugar (Makhan Mishri) offered to Thakur Ji.",
    maxQuantity: 11,
  },
  {
    id: "vrindavan-morpankh-bansuri",
    name: "Morpankh & Bansuri Shringar Arpan",
    hindiName: "मोरपंख एवं बांसुरी श्रृंगार अर्पण",
    destination: "vrindavan",
    templeName: "Shri Banke Bihari Mandir, Vrindavan",
    category: "Vastra & Shringar",
    price: 551,
    image: "/hero_vrindavan_banke_bihari_altar.jpg",
    description: "Handcrafted flute and peacock feather adornment offered in Banke Bihari Shringar.",
    maxQuantity: 5,
  },
  {
    id: "vrindavan-poshak-vastra",
    name: "Banke Bihari Seasonal Poshak Seva",
    hindiName: "बाँके बिहारी ऋतु पोशाक सेवा",
    destination: "vrindavan",
    templeName: "Shri Banke Bihari Mandir, Vrindavan",
    category: "Vastra & Shringar",
    price: 1100,
    image: "/hero_vrindavan_dham.jpg",
    description: "Traditional Braj embroidered Poshak offered according to the temple seasonal calendar.",
    maxQuantity: 3,
  },
  {
    id: "vrindavan-gau-seva",
    name: "Braj Gau Seva (Green Fodder & Jaggery)",
    hindiName: "ब्रज गौ सेवा (हरा चारा एवं गुड़)",
    destination: "vrindavan",
    templeName: "Shri Radha Vallabh & Braj Gaushala, Vrindavan",
    category: "Bhog & Annadaan",
    price: 501,
    image: "/prasad_radha_vallabh.jpg",
    description: "Feed cows at a Vrindavan gaushala with fresh green fodder and jaggery in your Gotra.",
    maxQuantity: 11,
  },

  // Haridwar & Rishikesh Dham
  {
    id: "haridwar-brahma-kund-deepdaan",
    name: "Har Ki Pauri Ganga Deepdaan (11 Diyas)",
    hindiName: "हर की पौड़ी गंगा दीपदान (११ दीपक)",
    destination: "haridwar",
    templeName: "Har Ki Pauri Brahma Kund, Haridwar",
    category: "Deepdaan & Aarti",
    price: 451,
    image: "/hero_haridwar_ganga_aarti_altar.jpg",
    description: "Eleven leaf-boat ghee lamps floated at Brahma Kund during the evening Ganga Aarti.",
    maxQuantity: 11,
  },
  {
    id: "haridwar-chunri-shringar",
    name: "Maa Mansa Devi Chunri & Nariyal Arpan",
    hindiName: "माँ मनसा देवी चुनरी एवं नारियल अर्पण",
    destination: "haridwar",
    templeName: "Shri Mansa Devi Siddhpeeth, Haridwar",
    category: "Vastra & Shringar",
    price: 351,
    image: "/hero_haridwar_dham.jpg",
    description: "Sacred red embroidered Chunri, coconut, and sindoor offered at the Siddhpeeth.",
    maxQuantity: 5,
  },
  {
    id: "haridwar-kalash-jal",
    name: "Brahma Kund Pavitra Kalash Seva",
    hindiName: "ब्रह्मकुण्ड पवित्र कलश सेवा",
    destination: "haridwar",
    templeName: "Har Ki Pauri Brahma Kund, Haridwar",
    category: "Pushpa & Patra",
    price: 551,
    image: "/hero_consecrated_prasad_thali.jpg",
    description: "Copper Kalash filled with Brahma Kund Gangajal, mango leaves, and coconut for Sankalp.",
    maxQuantity: 5,
  },
  {
    id: "haridwar-gau-annadaan",
    name: "Devbhumi Sadhu & Gau Anna Seva",
    hindiName: "देवभूमि साधु एवं गौ अन्न सेवा",
    destination: "haridwar",
    templeName: "Haridwar Tirth Kshetra",
    category: "Bhog & Annadaan",
    price: 751,
    image: "/hero_prasad_box.jpg",
    description: "Satvik meal and Gau Seva offering conducted on the banks of Maa Ganga in Haridwar.",
    maxQuantity: 11,
  },
];

export function getChadhavaByDestination(destination: TirthDestination): ChadhavaOffering[] {
  return CHADHAVA_OFFERINGS.filter((item) => item.destination === destination);
}

export function getChadhavaById(id: string): ChadhavaOffering | undefined {
  return CHADHAVA_OFFERINGS.find((item) => item.id === id);
}

const DESTINATION_HINDI_TEMPLE: Record<string, string> = {
  kashi: "श्री काशी विश्वनाथ मंदिर",
  ayodhya: "श्री अयोध्या धाम मंदिर",
  vrindavan: "श्री वृन्दावन धाम मंदिर",
  haridwar: "हर की पौड़ी, हरिद्वार",
  "shani-shingnapur": "शनि शिंगणापुर मंदिर",
};

export function getChadhavaTempleHindiName(offering: ChadhavaOffering): string {
  const t = offering.templeName.toLowerCase();
  if (t.includes("hanuman garhi")) return "श्री हनुमान गढ़ी मंदिर, अयोध्या";
  if (t.includes("ram janmabhoomi") || t.includes("ram lalla")) return "श्री राम जन्मभूमि मंदिर, अयोध्या";
  if (t.includes("banke bihari")) return "श्री बांके बिहारी मंदिर, वृन्दावन";
  if (t.includes("radha vallabh")) return "श्री राधावल्लभ मंदिर, वृन्दावन";
  if (t.includes("chandi devi")) return "माँ चंडी देवी मंदिर, हरिद्वार";
  if (t.includes("annapurna")) return "माँ अन्नपूर्णा मंदिर, काशी";
  return DESTINATION_HINDI_TEMPLE[offering.destination] || "मंदिर धाम";
}
