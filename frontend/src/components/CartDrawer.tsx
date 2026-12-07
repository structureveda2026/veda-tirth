"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { playTempleBell, playShankhChime } from "@/lib/vedicAudio";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
  ArrowRight,
  ChevronLeft,
  MapPin,
  Lock,
  Zap,
  CreditCard,
  CheckCircle2,
  Phone,
  User,
  Scroll,
} from "lucide-react";
import { triggerMarigoldShower } from "@/lib/vedicConfetti";
import { toast } from "sonner";

interface AuspiciousAddOn {
  id: string;
  name: string;
  hindiName: string;
  price: number;
  description: string;
}

const AUSPICIOUS_ADDONS: AuspiciousAddOn[] = [
  {
    id: "gangotri_gangajal",
    name: "Holy Gangotri Gangajal Brass Sealed Vial",
    hindiName: "पवित्र गंगोत्री गंगाजल ब्रास संपुट",
    price: 101,
    description: "Sealed airtight brass urn filled with pure Gangotri water, consecrated during Har Ki Pauri morning aarti. Lifetime sanctum preservation.",
  },
  {
    id: "kashi_deepdan",
    name: "Kashi Nitya Deepdan Seva (Dashashwamedh Ghat)",
    hindiName: "काशी नित्य दीपदान सेवा (दशाश्वमेध घाट)",
    price: 151,
    description: "Akhand Ghee Diya lit on the sacred ghats of Kashi Vishwanath in devotee's Gotra name during evening Maha Aarti.",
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
  const [gotra, setGotra] = useState(sankalp.gotra || "Kashyap");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  // Auto-prefill devotee profile from AccountContext
  useEffect(() => {
    if (devotee) {
      if (!fullName && devotee.fullName) setFullName(devotee.fullName);
      if ((!gotra || gotra === "Kashyap") && devotee.primaryGotra) setGotra(devotee.primaryGotra);
      if (!phone && devotee.phone) setPhone(devotee.phone);
    }
    if (addresses && addresses.length > 0 && !address) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      if (def) {
        setAddress(`${def.streetAddress}, ${def.city} - ${def.pincode}`);
      }
    }
  }, [devotee, addresses]);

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

  const handleClose = () => {
    setIsCartOpen(false);
    if (step === "confirmed") {
      setStep("thali");
    }
  };

  const handleProceedToSankalp = () => {
    setStep("sankalp");
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      toast.error("Please fill in devotee name, WhatsApp number and address");
      return;
    }
    updateSankalp("devoteeName", fullName);
    updateSankalp("gotra", gotra);
    setStep("payment");
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const chosenAddOns = AUSPICIOUS_ADDONS.filter((a) => selectedAddOnIds.includes(a.id));
      const destination = items[0]?.product.destination || items[0]?.product.templeName?.split(" ")[1] || "KASHI";
      const generatedOrderId = `TS-PR-${Math.floor(100000 + Math.random() * 900000)}`;
      const sealId = `VT-SEAL-${Math.floor(10000 + Math.random() * 90000)}-${destination.toUpperCase()}`;

      const fullOrder: DevoteeOrder = {
        orderId: generatedOrderId,
        orderType: "prasad",
        templeName: items[0]?.product.templeName || "Shri Kashi Vishwanath Jyotirlinga Dham",
        templeHindi: items[0]?.product.hindiTempleName || "श्री काशी विश्वनाथ ज्योतिर्लिंग धाम, वाराणसी",
        deityName: items[0]?.product.spiritualSignificance?.split("•")[0]?.trim() || "Sacred Deities",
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
        gotra,
        occasion: sankalp.occasion || "Family Blessing & Wellbeing (पारिवारिक सुख-शांति एवं आरोग्य)",
        destinationCity: pincodeCity ? `${pincodeCity}, India` : "Mumbai, Maharashtra",
        destinationPincode: pincode,
        address,
        currentStatus: "Order Placed • Sanctum Blessing Scheduled",
        currentStatusHindi: "आदेश स्वीकृत • गर्भगृह पूजन व संकल्प निर्धारित",
        currentStepIndex: 1,
        courierName: "Blue Dart Apex Air Priority (Food-Safe Express)",
        awbNumber: `BD-${Math.floor(100000000 + Math.random() * 900000000)}IN`,
        courierTrackingUrl: "https://www.bluedart.com/tracking",
        estimatedDelivery: `${deliveryDays || 3} Days Express`,
        tamperSealId: sealId,
        amount: effectiveGrandTotal,
        items: [
          ...items.map((it) => ({
            name: it.product.name,
            hindiName: it.product.hindiName || it.product.name,
            quantity: it.quantity,
            weight: it.product.packageWeight || "400g Pavitra Prasad Box",
            image: it.product.images?.[0],
            shelfLife: it.product.shelfLifeDays ? `${it.product.shelfLifeDays} Days (Vacuum Sealed)` : "14 Days (Vacuum Sealed)",
          })),
          ...chosenAddOns.map((a) => ({
            name: a.name,
            hindiName: a.hindiName,
            quantity: 1,
            weight: "100g Consecrated Relic",
            shelfLife: "Pavitra Lifetime Sanctorum",
          })),
        ],
        addOns: chosenAddOns.map((a) => ({
          id: a.id,
          name: a.name,
          hindiName: a.hindiName,
          price: a.price,
        })),
      };

      // Persist directly into AccountContext & localStorage
      addOrder(fullOrder);

      const completedOrder = {
        orderId: generatedOrderId,
        date: fullOrder.orderDate,
        items: [...items],
        total: effectiveGrandTotal,
        sankalp: {
          ...sankalp,
          devoteeName: fullName,
          gotra,
        },
        address,
        city: pincodeCity || "",
        pincode,
        statusStep: 1, // Order placed & sanctum blessing scheduled
      };

      setActiveOrder(completedOrder);
      clearCart();
      setIsProcessing(false);
      setConfirmedOrderId(generatedOrderId);
      setStep("confirmed");

      // Auspicious celebration
      if (typeof window !== "undefined") {
        const soundPref = localStorage.getItem("vedatirth_sound");
        if (soundPref !== "false") {
          playShankhChime();
        }
        triggerMarigoldShower();
      }

      toast.success(`🙏 Har Har Mahadev! Sacred order ${generatedOrderId} placed successfully`);
    }, 900);
  };

  const handleViewTracking = () => {
    const targetUrl = `/track-order?id=${confirmedOrderId || "TS-894120"}`;
    setIsCartOpen(false);
    setStep("thali");
    router.push(targetUrl);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60  animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-[#FFFFFF] shadow-2xl border-l-2 border-[#D9A441] flex flex-col h-full">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-[#111111] text-amber-100 flex items-center justify-between border-b border-[#D9A441]/50 flex-shrink-0">
            <div className="flex items-center gap-2">
              {step !== "thali" && step !== "confirmed" ? (
                <button
                  type="button"
                  onClick={() => setStep(step === "payment" ? "sankalp" : "thali")}
                  className="p-1 rounded-[8px] hover:bg-white/10 text-amber-200 transition mr-1 cursor-pointer"
                  title="Back"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : (
                <ShoppingBag className="w-5 h-5 text-amber-300" />
              )}
              <div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-white">
                  {step === "thali" && "Sacred Prasad Thali (प्रसाद थाली)"}
                  {step === "sankalp" && "Devotee Sankalp & Address"}
                  {step === "payment" && "Auspicious Dakshina & Payment"}
                  {step === "confirmed" && "Order Blessed & Confirmed"}
                </h3>
                {step !== "confirmed" && (
                  <p className="text-[13px] text-amber-200/80">
                    Step {step === "thali" ? "1 of 3" : step === "sankalp" ? "2 of 3" : "3 of 3"} • Pavitra Thali Seva
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1 rounded-[8px] hover:bg-white/10 text-amber-200 hover:text-white transition cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery & Pincode Strip (Active during thali & sankalp steps) */}
          {step !== "confirmed" && (
            <div className="bg-[#FAF5EB] px-4 py-2 border-b border-amber-200/80 flex items-center justify-between text-[13px] flex-shrink-0">
              <div className="flex items-center gap-1.5 text-[#C62828] font-semibold text-[13px] sm:text-[13px]">
                <Truck className="w-3.5 h-3.5 text-[#E65100]" />
                <span>
                  Delivering to: <strong>{pincode}</strong> ({pincodeCity || "India"})
                </span>
              </div>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[13px] sm:text-[13px]">
                ⚡ {deliveryDays || 3} Days Express
              </span>
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 1: THALI REVIEW                                     */}
          {/* ======================================================== */}
          {step === "thali" && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <div className="w-16 h-16 rounded-[8px] bg-amber-100 flex items-center justify-center text-[#E65100]">
                      <ShoppingBag className="w-8 h-8 opacity-60" />
                    </div>
                    <h4 className="font-sans text-lg font-bold text-stone-800">
                      Your Thali is Empty
                    </h4>
                    <p className="text-[13px] text-stone-500 max-w-xs">
                      Choose sacred prasad offerings from Kashi, Ayodhya, or Vrindavan to seek divine blessings.
                    </p>
                    <button
                      onClick={handleClose}
                      className="mt-2 bg-[#E65100] text-white text-[13px] font-bold px-5 py-2.5 rounded-xl shadow transition hover:bg-[#BF360C] cursor-pointer"
                    >
                      Browse Prasad Store
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-sm flex items-start gap-3 relative group"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover border border-amber-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <p className="text-[13px] font-bold uppercase text-[#C62828] truncate">
                          {item.product.templeName}
                        </p>
                        <h5 className="font-sans text-[13px] font-bold text-stone-900 truncate">
                          {item.product.name}
                        </h5>
                        <div className="flex items-baseline gap-2">
                          <span className="text-[13px] font-bold text-[#E65100]">
                            ₹{item.product.price}
                          </span>
                          <span className="text-[13px] text-stone-400 line-through">
                            ₹{item.product.originalPrice}
                          </span>
                        </div>

                        {/* Quantity controls */}
                        <div className="pt-1 flex items-center justify-between">
                          <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-stone-600 hover:text-black font-bold text-[13px] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 py-0.5 text-[13px] font-bold text-stone-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-stone-600 hover:text-black font-bold text-[13px] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-stone-400 hover:text-red-600 p-1 transition cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                {/* Auspicious Seva Add-on (पावन अर्पण) */}
                {items.length > 0 && (
                  <div className="p-3.5 bg-[#FAF5EB] rounded-2xl border border-[#C62828]/40 space-y-2.5 shadow-xs">
                    <div className="flex items-center justify-between pb-1 border-b border-amber-200/80">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#D9A441]" />
                        <h4 className="text-[13px] font-bold text-[#C62828] font-sans uppercase tracking-wider">
                          ॥ पावन अर्पण • Auspicious Temple Add-ons ॥
                        </h4>
                      </div>
                      <span className="text-[13px] text-amber-800 font-medium bg-amber-100/80 px-2 py-0.5 rounded-[8px] border border-amber-300">
                        अभिमंत्रित
                      </span>
                    </div>

                    <div className="space-y-2">
                      {AUSPICIOUS_ADDONS.map((addon) => {
                        const isSelected = selectedAddOnIds.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => handleToggleAddOn(addon.id)}
                            className={`w-full p-2.5 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-3 min-h-11 ${
                              isSelected
                                ? "bg-amber-100/90 border-[#D9A441] ring-1 ring-[#D9A441] shadow-sm"
                                : "bg-white border-stone-200 hover:border-amber-300 hover:bg-stone-50"
                            }`}
                          >
                            <div className="space-y-0.5 flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-4 h-4 rounded flex items-center justify-center border text-[13px] font-bold ${
                                    isSelected
                                      ? "bg-[#C62828] border-[#C62828] text-amber-100"
                                      : "border-stone-400 bg-white"
                                  }`}
                                >
                                  {isSelected && "✓"}
                                </span>
                                <span className="text-[13px] font-bold text-stone-900 leading-snug">
                                  {addon.name}
                                </span>
                              </div>
                              <span className="text-[13px] font-devanagari text-amber-900 block pl-6">
                                {addon.hindiName}
                              </span>
                              <p className="text-[13px] text-stone-500 pl-6 leading-tight">
                                {addon.description}
                              </p>
                            </div>
                            <span className="text-[13px] font-bold text-[#E65100] shrink-0 pt-0.5">
                              +₹{addon.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Gau Seva Contribution */}
                {items.length > 0 && (
                  <div className="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-300/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[#C62828] flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-red-600" /> Sacred Gau Seva Daan (गौ सेवा)
                      </span>
                      <span className="text-[13px] text-stone-500 font-medium">Optional Seva</span>
                    </div>
                    <p className="text-[13px] text-stone-600 leading-normal">
                      Contribute towards green fodder and shelter for sacred Indian desi cows at Vrindavan & Kashi gaushalas.
                    </p>
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      {[0, 21, 51, 101, 251].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setGauSevaAmount(amt)}
                          className={`text-[13px] font-bold py-1 px-2.5 rounded-lg border transition cursor-pointer ${
                            gauSevaAmount === amt
                              ? "bg-[#C62828] text-amber-100 border-[#C62828]"
                              : "bg-white text-stone-700 border-stone-300 hover:border-amber-400"
                          }`}
                        >
                          {amt === 0 ? "None" : `₹${amt}`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sanctum Freshness & Holographic Tamper Seal Preview Badge */}
                {items.length > 0 && (
                  <div className="rounded-2xl p-3.5 bg-[#111111] border-2 border-[#D9A441] text-white shadow-md space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-amber-400/20 border border-amber-300/60 flex items-center justify-center text-amber-300">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[13px] uppercase font-bold text-amber-300 tracking-wider block font-sans">
                            ॥ गर्भगृह भोग सुरक्षा प्रतिज्ञा ॥
                          </span>
                          <span className="text-[13px] font-bold text-amber-100">
                            Sanctum Freshness & Tamper-Proof Seal
                          </span>
                        </div>
                      </div>
                      <div className="bg-black/60 px-2 py-0.5 rounded-md border border-amber-400/50 text-[13px] font-mono text-amber-200 shadow-inner flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-[8px] bg-emerald-400 animate-pulse" />
                        <span>VT-SEAL-88941-KASHI</span>
                      </div>
                    </div>
                    <p className="text-[13px] text-amber-100/90 leading-relaxed font-devanagari">
                      मन्दिर से आपके पूजा घर तक महाप्रसाद की अक्षुण्ण पवित्रता एवं ताजगी सुनिश्चित करने हेतु अभिमंत्रित सुरक्षा मुहर।
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-amber-500/30 text-[13px] text-amber-200 font-medium">
                      <span>✓ 100% Satvik</span>
                      <span>• Consecrated during Aarti</span>
                      <span>• Food-Grade Nitrogen Flush</span>
                      <span>• Untouched by Hand</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 1 Footer */}
              {items.length > 0 && (
                <div className="p-4 sm:p-5 bg-[#FAF5EB] border-t border-amber-200/90 space-y-3 flex-shrink-0">
                  <div className="space-y-1.5 text-[13px] text-stone-700">
                    <div className="flex justify-between">
                      <span>Prasad Offerings Subtotal:</span>
                      <span className="font-semibold text-stone-900">₹{subtotal}</span>
                    </div>
                    {addOnsTotal > 0 && (
                      <div className="flex justify-between text-amber-900 font-semibold">
                        <span>Auspicious Add-ons (पावन अर्पण):</span>
                        <span>+₹{addOnsTotal}</span>
                      </div>
                    )}
                    {gauSevaAmount > 0 && (
                      <div className="flex justify-between text-amber-900 font-medium">
                        <span>Gau Seva Contribution:</span>
                        <span>₹{gauSevaAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Express Tamper-Safe Courier:</span>
                      <span>
                        {shippingFee === 0 ? (
                          <span className="text-emerald-700 font-bold">FREE (Above ₹999)</span>
                        ) : (
                          `₹${shippingFee}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-amber-200 text-sm font-bold text-[#111111]">
                      <span>Total Payable:</span>
                      <span className="text-xl font-black text-[#E65100]">₹{effectiveGrandTotal}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleProceedToSankalp}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition cursor-pointer"
                  >
                    <span>Proceed to Devotee Sankalp & Address</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[13px] text-stone-500 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>100% Secure Checkout • FSSAI Food Safe</span>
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
                <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-300 text-[13px] text-amber-950 flex items-start gap-2">
                  <Scroll className="w-4 h-4 text-[#C62828] flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Your name and gotra are consecrated during daily morning aarti at the sanctum sanctorum before packaging.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[13px] font-bold text-stone-800 block mb-1">
                      Devotee / Yajman Full Name (यजमान का नाम) *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ramesh Chandra Sharma"
                        className="w-full text-[13px] pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[13px] font-bold text-stone-800 block mb-1">
                      Devotee Gotra (गोत्र) *
                    </label>
                    <input
                      type="text"
                      required
                      value={gotra}
                      onChange={(e) => setGotra(e.target.value)}
                      placeholder="e.g. Kashyap, Bhardwaj, Shiva"
                      className="w-full text-[13px] p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[13px] font-bold text-stone-800 block mb-1">
                      WhatsApp Mobile Number (व्हाट्सएप नंबर) *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full text-[13px] pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white font-medium"
                      />
                    </div>
                    <span className="text-[13px] text-stone-500 mt-0.5 block">
                      Video proof of sanctum consecration & courier dispatch sent here.
                    </span>
                  </div>

                  <div>
                    <label className="text-[13px] font-bold text-stone-800 block mb-1">
                      Delivery Address (घर का पता) *
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                      <textarea
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Flat/House No., Society Name, Landmark, City"
                        className="w-full text-[13px] pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 Footer */}
              <div className="p-4 bg-[#FAF5EB] border-t border-amber-200/90 space-y-2 flex-shrink-0">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg active:scale-95 transition cursor-pointer"
                >
                  <span>Continue to Auspicious Dakshina & Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setStep("thali")}
                  className="w-full text-center text-[13px] font-semibold text-stone-600 hover:text-stone-900 py-1 cursor-pointer"
                >
                  ← Back to Prasad Thali Review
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
                {/* Devotee Summary Pill */}
                <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-stone-500 font-medium">Yajman Devotee:</span>
                    <span className="font-bold text-[#C62828]">{fullName} ({gotra} Gotra)</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-stone-500 font-medium">Dispatch WhatsApp:</span>
                    <span className="font-bold text-stone-800">{phone}</span>
                  </div>
                  <div className="flex justify-between text-[13px] truncate">
                    <span className="text-stone-500 font-medium">Destination:</span>
                    <span className="font-medium text-stone-700 truncate max-w-[200px]">{address}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-stone-800 block">
                    Select Dakshina / Payment Method *
                  </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      aria-pressed={paymentMethod === "upi"}
                      onClick={() => setPaymentMethod("upi")}
                      className={`w-full p-3 rounded-xl border text-[13px] font-bold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "upi"
                          ? "border-[#E65100] bg-orange-50/80 text-[#BF360C] ring-1 ring-[#E65100]"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <div className="text-left">
                          <span className="block">Instant UPI (Google Pay / PhonePe / Paytm)</span>
                          <span className="text-[13px] font-normal text-stone-500">Zero surcharge • Instant temple receipt</span>
                        </div>
                      </div>
                      <span className="text-[13px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        Fastest
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "card"}
                      onClick={() => setPaymentMethod("card")}
                      className={`w-full p-3 rounded-xl border text-[13px] font-bold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "card"
                          ? "border-[#E65100] bg-orange-50/80 text-[#BF360C] ring-1 ring-[#E65100]"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#C62828]" />
                        <div className="text-left">
                          <span className="block">Debit / Credit Card / NetBanking</span>
                          <span className="text-[13px] font-normal text-stone-500">All major Indian banks supported</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "cod"}
                      onClick={() => setPaymentMethod("cod")}
                      className={`w-full p-3 rounded-xl border text-[13px] font-bold flex items-center justify-between transition cursor-pointer ${
                        paymentMethod === "cod"
                          ? "border-[#E65100] bg-orange-50/80 text-[#BF360C] ring-1 ring-[#E65100]"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-stone-600" />
                        <div className="text-left">
                          <span className="block">Cash on Sanctified Delivery (COD)</span>
                          <span className="text-[13px] font-normal text-stone-500">Pay at doorstep upon receiving consecrated box</span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="p-3 bg-[#FAF5EB] rounded-xl border border-amber-200 text-[13px] space-y-1.5">
                  <div className="flex justify-between text-stone-600">
                    <span>Prasad Items Subtotal:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {addOnsTotal > 0 && (
                    <div className="flex justify-between text-amber-900 font-semibold">
                      <span>Auspicious Add-ons (पावन अर्पण):</span>
                      <span>+₹{addOnsTotal}</span>
                    </div>
                  )}
                  {gauSevaAmount > 0 && (
                    <div className="flex justify-between text-amber-900 font-medium">
                      <span>Sacred Gau Seva Daan:</span>
                      <span>₹{gauSevaAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-600">
                    <span>Express Tamper-Safe Courier:</span>
                    <span className="text-emerald-700 font-bold">
                      {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-amber-300 font-bold text-sm text-[#111111]">
                    <span>Total Dakshina:</span>
                    <span className="text-lg text-[#E65100] font-black">₹{effectiveGrandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Step 3 Footer */}
              <div className="p-4 bg-[#FAF5EB] border-t border-amber-200/90 space-y-2 flex-shrink-0">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#111111] hover:brightness-110 text-amber-100 font-bold text-sm py-3 px-4 rounded-xl shadow-lg border border-[#D9A441] active:scale-95 transition cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4 text-[#D9A441]" />
                  <span>
                    {isProcessing ? "Consecrating Order & Confirming..." : `Confirm & Pay ₹${effectiveGrandTotal}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep("sankalp")}
                  className="w-full text-center text-[13px] font-semibold text-stone-600 hover:text-stone-900 py-1 cursor-pointer"
                >
                  ← Back to Devotee Details
                </button>
              </div>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 4: ORDER CONFIRMED & AUSPICIOUS CELEBRATION          */}
          {/* ======================================================== */}
          {step === "confirmed" && (
            <div className="flex-1 flex flex-col justify-between p-6 text-center space-y-6 overflow-y-auto">
              <div className="space-y-4 pt-4">
                <div className="w-16 h-16 rounded-[8px] bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center border-2 border-emerald-400 shadow-md">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>

                <div className="space-y-1">
                  <span className="text-[13px] font-bold text-[#E65100] uppercase tracking-widest font-devanagari">
                    ॥ शुभम् भवतु • संकल्प सिद्धः ॥
                  </span>
                  <h4 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                    Sacred Booking Confirmed!
                  </h4>
                  <p className="text-[13px] text-stone-600 max-w-xs mx-auto">
                    Your sanctified offering has been scheduled for morning mangala aarti consecration.
                  </p>
                </div>

                <div className="bg-[#FAF5EB] p-4 rounded-2xl border-2 border-[#D9A441]/60 text-[13px] space-y-2 text-left">
                  <div className="flex justify-between pb-1.5 border-b border-amber-200">
                    <span className="text-stone-500 font-medium">Tracking Order ID:</span>
                    <span className="font-mono font-bold text-[#C62828] text-sm">{confirmedOrderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Devotee Yajman:</span>
                    <span className="font-semibold text-stone-800">{fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Family Gotra:</span>
                    <span className="font-semibold text-stone-800">{gotra}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Live Video Proof:</span>
                    <span className="font-bold text-emerald-700">WhatsApp (+91 {phone})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleViewTracking}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg transition cursor-pointer"
                >
                  <span>Track Consecration & Courier Status</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full text-center text-[13px] font-semibold text-stone-600 hover:text-stone-900 py-2 cursor-pointer"
                >
                  Close & Continue Pilgrimage
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
