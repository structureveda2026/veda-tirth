"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PrasadItem, ACTIVE_PUJAS } from "@/data/tirthData";
import { playTempleBell } from "@/lib/vedicAudio";
import { triggerMiniSparks } from "@/lib/vedicConfetti";

export interface CartItem {
  product: PrasadItem;
  quantity: number;
}

export interface SankalpInfo {
  devoteeName: string;
  gotra: string;
  occasion: string;
  familyMembers: string;
  specialPrayer: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: PrasadItem, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  gauSevaAmount: number;
  setGauSevaAmount: (amount: number) => void;
  grandTotal: number;

  // Pincode & Delivery Engine
  pincode: string;
  pincodeCity: string | null;
  deliveryDays: number | null;
  isServiceable: boolean | null;
  checkPincode: (pin: string) => void;

  // Sankalp
  sankalp: SankalpInfo;
  updateSankalp: (field: keyof SankalpInfo, value: string) => void;

  // Modals & UI States
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isTrackOrderOpen: boolean;
  setIsTrackOrderOpen: (open: boolean) => void;
  selectedProductForDetail: PrasadItem | null;
  setSelectedProductForDetail: (product: PrasadItem | null) => void;

  // Live Puja Booking Modal
  isPujaModalOpen: boolean;
  setIsPujaModalOpen: (open: boolean) => void;
  selectedPuja: any | null;
  setSelectedPuja: (puja: any | null) => void;
  initialPujaMode: "online" | "in-person";
  openPujaBooking: (puja?: any, mode?: "online" | "in-person") => void;

  // Active Completed Order (for tracking & receipt)
  activeOrder: {
    orderId: string;
    date: string;
    items: CartItem[];
    total: number;
    sankalp: SankalpInfo;
    address: string;
    city: string;
    pincode: string;
    statusStep: number;
  } | null;
  setActiveOrder: (order: any) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [gauSevaAmount, setGauSevaAmount] = useState<number>(51);
  const [pincode, setPincode] = useState<string>("221001");
  const [pincodeCity, setPincodeCity] = useState<string | null>("Varanasi");
  const [deliveryDays, setDeliveryDays] = useState<number | null>(2);
  const [isServiceable, setIsServiceable] = useState<boolean | null>(true);

  const [sankalp, setSankalp] = useState<SankalpInfo>({
    devoteeName: "",
    gotra: "Kashyap",
    occasion: "Family Blessing & Wellbeing (पारिवारिक कल्याण)",
    familyMembers: "",
    specialPrayer: "",
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpenState] = useState(false);
  const setIsCheckoutOpen = (open: boolean) => {
    if (open) {
      setIsCartOpen(true);
    }
    setIsCheckoutOpenState(open);
  };

  const [isTrackOrderOpen, setIsTrackOrderOpenState] = useState(false);
  const setIsTrackOrderOpen = (open: boolean) => {
    if (open && typeof window !== "undefined") {
      window.location.href = "/track-order";
      return;
    }
    setIsTrackOrderOpenState(open);
  };

  const [selectedProductForDetail, setSelectedProductForDetailState] = useState<PrasadItem | null>(null);
  const setSelectedProductForDetail = (product: PrasadItem | null) => {
    setSelectedProductForDetailState(product);
    if (product && typeof window !== "undefined") {
      window.location.href = `/prasad#product-${product.id}`;
    }
  };

  const [isPujaModalOpen, setIsPujaModalOpenState] = useState(false);
  const setIsPujaModalOpen = (open: boolean) => {
    if (open && typeof window !== "undefined") {
      window.location.href = "/puja-booking";
      return;
    }
    setIsPujaModalOpenState(open);
  };

  const [selectedPuja, setSelectedPuja] = useState<any | null>(null);
  const [initialPujaMode, setInitialPujaMode] = useState<"online" | "in-person">("online");

  const openPujaBooking = (puja?: any, mode?: "online" | "in-person") => {
    const pujaId = puja?.id || (selectedPuja ? selectedPuja.id : (ACTIVE_PUJAS[0] ? ACTIVE_PUJAS[0].id : ""));
    const selectedMode = mode || initialPujaMode || "online";
    if (puja) setSelectedPuja(puja);
    if (mode) setInitialPujaMode(mode);
    if (typeof window !== "undefined") {
      const query = pujaId ? `?puja=${encodeURIComponent(pujaId)}&mode=${encodeURIComponent(selectedMode)}` : "";
      window.location.href = `/puja-booking${query}`;
    }
  };

  const [activeOrder, setActiveOrder] = useState<{
    orderId: string;
    date: string;
    items: CartItem[];
    total: number;
    sankalp: SankalpInfo;
    address: string;
    city: string;
    pincode: string;
    statusStep: number;
  } | null>(null);

  // Load cart from localStorage on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tirth_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("tirth_cart", JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addToCart = (product: PrasadItem, quantity = 1) => {
    // Auspicious feedback: Bell sound & mini sparks
    if (typeof window !== "undefined") {
      const soundPref = localStorage.getItem("vedatirth_sound");
      if (soundPref !== "false") {
        playTempleBell();
      }
      triggerMiniSparks();
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  // Free delivery over ₹999, else ₹49
  const shippingFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;
  const grandTotal = subtotal + (subtotal > 0 ? shippingFee : 0) + (subtotal > 0 ? gauSevaAmount : 0);

  const checkPincode = (pin: string) => {
    setPincode(pin);
    const cleaned = pin.trim();
    if (cleaned.length === 6 && /^\d+$/.test(cleaned)) {
      const firstDigit = cleaned[0];
      if (firstDigit === "1" || firstDigit === "2") {
        setPincodeCity(cleaned.startsWith("22") ? "Varanasi / Purvanchal" : "North India (Delhi/NCR/UP)");
        setDeliveryDays(2);
        setIsServiceable(true);
      } else if (firstDigit === "3" || firstDigit === "4") {
        setPincodeCity("West India (Mumbai/Pune/Gujarat)");
        setDeliveryDays(3);
        setIsServiceable(true);
      } else if (firstDigit === "5" || firstDigit === "6") {
        setPincodeCity("South India (Bengaluru/Hyderabad/Chennai)");
        setDeliveryDays(3);
        setIsServiceable(true);
      } else {
        setPincodeCity("East & Central India");
        setDeliveryDays(3);
        setIsServiceable(true);
      }
    } else {
      setPincodeCity(null);
      setDeliveryDays(null);
      setIsServiceable(null);
    }
  };

  const updateSankalp = (field: keyof SankalpInfo, value: string) => {
    setSankalp((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shippingFee,
        gauSevaAmount,
        setGauSevaAmount,
        grandTotal,
        pincode,
        pincodeCity,
        deliveryDays,
        isServiceable,
        checkPincode,
        sankalp,
        updateSankalp,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isTrackOrderOpen,
        setIsTrackOrderOpen,
        selectedProductForDetail,
        setSelectedProductForDetail,
        isPujaModalOpen,
        setIsPujaModalOpen,
        selectedPuja,
        setSelectedPuja,
        initialPujaMode,
        openPujaBooking,
        activeOrder,
        setActiveOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
