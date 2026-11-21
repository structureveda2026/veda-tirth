"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface FamilyMember {
  id: string;
  name: string;
  relationship: "Self" | "Spouse" | "Father" | "Mother" | "Son" | "Daughter" | "Brother" | "Sister" | "Elder";
  rashi?: string;
  nakshatra?: string;
}

export interface SavedAddress {
  id: string;
  label: "Home" | "Office" | "Temple/Altar";
  isDefault: boolean;
  fullName: string;
  phone: string;
  streetAddress: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  deliveryInstructions?: string;
  sanctityPackaging?: boolean;
  callBeforeArrival?: boolean;
}

export interface DevoteeProfile {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  primaryGotra: string;
  customGotra?: string;
  kuldevi?: string;
  kuldevta?: string;
  nakshatra?: string;
  rashi?: string;
  isVerified: boolean;
  memberSince: string;
}

export interface DevoteeOrderItem {
  name: string;
  hindiName: string;
  quantity: number;
  weight: string;
  image?: string;
  shelfLife?: string;
}

export interface DevoteeOrder {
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
  currentStepIndex: number;
  courierName: string;
  awbNumber: string;
  courierTrackingUrl: string;
  estimatedDelivery: string;
  tamperSealId: string;
  amount?: number;
  items: DevoteeOrderItem[];
  
  // Puja & Auspicious Seva Attributes
  pujaMode?: "online" | "in-person";
  sankalpTier?: "samuha" | "ekal_vishesh" | "mahasankalp";
  sankalpTierName?: string;
  muhuratSlot?: string;
  familyMembersList?: string[];

  // In-Person VIP Darshan Pass Details
  vipDarshanPass?: {
    passId: string;
    reportingGate: string;
    reportingTime: string;
    assignedAcharya: {
      name: string;
      title: string;
      phone: string;
    };
    dressCode: string;
    shoeLocker: string;
    qrData: string;
    attendeeCount: number;
    attendees: string[];
  };

  // Auspicious Seva Add-ons
  addOns?: {
    id: string;
    name: string;
    hindiName: string;
    price: number;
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
  timeline?: any[];
}

export interface AccountContextType {
  isAuthenticated: boolean;
  devotee: DevoteeProfile | null;
  familyMembers: FamilyMember[];
  addresses: SavedAddress[];
  orders: DevoteeOrder[];
  isLoaded: boolean;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<DevoteeProfile>) => void;
  addFamilyMember: (member: Omit<FamilyMember, "id">) => void;
  updateFamilyMember: (id: string, member: Partial<FamilyMember>) => void;
  deleteFamilyMember: (id: string) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, address: Partial<SavedAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addOrder: (order: DevoteeOrder) => void;
  getOrderById: (orderId: string) => DevoteeOrder | undefined;
  getOrdersByPhone: (phone: string) => DevoteeOrder[];
}

const DEFAULT_DEVOTEE: DevoteeProfile = {
  id: "devotee-rameshwar-01",
  fullName: "Rameshwar Dayal Sharma",
  phone: "9876543210",
  email: "rameshwar.sharma@vedatirth.org",
  primaryGotra: "Kashyap",
  customGotra: "",
  kuldevi: "Maa Durga Bhavani",
  kuldevta: "Devadhidev Mahadev (Lord Shiva)",
  nakshatra: "Rohini",
  rashi: "Vrishabha (Taurus)",
  isVerified: true,
  memberSince: "Kartika Maas 2024",
};

