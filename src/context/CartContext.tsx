"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PrasadItem, ACTIVE_PUJAS } from "@/data/tirthData";
import { playTempleBell } from "@/lib/vedicAudio";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export interface CartItem {
  product: PrasadItem;
  quantity: number;
}

export interface SankalpInfo {
  devoteeName: string;
  phone?: string;
  gotra: string;
  occasion: string;
  familyMembers: string;
  specialPrayer: string;
}

interface CartContextType {
  items: CartItem[];
  isCartReady: boolean;
  addToCart: (product: PrasadItem, quantity?: number, options?: { stayOnPage?: boolean }) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  hasPhysicalPrasad: boolean;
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
  openCart: () => void;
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
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartReady, setIsCartReady] = useState(false);
  const [gauSevaAmount, setGauSevaAmount] = useState<number>(0);
  const [pincode, setPincode] = useState<string>("");
  const [pincodeCity, setPincodeCity] = useState<string | null>(null);
  const [deliveryDays, setDeliveryDays] = useState<number | null>(null);
  const [isServiceable, setIsServiceable] = useState<boolean | null>(null);

  const [sankalp, setSankalp] = useState<SankalpInfo>({
    devoteeName: "",
    phone: "",
    gotra: "",
    occasion: "Family Blessing & Wellbeing (पारिवारिक कल्याण)",
    familyMembers: "",
    specialPrayer: "",
  });

  const openCart = () => router.push("/checkout/order");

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
      window.location.href = `/prasad/${product.slug}`;
    }
  };

  const [isPujaModalOpen, setIsPujaModalOpenState] = useState(false);
  const setIsPujaModalOpen = (open: boolean) => {
    if (open && typeof window !== "undefined") {
      window.location.href = "/all-pujas";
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

  // Load cart and sankalp from localStorage on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tirth_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
      const savedSankalp = localStorage.getItem("tirth_sankalp");
      if (savedSankalp) {
        setSankalp((prev) => ({ ...prev, ...JSON.parse(savedSankalp) }));
      }
    } catch {
      // ignore
    } finally {
      setIsCartReady(true);
    }
  }, []);

  // Save cart and sankalp to localStorage
  useEffect(() => {
    if (!isCartReady) return;
    try {
      localStorage.setItem("tirth_cart", JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [isCartReady, items]);

  useEffect(() => {
    if (!isCartReady) return;
    try {
      localStorage.setItem("tirth_sankalp", JSON.stringify(sankalp));
    } catch {
      // ignore
    }
  }, [isCartReady, sankalp]);

  const addToCart = (product: PrasadItem, quantity = 1, { stayOnPage = false } = {}) => {
    if (!stayOnPage && typeof window !== "undefined") {
      const soundPref = localStorage.getItem("vedatirth_sound");
      if (soundPref !== "false") {
        playTempleBell();
      }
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
    if (!stayOnPage) {
      toast.success(`Added "${product.name}" to your cart`, { id: "cart-added" });
      openCart();
    }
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
  const hasPhysicalPrasad = items.some(
    (item) => item.product.itemType !== "chadhava" && !item.product.id.startsWith("chadhava-")
  );
  // Free delivery over ₹999 or for virtual temple offerings (chadhava), else ₹49
  const shippingFee = !hasPhysicalPrasad || subtotal >= 999 || subtotal === 0 ? 0 : 49;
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
        isCartReady,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shippingFee,
        hasPhysicalPrasad,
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
        openCart,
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
