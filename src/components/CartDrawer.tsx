"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { playTempleBell, playShankhChime, playPaymentSuccessTone } from "@/lib/vedicAudio";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Heart,
  ArrowRight,
  ChevronLeft,
  ChevronDown,
  MapPin,
  Lock,
  Zap,
  CreditCard,
  Check,
  CheckCircle2,
  Phone,
  User,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

interface AuspiciousAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

const AUSPICIOUS_ADDONS: AuspiciousAddOn[] = [
  {
    id: "gangotri_gangajal",
    name: "Gangotri Gangajal Brass Vial",
    price: 101,
    description: "Sealed brass urn filled with Gangotri water.",
  },
  {
    id: "kashi_deepdan",
    name: "Kashi Nitya Deepdan Seva",
    price: 151,
    description: "Ghee diya lit on Dashashwamedh Ghat in your Gotra name.",
  },
];

export default function CartDrawer() {
  const router = useRouter();
  const { devotee, addresses, addOrder } = useAccount();
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingFee,
    hasPhysicalPrasad,
    gauSevaAmount,
    setGauSevaAmount,
    grandTotal,
    pincode,
    pincodeCity,
    deliveryDays,
    sankalp,
    updateSankalp,
    clearCart,
    setActiveOrder,
  } = useCart();

  const [step, setStep] = useState<"thali" | "sankalp" | "payment" | "confirmed">("thali");
  const [fullName, setFullName] = useState(sankalp.devoteeName || "");
  const [gotra, setGotra] = useState(sankalp.gotra || "");
  const [phone, setPhone] = useState(sankalp.phone || "");
  const [address, setAddress] = useState("");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"cashfree" | "upi" | "card" | "cod">("cashfree");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cashfreeTestOpen, setCashfreeTestOpen] = useState(false);
  const [lastOrderPaid, setLastOrderPaid] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Sync sankalp values into drawer fields whenever drawer opens
  useEffect(() => {
    if (!isCartOpen) return;
    if (sankalp.devoteeName) setFullName(sankalp.devoteeName);
    if (sankalp.phone) setPhone(sankalp.phone);
    if (sankalp.gotra !== undefined) setGotra(sankalp.gotra);
  }, [isCartOpen, sankalp.devoteeName, sankalp.phone, sankalp.gotra]);

  // Auto-prefill devotee profile from AccountContext
  useEffect(() => {
    if (devotee) {
      if (!fullName && devotee.fullName) setFullName(devotee.fullName);
      if (!gotra && devotee.primaryGotra) setGotra(devotee.primaryGotra);
      if (!phone && devotee.phone) setPhone(devotee.phone);
    }
    if (hasPhysicalPrasad && addresses && addresses.length > 0 && !address) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      if (def) {
        setAddress(`${def.streetAddress}, ${def.city} - ${def.pincode}`);
      }
    }
  }, [devotee, addresses, hasPhysicalPrasad]);

  const restoreFocus = useCallback(() => {
    const prev = previousFocusRef.current;
    if (prev && typeof prev.focus === "function" && document.contains(prev)) {
      prev.focus();
      return;
    }
    const cartTrigger = document.querySelector<HTMLElement>('button[aria-label="View sacred cart thali"]');
    cartTrigger?.focus();
  }, []);

  const handleClose = useCallback(() => {
    setIsCartOpen(false);
    setShowBreakdown(false);
    if (step === "confirmed") {
      setStep("thali");
    }
    setTimeout(restoreFocus, 0);
  }, [setIsCartOpen, step, restoreFocus]);

  // Focus management, Escape key, and Tab focus trap
  useEffect(() => {
    if (!isCartOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, handleClose]);

  const handleToggleAddOn = (id: string) => {
    if (typeof window !== "undefined") {
      playTempleBell();
    }
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addOnsTotal = selectedAddOnIds.reduce((sum, id) => {
    const found = AUSPICIOUS_ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const effectiveGrandTotal = grandTotal + addOnsTotal;

  if (!isCartOpen) return null;

  const handleProceedToSankalp = () => {
    setStep("sankalp");
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!fullName.trim() || !/^[6-9]\d{9}$/.test(digits)) {
      toast.error("Please fill in devotee name and a valid 10-digit Indian mobile number");
      return;
    }
    if (hasPhysicalPrasad && !address.trim()) {
      toast.error("Please enter delivery address for your Prasad order");
      return;
    }
    updateSankalp("devoteeName", fullName.trim());
    updateSankalp("phone", digits);
    updateSankalp("gotra", gotra.trim());
    setStep("payment");
  };

  const finalizeOrder = (paidViaCashfree: boolean) => {
    setIsProcessing(true);
    setTimeout(() => {
      const chosenAddOns = AUSPICIOUS_ADDONS.filter((a) => selectedAddOnIds.includes(a.id));
      const destination = items[0]?.product.destination || items[0]?.product.templeName?.split(" ")[1] || "KASHI";
      const orderPrefix = hasPhysicalPrasad ? "TS-PR" : "TS-CH";
      const generatedOrderId = `${orderPrefix}-${Math.floor(100000 + Math.random() * 900000)}`;
      const sealId = `VT-SEAL-${Math.floor(10000 + Math.random() * 90000)}-${destination.toUpperCase()}`;

      const fullOrder: DevoteeOrder = {
        orderId: generatedOrderId,
        orderType: hasPhysicalPrasad ? "prasad" : "chadhava",
        paymentStatus: paidViaCashfree ? "paid" : "pending",
        templeName: items[0]?.product.templeName || "Shri Kashi Vishwanath Dham",
        templeHindi: items[0]?.product.hindiTempleName || "श्री काशी विश्वनाथ धाम, वाराणसी",
        deityName: items[0]?.product.spiritualSignificance?.split("•")[0]?.trim() || "Temple Deities",
        templeImage: items[0]?.product.images?.[0] || "/hero_kashi_temple.jpg",
        orderDate: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        devoteeName: fullName + (sankalp.familyMembers ? ` & ${sankalp.familyMembers}` : ""),
        devoteePhone: phone,
        gotra: gotra.trim() || "Not specified",
        occasion: sankalp.occasion || "Family Blessing & Wellbeing",
        destinationCity: hasPhysicalPrasad ? (pincodeCity ? `${pincodeCity}, India` : "India") : "Temple Offering",
        destinationPincode: hasPhysicalPrasad ? pincode : "",
        address: hasPhysicalPrasad ? address : "Temple Offering (No physical delivery)",
        currentStatus: paidViaCashfree
          ? hasPhysicalPrasad
            ? "Paid via Cashfree (Test) • Prasad Packing"
            : "Paid via Cashfree (Test) • Sankalp Confirmed"
          : hasPhysicalPrasad
            ? "Booking Recorded • Payment Pending"
            : "Chadhava Booking Recorded • Payment Pending",
        currentStatusHindi: paidViaCashfree ? "भुगतान सफल • बुकिंग पक्की" : "बुकिंग दर्ज • भुगतान लंबित",
        currentStepIndex: paidViaCashfree ? 2 : 1,
        courierName: hasPhysicalPrasad ? "Courier Partner" : "Temple Offering (No Courier)",
        awbNumber: hasPhysicalPrasad ? `VT-${Math.floor(100000000 + Math.random() * 900000000)}IN` : generatedOrderId,
        courierTrackingUrl: "/track-order",
        estimatedDelivery: hasPhysicalPrasad ? (deliveryDays ? `${deliveryDays} days` : "Standard shipping") : "No physical delivery",
        tamperSealId: sealId,
        amount: effectiveGrandTotal,
        paymentBreakdown: {
          subtotal,
          addOnsTotal,
          gauSeva: gauSevaAmount,
          shippingFee: hasPhysicalPrasad ? shippingFee : 0,
          total: effectiveGrandTotal,
          method: paidViaCashfree ? `Cashfree (${paymentMethod.toUpperCase()})` : "COD",
        },
        items: [
          ...items.map((it) => ({
            name: it.product.name,
            hindiName: it.product.hindiName || it.product.name,
            quantity: it.quantity,
            weight: it.product.packageWeight || "400g Prasad Box",
            image: it.product.images?.[0],
            shelfLife: it.product.shelfLifeDays ? `${it.product.shelfLifeDays} Days` : undefined,
          })),
          ...chosenAddOns.map((a) => ({
            name: a.name,
            hindiName: a.name,
            quantity: 1,
            weight: "Add-on Offering",
          })),
        ],
        addOns: chosenAddOns.map((a) => ({
          id: a.id,
          name: a.name,
          hindiName: a.name,
          price: a.price,
        })),
      };

      addOrder(fullOrder);

      const completedOrder = {
        orderId: generatedOrderId,
        date: fullOrder.orderDate,
        items: [...items],
        total: effectiveGrandTotal,
        sankalp: {
          ...sankalp,
          devoteeName: fullName,
          gotra: gotra.trim() || "Not specified",
        },
        address: fullOrder.address,
        city: fullOrder.destinationCity,
        pincode: fullOrder.destinationPincode,
        statusStep: paidViaCashfree ? 2 : 1,
      };

      setActiveOrder(completedOrder);
      clearCart();
      setIsProcessing(false);
      setCashfreeTestOpen(false);
      setLastOrderPaid(paidViaCashfree);
      setConfirmedOrderId(generatedOrderId);
      setStep("confirmed");

      if (typeof window !== "undefined") {
        const soundPref = localStorage.getItem("vedatirth_sound");
        if (soundPref !== "false") {
          if (paidViaCashfree) {
            playPaymentSuccessTone();
          } else {
            playShankhChime();
          }
        }
      }

      toast.success(
        paidViaCashfree
          ? `Cashfree Test Payment Successful! Order ${generatedOrderId}`
          : `Booking ${generatedOrderId} recorded (COD / Payment pending)`,
      );
    }, 600);
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "cod") {
      finalizeOrder(false);
      return;
    }
    setCashfreeTestOpen(true);
  };

  const handleViewTracking = () => {
    const targetUrl = `/track-order?id=${confirmedOrderId || ""}`;
    setIsCartOpen(false);
    setStep("thali");
    router.push(targetUrl);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/50"
      onClick={handleClose}
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          onClick={(e) => e.stopPropagation()}
          className="w-screen max-w-full sm:max-w-md bg-[#FFF6E8] shadow-2xl border-l border-[#EBD7B0] flex flex-col h-full"
        >
          {/* Drawer Header — VedaTirth Parchment & Maroon */}
          <div className="px-4 py-3.5 bg-[#FFFDF8] text-[#2A1A12] flex items-center justify-between border-b border-[#EBD7B0] flex-shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              {step !== "thali" && step !== "confirmed" ? (
                <button
                  type="button"
                  onClick={() => setStep(step === "payment" ? "sankalp" : "thali")}
                  className="p-1.5 rounded-full hover:bg-[#FCECD2] text-[#7E0F15] transition cursor-pointer"
                  aria-label="Back"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-9 h-9 rounded-full bg-[#FCECD2] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              )}
              <div className="min-w-0">
                <h2
                  id="cart-drawer-title"
                  className="font-veda-serif text-lg font-bold text-[#7E0F15] truncate leading-tight"
                >
                  {step === "thali" && "Your Sacred Cart"}
                  {step === "sankalp" && "Sankalp & Address"}
                  {step === "payment" && "Dakshina & Payment"}
                  {step === "confirmed" && "Booking Confirmed"}
                </h2>
                {step === "thali" && items.length > 0 && (
                  <p className="text-xs text-[#6B5A4A]">
                    {items.reduce((s, i) => s + i.quantity, 0)} items in your thali
                  </p>
                )}
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-[#FCECD2] text-[#7E0F15] transition cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 4-Step Progress Indicator */}
          {items.length > 0 && (
            <div className="px-4 py-2.5 bg-[#FFF9EF] border-b border-[#EFE0C4] flex-shrink-0">
              <ol className="grid grid-cols-4 gap-1 text-center">
                {[
                  { id: "thali", num: 1, label: "Cart" },
                  { id: "sankalp", num: 2, label: "Sankalp" },
                  { id: "payment", num: 3, label: "Payment" },
                  { id: "confirmed", num: 4, label: "Confirm" },
                ].map((s) => {
                  const order = { thali: 1, sankalp: 2, payment: 3, confirmed: 4 } as const;
                  const currentNum = order[step];
                  const done = currentNum > s.num;
                  const active = currentNum === s.num;
                  return (
                    <li key={s.id} className="flex flex-col items-center gap-1">
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center border ${
                          active || done
                            ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                            : "bg-white text-[#6B5A4A] border-[#D9C29A]"
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : s.num}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          active ? "text-[#7E0F15]" : "text-[#6B5A4A]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 1: CART ITEMS                                       */}
          {/* ======================================================== */}
          {step === "thali" && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#FFF8DB] border border-[#E5E5E5] flex items-center justify-center text-[#111111]">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-sans text-lg font-semibold text-[#111111]">
                        Your cart is empty.
                      </h3>
                      <p className="text-sm text-[#555555]">
                        Select prasad or book a temple puja to get started.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          router.push("/prasad");
                        }}
                        className="min-h-[44px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
                      >
                        Browse Prasad
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          router.push("/all-pujas");
                        }}
                        className="min-h-[44px] bg-[#FFFDF8] hover:bg-[#FCECD2] text-[#7E0F15] border border-[#D9A441] text-sm font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
                      >
                        Book a Puja
                      </button>
                    </div>
                  </div>
                ) : (
                  items.map((item) => {
                    const lineTotal = item.product.price * item.quantity;
                    return (
                      <div
                        key={item.product.id}
                        className="bg-[#FFFDF8] p-3.5 rounded-2xl border border-[#EBD7B0] shadow-[0_4px_12px_rgba(126,15,21,0.05)] flex items-start gap-3"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#EBD7B0] flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h3 className="font-veda-serif text-sm font-bold text-[#2A1A12] truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-[#6B5A4A] truncate flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#B8893A] shrink-0" aria-hidden="true" />
                            <span className="truncate">{item.product.templeName}</span>
                          </p>
                          <p className="text-sm font-bold text-[#7E0F15] tabular-nums">
                            ₹{item.product.price.toLocaleString("en-IN")} × {item.quantity} = ₹{lineTotal.toLocaleString("en-IN")}
                          </p>

                          {/* Quantity controls & remove */}
                          <div className="pt-1 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#E3CCA6] rounded-full bg-[#FFF9EF]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-l-full transition cursor-pointer"
                                aria-label={`Decrease quantity of ${item.product.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-sm font-bold text-[#2A1A12] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-r-full transition cursor-pointer"
                                aria-label={`Increase quantity of ${item.product.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#9A3412] hover:text-[#7E0F15] p-1.5 rounded-full hover:bg-[#FEF2F2] transition cursor-pointer"
                              aria-label={`Remove ${item.product.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Add Chadhava Banner matching reference */}
                {items.length > 0 && (
                  <div className="rounded-xl border border-[#EBD1A7] bg-gradient-to-r from-[#FCECD2] to-[#F8E0BA] p-3 flex items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#2A1A12]">
                        Add Chadhava for your Puja
                      </p>
                      <p className="text-[11px] text-[#5A4634]">
                        Complete your offering with devotion
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        router.push("/chadhava");
                      }}
                      className="shrink-0 min-h-[34px] px-3.5 rounded-full border border-[#7E0F15]/40 bg-[#FFF9EF] hover:bg-[#7E0F15] hover:text-white text-[#7E0F15] text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Add Now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Add-ons (optional) · ऐच्छिक अर्पण (max 3 rows) */}
                {items.length > 0 && (
                  <div className="p-3.5 bg-[#FFFDF8] rounded-2xl border border-[#EBD7B0] space-y-2">
                    <h4 className="font-veda-serif text-sm font-bold text-[#7E0F15]">
                      Add-ons (optional) · ऐच्छिक अर्पण
                    </h4>

                    <div className="space-y-1.5">
                      {AUSPICIOUS_ADDONS.slice(0, 3).map((addon) => {
                        const isSelected = selectedAddOnIds.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`w-full p-2.5 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-2.5 ${
                              isSelected
                                ? "bg-[#FCECD2]/80 border-[#7E0F15]"
                                : "bg-[#FFF8EB] border-[#EFE0C4] hover:border-[#D9A441]"
                            }`}
                          >
                            <div className="flex items-start gap-2.5 flex-1 min-w-0">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleToggleAddOn(addon.id)}
                                className="mt-0.5 w-4 h-4 accent-[#7E0F15] shrink-0 cursor-pointer"
                              />
                              <div className="min-w-0">
                                <span className="text-xs sm:text-sm font-semibold text-[#2A1A12] block truncate">
                                  {addon.name}
                                </span>
                                <span className="text-xs text-[#6B5A4A] block truncate">
                                  {addon.description}
                                </span>
                              </div>
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-[#7E0F15] shrink-0 tabular-nums">
                              +₹{addon.price}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Gau Seva Contribution (Default: None) */}
                {items.length > 0 && (
                  <div className="p-3.5 bg-[#FFFDF8] rounded-2xl border border-[#EBD7B0] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-veda-serif text-sm font-bold text-[#7E0F15] flex items-center gap-1.5">
                        <Heart className="w-4 h-4 text-[#7E0F15]" /> Gau Seva (Optional)
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {[0, 21, 51, 101, 251].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setGauSevaAmount(amt)}
                          className={`text-xs font-semibold py-1.5 px-3 rounded-full border transition cursor-pointer ${
                            gauSevaAmount === amt
                              ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                              : "bg-[#FFF8EB] text-[#2A1A12] border-[#E7CCA0] hover:border-[#D9A441]"
                          }`}
                        >
                          {amt === 0 ? "None" : `₹${amt}`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Footer */}
              {items.length > 0 && (
                <div className="p-4 bg-[#FFFDF8] border-t border-[#EBD7B0] space-y-2.5 flex-shrink-0">
                  {showBreakdown && (
                    <div className="space-y-1 text-xs sm:text-sm text-[#5A4634] pb-2 border-b border-[#EFE0C4]">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-semibold text-[#2A1A12] tabular-nums">₹{subtotal.toLocaleString("en-IN")}</span>
                      </div>
                      {addOnsTotal > 0 && (
                        <div className="flex justify-between">
                          <span>Add-ons</span>
                          <span className="font-semibold text-[#2A1A12] tabular-nums">+₹{addOnsTotal.toLocaleString("en-IN")}</span>
                        </div>
                      )}
                      {gauSevaAmount > 0 && (
                        <div className="flex justify-between">
                          <span>Gau Seva</span>
                          <span className="font-semibold text-[#2A1A12] tabular-nums">₹{gauSevaAmount.toLocaleString("en-IN")}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center">
                        <span>{hasPhysicalPrasad ? "Delivery Charges" : "Shipping"}</span>
                        {!hasPhysicalPrasad ? (
                          <span className="text-[#166534] font-semibold">Free (₹0)</span>
                        ) : shippingFee === 0 ? (
                          <span className="inline-flex items-center gap-1 text-[#166534] font-semibold">
                            <Check className="w-3.5 h-3.5" /> Free
                          </span>
                        ) : (
                          <span className="font-semibold text-[#2A1A12] tabular-nums">₹{shippingFee}</span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-base font-bold text-[#7E0F15] tabular-nums">
                        Total Amount: ₹{effectiveGrandTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBreakdown((v) => !v)}
                      aria-expanded={showBreakdown}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A4634] hover:text-[#7E0F15] underline underline-offset-2 cursor-pointer"
                    >
                      <span>{showBreakdown ? "Hide details" : "View breakdown"}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showBreakdown ? "rotate-180" : ""}`} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleProceedToSankalp}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-sm sm:text-base py-2.5 px-4 rounded-full shadow-[0_6px_16px_rgba(126,15,21,0.24)] transition cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FCECD2] text-[#7E0F15] font-semibold text-xs sm:text-sm py-2 px-4 rounded-full transition cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Continue Shopping</span>
                  </button>

                  <div className="grid grid-cols-3 gap-1.5 pt-1 text-center text-[10px] font-semibold text-[#5A4634]">
                    <span className="rounded-lg bg-[#FCECD2]/60 py-1.5 px-1">Secure Payments</span>
                    <span className="rounded-lg bg-[#FCECD2]/60 py-1.5 px-1">10K+ Devotees</span>
                    <span className="rounded-lg bg-[#FCECD2]/60 py-1.5 px-1">24×7 Support</span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ======================================================== */}
          {/* STEP 2: DEVOTEE SANKALP & DELIVERY ADDRESS               */}
          {/* ======================================================== */}
          {step === "sankalp" && (
            <form onSubmit={handleProceedToPayment} className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-semibold text-[#111111] block mb-1">
                      Devotee Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full text-sm pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#FFD21F] focus:outline-none bg-white font-medium text-[#111111]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#111111] block mb-1">
                      Gotra (Optional)
                    </label>
                    <input
                      type="text"
                      value={gotra}
                      onChange={(e) => setGotra(e.target.value)}
                      placeholder="e.g. Kashyap, Bhardwaj, or leave blank"
                      className="w-full text-sm p-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#FFD21F] focus:outline-none bg-white font-medium text-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#111111] block mb-1">
                      WhatsApp Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="10-digit Indian mobile number"
                        className="w-full text-sm pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#FFD21F] focus:outline-none bg-white font-medium text-[#111111]"
                      />
                    </div>
                  </div>

                  {hasPhysicalPrasad ? (
                    <div>
                      <label className="text-sm font-semibold text-[#111111] block mb-1">
                        Delivery Address *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                        <textarea
                          rows={2}
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="House/Flat No., Street, Landmark, City, PIN"
                          className="w-full text-sm pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#FFD21F] focus:outline-none bg-white font-medium text-[#111111]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-2xl bg-[#FFF8DB] border border-[#EAEAEA] text-sm text-[#555555]">
                      Temple offering — no physical courier or delivery address required.
                    </div>
                  )}
                </div>
              </div>

              {/* Step 2 Footer */}
              <div className="p-4 bg-[#FFFFFF] border-t border-[#E5E5E5] space-y-2 flex-shrink-0">
                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-base py-2.5 px-4 rounded-2xl transition cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setStep("thali")}
                  className="w-full text-center text-sm font-semibold text-[#555555] hover:text-[#111111] py-1 cursor-pointer"
                >
                  Back to cart
                </button>
              </div>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 3: PAYMENT & DAKSHINA SELECTION                     */}
          {/* ======================================================== */}
          {step === "payment" && (
            <form onSubmit={handleCompleteOrder} className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5E5] space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#555555] font-medium">Name & Gotra:</span>
                    <span className="font-semibold text-[#111111]">{fullName} ({gotra})</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#555555] font-medium">WhatsApp:</span>
                    <span className="font-semibold text-[#111111]">{phone}</span>
                  </div>
                  <div className="flex justify-between text-sm truncate">
                    <span className="text-[#555555] font-medium">Address:</span>
                    <span className="font-medium text-[#555555] truncate max-w-[200px]">{address}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#111111] block">
                    Payment Method *
                  </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      aria-pressed={paymentMethod === "cashfree"}
                      onClick={() => setPaymentMethod("cashfree")}
                      className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "cashfree"
                          ? "border-[#111111] bg-[#FFF8DB] text-[#111111]"
                          : "border-[#E5E5E5] bg-white text-[#555555]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#C62828]" />
                        <div className="text-left">
                          <span className="block text-[#111111]">Cashfree Sandbox (Test Gateway)</span>
                          <span className="text-xs font-normal text-[#555555]">UPI, Card &amp; NetBanking test checkout</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FFD21F] text-[#111111]">
                        TEST
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "upi"}
                      onClick={() => setPaymentMethod("upi")}
                      className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "upi"
                          ? "border-[#111111] bg-[#FFF8DB] text-[#111111]"
                          : "border-[#E5E5E5] bg-white text-[#555555]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#111111]" />
                        <div className="text-left">
                          <span className="block text-[#111111]">Instant UPI (GPay / PhonePe / Paytm)</span>
                          <span className="text-sm font-normal text-[#555555]">Zero surcharge</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "card"}
                      onClick={() => setPaymentMethod("card")}
                      className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "card"
                          ? "border-[#111111] bg-[#FFF8DB] text-[#111111]"
                          : "border-[#E5E5E5] bg-white text-[#555555]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#111111]" />
                        <div className="text-left">
                          <span className="block text-[#111111]">Card / NetBanking</span>
                          <span className="text-sm font-normal text-[#555555]">All major Indian banks</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "cod"}
                      onClick={() => setPaymentMethod("cod")}
                      className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "cod"
                          ? "border-[#111111] bg-[#FFF8DB] text-[#111111]"
                          : "border-[#E5E5E5] bg-white text-[#555555]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-[#111111]" />
                        <div className="text-left">
                          <span className="block text-[#111111]">Cash on Delivery (COD)</span>
                          <span className="text-sm font-normal text-[#555555]">Pay at doorstep</span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="p-3 bg-[#FFF8DB] rounded-2xl border border-[#E5E5E5] text-sm space-y-1.5">
                  <div className="flex justify-between text-[#555555]">
                    <span>Subtotal:</span>
                    <span className="text-[#111111] font-medium">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {addOnsTotal > 0 && (
                    <div className="flex justify-between text-[#111111] font-medium">
                      <span>Add-ons:</span>
                      <span>+₹{addOnsTotal.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  {gauSevaAmount > 0 && (
                    <div className="flex justify-between text-[#111111] font-medium">
                      <span>Gau Seva:</span>
                      <span>₹{gauSevaAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#555555]">
                    <span>{hasPhysicalPrasad ? "Delivery:" : "Courier / shipping:"}</span>
                    <span className="text-[#111111] font-semibold inline-flex items-center gap-1">
                      {!hasPhysicalPrasad ? (
                        "Not applicable (₹0)"
                      ) : shippingFee === 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#111111]" /> Free delivery
                        </>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-[#E5E5E5] font-bold text-[#111111]">
                    <span>Total:</span>
                    <span className="text-lg text-[#111111]">₹{effectiveGrandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <p className="text-sm text-[#555555] bg-[#FFFFFF] border border-[#EAEAEA] rounded-2xl p-2.5">
                  Demo checkout: No real payment gateway is connected yet. Submitting records your booking with status <strong>Payment Pending</strong>.
                </p>
              </div>

              {/* Step 3 Footer */}
              <div className="p-4 bg-[#FFFFFF] border-t border-[#E5E5E5] space-y-2 flex-shrink-0">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-base py-2.5 px-4 rounded-2xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4 text-[#111111]" />
                  <span>
                    {isProcessing
                      ? "Processing..."
                      : paymentMethod === "cod"
                        ? `Confirm COD Booking • ₹${effectiveGrandTotal.toLocaleString("en-IN")}`
                        : `Pay via Cashfree (Test) • ₹${effectiveGrandTotal.toLocaleString("en-IN")}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep("sankalp")}
                  className="w-full text-center text-sm font-semibold text-[#555555] hover:text-[#111111] py-1 cursor-pointer"
                >
                  Back to details
                </button>
              </div>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 4: ORDER CONFIRMED                                  */}
          {/* ======================================================== */}
          {step === "confirmed" && (
            <div className="flex-1 flex flex-col justify-between p-6 text-center space-y-6 overflow-y-auto">
              <div className="space-y-4 pt-4">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  {lastOrderPaid && (
                    <>
                      <span className="absolute inset-0 rounded-full bg-emerald-400/25 animate-ping" />
                      <span className="absolute -inset-1 rounded-full border-2 border-dashed border-[#D9A441] animate-spin" style={{ animationDuration: "6s" }} />
                    </>
                  )}
                  <div
                    className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-md transition-transform duration-500 scale-100 ${
                      lastOrderPaid
                        ? "bg-[#ECFDF5] border-2 border-emerald-500 text-[#166534]"
                        : "bg-[#FFF8DB] border border-[#E5E5E5] text-[#111111]"
                    }`}
                  >
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-sans text-xl font-bold text-[#111111]">
                    {lastOrderPaid
                      ? "Payment Successful & Confirmed!"
                      : "Booking Recorded (Payment Pending)"}
                  </h3>
                  <p className="text-sm text-[#555555] max-w-xs mx-auto">
                    {lastOrderPaid
                      ? "Your Cashfree test payment is verified and your sacred order is confirmed."
                      : "Your COD booking has been recorded. Pay at doorstep upon delivery."}
                  </p>
                </div>

                <div className="bg-[#FFF8DB] p-4 rounded-2xl border border-[#E5E5E5] text-sm space-y-2 text-left">
                  <div className="flex justify-between pb-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#555555] font-medium">Order ID:</span>
                    <span className="font-semibold text-[#111111]">{confirmedOrderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555555]">Payment status:</span>
                    <span
                      className={`font-semibold ${
                        lastOrderPaid ? "text-[#166534]" : "text-[#C62828]"
                      }`}
                    >
                      {lastOrderPaid ? "Paid (Cashfree Test)" : "Pending (COD)"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555555]">Name:</span>
                    <span className="font-semibold text-[#111111]">{fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555555]">Gotra:</span>
                    <span className="font-semibold text-[#111111]">{gotra.trim() || "Gotra nahi pata"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555555]">WhatsApp:</span>
                    <span className="font-semibold text-[#111111]">+91 {phone}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleViewTracking}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-base py-2.5 px-4 rounded-2xl transition cursor-pointer"
                >
                  <span>Track Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full text-center text-sm font-semibold text-[#555555] hover:text-[#111111] py-2 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cashfree Sandbox Test Payment Modal */}
      {cashfreeTestOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          onClick={(e) => {
            e.stopPropagation();
            if (!isProcessing) setCashfreeTestOpen(false);
          }}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-[#EAEAEA] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#FFF8DB] text-[#111111] border-b border-[#EAEAEA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C62828]" />
                <div>
                  <p className="text-sm font-bold text-[#111111]">Cashfree Payments • Sandbox Test</p>
                  <p className="text-xs text-[#555555]">VedaTirth Checkout Simulator</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FFD21F] text-[#111111]">
                TEST MODE
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/40 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#555555]">Payable Dakshina</span>
                <span className="text-lg font-bold text-[#111111]">
                  ₹{effectiveGrandTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="text-xs text-[#555555] space-y-1">
                <p>
                  <strong className="text-[#111111]">Devotee:</strong> {fullName} ({phone})
                </p>
                <p>
                  <strong className="text-[#111111]">Selected Mode:</strong>{" "}
                  {paymentMethod.toUpperCase()} (Cashfree Sandbox)
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => finalizeOrder(true)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                >
                  {isProcessing ? "Verifying Cashfree Payment..." : "Simulate Payment Success (Paid)"}
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => {
                    setCashfreeTestOpen(false);
                    toast.error("Cashfree Test Payment cancelled / failed.");
                  }}
                  className="w-full min-h-[42px] py-2 px-4 rounded-xl border border-[#E5E5E5] hover:bg-red-50 text-[#C62828] text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                >
                  Simulate Payment Failure / Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