const DEFAULT_FAMILY_MEMBERS: FamilyMember[] = [
  { id: "fm-1", name: "Rameshwar Dayal Sharma", relationship: "Self", nakshatra: "Rohini", rashi: "Vrishabha" },
  { id: "fm-2", name: "Sharda Devi Sharma", relationship: "Spouse", nakshatra: "Pushya", rashi: "Karka" },
  { id: "fm-3", name: "Raghav Sharma", relationship: "Son", nakshatra: "Swati", rashi: "Tula" },
  { id: "fm-4", name: "Ananya Sharma", relationship: "Daughter", nakshatra: "Revati", rashi: "Meena" },
];

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    isDefault: true,
    fullName: "Rameshwar Dayal Sharma",
    phone: "9876543210",
    streetAddress: "Flat 402, Shanti Kunj Apartments, Hill Road, Bandra West",
    landmark: "Near Mehboob Studio",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400050",
    deliveryInstructions: "Deliver with Sanctity: Hand over directly to family member, do not place on floor.",
    sanctityPackaging: true,
    callBeforeArrival: true,
  },
  {
    id: "addr-2",
    label: "Temple/Altar",
    isDefault: false,
    fullName: "Rameshwar Dayal Sharma",
    phone: "9876543210",
    streetAddress: "C-24, Ganga View Enclave, Bhelupur",
    landmark: "Behind Sankat Mochan Mandir",
    city: "Varanasi",
    state: "Uttar Pradesh",
    pincode: "221001",
    deliveryInstructions: "Auspicious morning delivery preferred for temple pooja altar.",
    sanctityPackaging: true,
    callBeforeArrival: false,
  },
];

const DEFAULT_ORDERS: DevoteeOrder[] = [
  {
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
    amount: 551,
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
  },
  {
    orderId: "AY-PJ-540192",
    orderType: "puja",
    templeName: "Shri Ram Janmabhoomi Teerth Kshetra",
    templeHindi: "श्री राम जन्मभूमि तीर्थ क्षेत्र, अयोध्या धाम",
    deityName: "Prabhu Shri Ram Lalla Sarkar",
    templeImage: "/hero_ayodhya_mandir.jpg",
    orderDate: "27 Oct 2026, 06:15 AM",
    devoteeName: "Rameshwar Dayal Sharma & Parivar",
    devoteePhone: "9876543210",
    gotra: "Kashyap",
    occasion: "Children's Career & Family Prosperity (संतान उन्नति व पारिवारिक समृद्धि)",
    destinationCity: "Mumbai, Maharashtra",
    destinationPincode: "400050",
    address: "Flat 402, Shanti Kunj Apartments, Hill Road, Bandra West",
    currentStatus: "Puja Completed • Video Proof Ready & Prasad in Transit",
    currentStatusHindi: "संकल्प पूर्ण • वीडियो तैयार एवं प्रसाद प्रेषित",
    currentStepIndex: 3,
    courierName: "DTDC Divine Express Priority (Air Cargo)",
    awbNumber: "DT-540192831IN",
    courierTrackingUrl: "https://www.dtdc.in/tracking",
    estimatedDelivery: "Tomorrow by 01:00 PM",
    tamperSealId: "VT-SEAL-77312-AYODHYA",
    amount: 2100,
    items: [
      {
        name: "Shri Ram Lalla Sahasranama Archana & Prasad Hamper",
        hindiName: "श्री राम लला सहस्त्रनाम अर्चन व बेसन लड्डू महाप्रसाद",
        quantity: 1,
        weight: "500g Shudh Desi Ghee Laddoo + Holy Kit",
        image: "/prasad_ayodhya_ram_lalla.jpg",
        shelfLife: "21 Days (Vacuum Sealed)",
      },
    ],
    pujaVideo: {
      available: true,
      duration: "4 mins 32 secs",
      acharyaName: "Acharya Vidyadhar Shukla (Sankalp Acharya)",
      resolution: "Full HD 1080p 60fps",
      whatsappMessageUrl:
        "https://wa.me/919876543210?text=Namaste%2C+I+am+devotee+Rameshwar+Sharma.+Please+share+my+Ayodhya+Ram+Lalla+Puja+Video+Proof+for+Order+AY-PJ-540192",
      thumbnail: "/prasad_ayodhya_ram_lalla.jpg",
      sankalpQuote:
        "॥ ॐ आश्विन मासे, कश्यप गोत्रोत्पन्न श्री रामेश्वर दयाल शर्मा सकल परिवारस्य कल्याणार्थे, प्रभु श्री राम लला चरणे सहस्त्रार्चनम् समर्पितम् ॥",
      certificateId: "AY-VEDA-SANKALP-99410",
    },
  },
  {
    orderId: "VR-BB-320491",
    orderType: "prasad",
    templeName: "Shri Banke Bihari Mandir",
    templeHindi: "श्री बांके बिहारी जी मंदिर, वृंदावन धाम",
    deityName: "Thakur Shri Banke Bihari Ji Maharaj",
    templeImage: "/hero_vrindavan_dham.jpg",
    orderDate: "25 Oct 2026, 07:45 AM",
    devoteeName: "Rameshwar Dayal Sharma & Parivar",
    devoteePhone: "9876543210",
    gotra: "Kashyap",
    occasion: "Braj Bhakti & Shanti (ब्रज भक्ति एवं शांति)",
    destinationCity: "Mumbai, Maharashtra",
    destinationPincode: "400050",
    address: "Flat 402, Shanti Kunj Apartments, Hill Road, Bandra West",
    currentStatus: "Delivered to Home Altar",
    currentStatusHindi: "घर पर महाप्रसाद का पावन आगमन • Delivered",
    currentStepIndex: 4,
    courierName: "Delhivery Air Sacred Priority",
    awbNumber: "DL-320491002IN",
    courierTrackingUrl: "https://www.delhivery.com/tracking",
    estimatedDelivery: "Delivered on 26 Oct 2026",
    tamperSealId: "VT-SEAL-99120-VRINDA",
    amount: 521,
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
  },
];

const AUTH_KEY = "vedatirth_account_auth";
const DATA_KEY = "vedatirth_account_data";

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [devotee, setDevotee] = useState<DevoteeProfile | null>(DEFAULT_DEVOTEE);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(DEFAULT_FAMILY_MEMBERS);
  const [addresses, setAddresses] = useState<SavedAddress[]>(DEFAULT_ADDRESSES);
  const [orders, setOrders] = useState<DevoteeOrder[]>(DEFAULT_ORDERS);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Initialize from localStorage safely
  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem(AUTH_KEY);
      const storedData = localStorage.getItem(DATA_KEY);

      if (storedAuth !== null) {
        setIsAuthenticated(storedAuth === "true");
      } else {
        // First visit: seed default authenticated demo experience
        localStorage.setItem(AUTH_KEY, "true");
        setIsAuthenticated(true);
      }

      if (storedData) {
        const parsed = JSON.parse(storedData);
        if (parsed.devotee) setDevotee(parsed.devotee);
        if (parsed.familyMembers) setFamilyMembers(parsed.familyMembers);
        if (parsed.addresses) setAddresses(parsed.addresses);
        if (parsed.orders) setOrders(parsed.orders);
      } else {
        const initialData = {
          devotee: DEFAULT_DEVOTEE,
          familyMembers: DEFAULT_FAMILY_MEMBERS,
          addresses: DEFAULT_ADDRESSES,
          orders: DEFAULT_ORDERS,
        };
        localStorage.setItem(DATA_KEY, JSON.stringify(initialData));
      }
    } catch {
      // Fallback silently
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save changes to localStorage
  const persistData = (
    newDevotee: DevoteeProfile | null,
    newFamily: FamilyMember[],
    newAddresses: SavedAddress[],
    newOrders: DevoteeOrder[]
  ) => {
    try {
      localStorage.setItem(
        DATA_KEY,
        JSON.stringify({
          devotee: newDevotee,
          familyMembers: newFamily,
          addresses: newAddresses,
          orders: newOrders,
        })
      );
    } catch {
      // ignore
    }
  };

  const login = async (phone: string, otp: string): Promise<boolean> => {
    // Validate phone (10 digits) and OTP (any 6 digits or 123456)
    let cleanedPhone = phone.replace(/\D/g, "");
    if (cleanedPhone.length > 10 && cleanedPhone.startsWith("91")) cleanedPhone = cleanedPhone.slice(2);
    else if (cleanedPhone.length > 10 && cleanedPhone.startsWith("0")) cleanedPhone = cleanedPhone.slice(1);
    if (cleanedPhone.length !== 10) return false;
    if (!otp || otp.length < 4) return false;

    setIsAuthenticated(true);
    try {
      localStorage.setItem(AUTH_KEY, "true");
    } catch {}

    // If logging in with different phone, update devotee phone
    setDevotee((prev) => {
      const updated = prev
        ? { ...prev, phone: cleanedPhone }
        : { ...DEFAULT_DEVOTEE, phone: cleanedPhone };
      persistData(updated, familyMembers, addresses, orders);
      return updated;
    });

    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem(AUTH_KEY, "false");
    } catch {}
  };

  const updateProfile = (profileUpdate: Partial<DevoteeProfile>) => {
    setDevotee((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...profileUpdate };
      persistData(updated, familyMembers, addresses, orders);
      return updated;
    });
  };

  const addFamilyMember = (member: Omit<FamilyMember, "id">) => {
    const newMember: FamilyMember = {
      ...member,
      id: `fm-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setFamilyMembers((prev) => {
      const updated = [...prev, newMember];
      persistData(devotee, updated, addresses, orders);
      return updated;
    });
  };

  const updateFamilyMember = (id: string, memberUpdate: Partial<FamilyMember>) => {
    setFamilyMembers((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, ...memberUpdate } : m));
      persistData(devotee, updated, addresses, orders);
      return updated;
    });
  };

  const deleteFamilyMember = (id: string) => {
    setFamilyMembers((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      persistData(devotee, updated, addresses, orders);
      return updated;
    });
  };

  const addAddress = (address: Omit<SavedAddress, "id">) => {
    const newAddr: SavedAddress = {
      ...address,
      id: `addr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setAddresses((prev) => {
      let updated: SavedAddress[];
      if (newAddr.isDefault) {
        updated = prev.map((a) => ({ ...a, isDefault: false }));
        updated.unshift(newAddr);
      } else {
        updated = [...prev, newAddr];
      }
      persistData(devotee, familyMembers, updated, orders);
      return updated;
    });
  };

  const updateAddress = (id: string, addressUpdate: Partial<SavedAddress>) => {
    setAddresses((prev) => {
      let updated = prev.map((a) => (a.id === id ? { ...a, ...addressUpdate } : a));
      if (addressUpdate.isDefault) {
        updated = updated.map((a) => (a.id === id ? a : { ...a, isDefault: false }));
      }
      persistData(devotee, familyMembers, updated, orders);
      return updated;
    });
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      // Ensure at least one default if addresses remain
      if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
        updated[0].isDefault = true;
      }
      persistData(devotee, familyMembers, updated, orders);
      return updated;
    });
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => {
      const updated = prev.map((a) => ({ ...a, isDefault: a.id === id }));
      persistData(devotee, familyMembers, updated, orders);
      return updated;
    });
  };

  const addOrder = (newOrder: DevoteeOrder) => {
    setOrders((prev) => {
      const filtered = prev.filter(
        (o) => o.orderId.toUpperCase() !== newOrder.orderId.toUpperCase()
      );
      const updated = [newOrder, ...filtered];
      persistData(devotee, familyMembers, addresses, updated);
      return updated;
    });
  };

  const getOrderById = (orderId: string): DevoteeOrder | undefined => {
    const cleanId = orderId.trim().toUpperCase();
    return orders.find((o) => o.orderId.toUpperCase() === cleanId);
  };

  const getOrdersByPhone = (phone: string): DevoteeOrder[] => {
    let clean = phone.replace(/\D/g, "");
    if (!clean) return [];
    if (clean.length > 10 && clean.startsWith("91")) clean = clean.slice(2);
    else if (clean.length > 10 && clean.startsWith("0")) clean = clean.slice(1);

    return orders.filter((o) => {
      let oPhone = o.devoteePhone.replace(/\D/g, "");
      if (oPhone.length > 10 && oPhone.startsWith("91")) oPhone = oPhone.slice(2);
      else if (oPhone.length > 10 && oPhone.startsWith("0")) oPhone = oPhone.slice(1);
      return oPhone === clean;
    });
  };

  return (
    <AccountContext.Provider
      value={{
        isAuthenticated,
        devotee,
        familyMembers,
        addresses,
        orders,
        isLoaded,
        login,
        logout,
        updateProfile,
        addFamilyMember,
        updateFamilyMember,
        deleteFamilyMember,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        addOrder,
        getOrderById,
        getOrdersByPhone,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used within an AccountProvider");
  }
  return context;
}
