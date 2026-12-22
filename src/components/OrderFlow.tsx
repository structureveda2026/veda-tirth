"use client";

import React, { useState, useRef, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartItem } from "@/context/CartContext";
import { useAccount, DevoteeOrder } from "@/context/AccountContext";
import { playTempleBell, playShankhChime, playPaymentSuccessTone } from "@/lib/vedicAudio";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Heart,
  ArrowRight,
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

const STEP_SLUGS = { thali: "cart", sankalp: "details", payment: "payment", confirmed: "confirmation" } as const;
type OrderStep = keyof typeof STEP_SLUGS;
const STEP_CHANGED = "veda-order-step-changed";

function subscribeToOrderStep(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(STEP_CHANGED, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(STEP_CHANGED, listener);
  };
}

function readOrderStep(): OrderStep {
  const slug = new URLSearchParams(window.location.search).get("step");
  return (Object.keys(STEP_SLUGS) as OrderStep[]).find((step) => STEP_SLUGS[step] === slug) ?? "thali";
}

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

export default function OrderFlow() {
  const router = useRouter();
  const { devotee, addresses, addOrder } = useAccount();
  const {
    items,
    addToCart,
    isCartReady,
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

  const requestedStep = useSyncExternalStore(subscribeToOrderStep, readOrderStep, (): OrderStep => "thali");
  const [detailsApproved, setDetailsApproved] = useState(false);
  const [removedItem, setRemovedItem] = useState<CartItem | null>(null);
  const [nameInput, setFullName] = useState<string>();
  const [gotraInput, setGotra] = useState<string>();
  const [phoneInput, setPhone] = useState<string>();
  const [addressInput, setAddress] = useState<string>();
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"cashfree" | "upi" | "card" | "cod">("cashfree");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cashfreeTestOpen, setCashfreeTestOpen] = useState(false);
  const [lastOrderPaid, setLastOrderPaid] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [detailsError, setDetailsError] = useState<{ id: string; message: string } | null>(null);

  const step = requestedStep === "confirmed" && confirmedOrderId
    ? "confirmed"
    : items.length === 0 || requestedStep === "confirmed"
      ? "thali"
      : requestedStep === "payment" && !detailsApproved
        ? "sankalp"
        : requestedStep;
  const selectedPayment = paymentMethod === "cod" && !hasPhysicalPrasad ? "cashfree" : paymentMethod;

  const headingRef = useRef<HTMLHeadingElement>(null);

  const goToStep = (nextStep: OrderStep, replace = false) => {
    const url = new URL(window.location.href);
    if (nextStep === "thali") url.searchParams.delete("step");
    else url.searchParams.set("step", STEP_SLUGS[nextStep]);
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(STEP_CHANGED));
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  };

  const defaultAddress = addresses.find((entry) => entry.isDefault) ?? addresses[0];
  const fullName = nameInput ?? (sankalp.devoteeName || devotee?.fullName || "");
  const gotra = gotraInput ?? (sankalp.gotra || devotee?.primaryGotra || "");
  const phone = phoneInput ?? (sankalp.phone || devotee?.phone || "").replace(/\D/g, "").slice(-10);
  const address = addressInput ?? (defaultAddress ? `${defaultAddress.streetAddress}, ${defaultAddress.city} - ${defaultAddress.pincode}` : "");

  const continueShopping = () => router.push("/prasad");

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

  const handleProceedToSankalp = () => {
    setRemovedItem(null);
    goToStep("sankalp");
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const invalidField = !fullName.trim()
      ? { id: "order-name", message: "Enter the devotee name for Sankalp." }
      : !/^[6-9]\d{9}$/.test(digits)
        ? { id: "order-phone", message: "Enter a valid 10-digit Indian mobile number." }
        : hasPhysicalPrasad && !address.trim()
          ? { id: "order-address", message: "Enter the delivery address for your Prasad order." }
          : null;
    setDetailsError(invalidField);
    if (invalidField) {
      document.getElementById(invalidField.id)?.focus();
      return;
    }
    updateSankalp("devoteeName", fullName.trim());
    updateSankalp("phone", digits);
    updateSankalp("gotra", gotra.trim());
    setPhone(digits);
    setDetailsApproved(true);
    goToStep("payment", requestedStep === "payment");
  };

  const finalizeOrder = (paidViaCashfree: boolean) => {
    if (isProcessing || items.length === 0 || (!paidViaCashfree && !hasPhysicalPrasad)) return;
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
          method: paidViaCashfree ? `Cashfree (${selectedPayment.toUpperCase()})` : "COD",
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
      goToStep("confirmed", true);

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
          ? "Test payment completed. No money was charged."
          : `Booking ${generatedOrderId} recorded (COD / Payment pending)`,
      );
    }, 600);
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPayment === "cod") {
      finalizeOrder(false);
      return;
    }
    setCashfreeTestOpen(true);
  };

  const handleViewTracking = () => {
    const targetUrl = `/track-order?id=${confirmedOrderId || ""}`;
    router.push(targetUrl);
  };

  const steps = [
    { id: "thali", label: "Cart", title: "Review your cart" },
    { id: "sankalp", label: "Details", title: "Sankalp and delivery details" },
    { id: "payment", label: "Payment", title: "Review and choose payment" },
    { id: "confirmed", label: "Confirmation", title: "Order confirmation" },
  ] as const;
  const currentIndex = steps.findIndex((entry) => entry.id === step);

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-5 sm:px-6 sm:pt-8">
      <h1 ref={headingRef} tabIndex={-1} className="scroll-mt-32 font-veda-serif text-2xl font-bold text-[#7E0F15] sm:text-[32px]">
        {steps[currentIndex].title}
      </h1>

      {(items.length > 0 || step === "confirmed") && (
        <nav aria-label="Order progress" className="my-5 rounded-xl border border-[#EBD7B0] bg-[#FFFDF8] p-3 sm:p-4">
          <ol className="grid grid-cols-4 gap-1 text-center sm:gap-4">
            {steps.map((entry, index) => {
              const current = index === currentIndex;
              const done = index < currentIndex;
              return (
                <li key={entry.id} aria-current={current ? "step" : undefined} className="flex min-w-0 flex-col items-center gap-1.5">
                  <span className={`flex size-8 items-center justify-center rounded-full border text-sm font-semibold ${current || done ? "border-[#7E0F15] bg-[#7E0F15] text-white" : "border-[#D9C29A] bg-[#FFF9EF] text-[#6B5A4A]"}`}>
                    {done ? <Check className="size-4" aria-hidden="true" /> : index + 1}
                  </span>
                  <span className={`text-xs font-semibold sm:text-sm ${current ? "text-[#7E0F15]" : "text-[#6B5A4A]"}`}>{entry.label}</span>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {/* STEP 1: CART ITEMS                                       */}
      {/* ======================================================== */}
      {!isCartReady && <p role="status" className="mt-3 text-sm text-[#6B5A4A]">Loading your cart…</p>}
      {isCartReady && step === "thali" && (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-start">
          {removedItem && (
            <div className="flex flex-wrap items-center justify-between gap-x-3 rounded-xl border border-[#EBD7B0] bg-[#FFFDF8] px-3 text-sm lg:col-span-2">
              <p role="status">Removed {removedItem.product.name} from your cart.</p>
              <button
                type="button"
                className="min-h-[44px] px-2 font-semibold text-[#7E0F15] underline underline-offset-2"
                onClick={() => {
                  addToCart(removedItem.product, removedItem.quantity, { stayOnPage: true });
                  setRemovedItem(null);
                  headingRef.current?.focus();
                }}
              >
                Undo
              </button>
            </div>
          )}
          <div className={`min-w-0 space-y-3 ${items.length === 0 ? "lg:col-span-2" : ""}`}>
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
                      router.push("/prasad");
                    }}
                    className="min-h-[44px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
                  >
                    Browse Prasad
                  </button>
                  <button
                    type="button"
                    onClick={() => {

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
                      <h3 className="font-veda-serif text-base font-bold text-[#2A1A12] break-words">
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
                            disabled={item.quantity <= 1}
                            className="size-11 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-l-full transition cursor-pointer disabled:cursor-default disabled:opacity-45"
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
                            className="size-11 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-r-full transition cursor-pointer"
                            aria-label={`Increase quantity of ${item.product.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setRemovedItem(item);
                            removeFromCart(item.product.id);
                            headingRef.current?.focus();
                          }}
                          className="inline-flex size-11 items-center justify-center rounded-full text-[#9A3412] hover:bg-[#FEF2F2] hover:text-[#7E0F15] transition cursor-pointer"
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
                    Add a temple offering
                  </p>
                  <p className="text-[11px] text-[#5A4634]">
                    Browse Chadhava offerings
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {

                    router.push("/chadhava");
                  }}
                  className="shrink-0 min-h-[44px] px-3.5 rounded-full border border-[#7E0F15]/40 bg-[#FFF9EF] hover:bg-[#7E0F15] hover:text-white text-[#7E0F15] text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Add Now</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Optional add-ons */}
            {items.length > 0 && (
              <details className="rounded-2xl border border-[#EBD7B0] bg-[#FFFDF8] px-3.5">
                <summary className="min-h-[44px] cursor-pointer py-3 font-semibold text-[#7E0F15]">
                  Add-ons (optional){selectedAddOnIds.length > 0 && <span> · {selectedAddOnIds.length} selected</span>}
                </summary>

                <div className="space-y-1.5 pb-3.5">
                  {AUSPICIOUS_ADDONS.map((addon) => {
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
                            <span className="text-sm font-semibold text-[#2A1A12] block">
                              {addon.name}
                            </span>
                            <span className="text-sm text-[#6B5A4A] block">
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
              </details>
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
            <div className="space-y-3 rounded-xl border border-[#EBD7B0] bg-[#FFFDF8] p-4 sm:p-5 lg:sticky lg:top-28">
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
                <span>Continue to details</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={continueShopping}
                className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FCECD2] text-[#7E0F15] font-semibold text-xs sm:text-sm py-2 px-4 rounded-full transition cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Continue Shopping</span>
              </button>

            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* STEP 2: DEVOTEE SANKALP & DELIVERY ADDRESS               */}
      {/* ======================================================== */}
      {step === "sankalp" && (
        <form
          noValidate
          onSubmit={handleProceedToPayment}
          onChange={() => {
            setDetailsApproved(false);
            setDetailsError(null);
          }}
          className="mx-auto w-full max-w-3xl overflow-hidden rounded-xl border border-[#EBD7B0] bg-[#FFFDF8]"
        >
          <div className="space-y-5 p-4 sm:p-6">
            <div className="space-y-3">
              <div>
                <label htmlFor="order-name" className="text-sm font-semibold text-[#111111] block mb-1">
                  Devotee Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="text"
                    required
                    id="order-name" name="fullName" autoComplete="name" value={fullName}
                    aria-invalid={detailsError?.id === "order-name"}
                    aria-describedby={detailsError?.id === "order-name" ? "order-name-error" : undefined}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full min-h-[44px] text-base pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#D9A441] focus:outline-none bg-white font-medium text-[#111111]"
                  />
                </div>
                {detailsError?.id === "order-name" && (
                  <p id="order-name-error" role="alert" className="mt-1.5 text-sm text-[#991B1B]">{detailsError.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="order-gotra" className="text-sm font-semibold text-[#111111] block mb-1">
                  Gotra (Optional)
                </label>
                <input
                  type="text"
                  id="order-gotra" name="gotra" value={gotra}
                  onChange={(e) => setGotra(e.target.value)}
                  placeholder="e.g. Kashyap, Bhardwaj, or leave blank"
                  className="w-full min-h-[44px] text-base p-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#D9A441] focus:outline-none bg-white font-medium text-[#111111]"
                />
              </div>

              <div>
                <label htmlFor="order-phone" className="text-sm font-semibold text-[#111111] block mb-1">
                  WhatsApp Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    id="order-phone" name="phone" autoComplete="tel-national" value={phone}
                    aria-invalid={detailsError?.id === "order-phone"}
                    aria-describedby={detailsError?.id === "order-phone" ? "order-phone-error" : undefined}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit Indian mobile number"
                    className="w-full min-h-[44px] text-base pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#D9A441] focus:outline-none bg-white font-medium text-[#111111]"
                  />
                </div>
                {detailsError?.id === "order-phone" && (
                  <p id="order-phone-error" role="alert" className="mt-1.5 text-sm text-[#991B1B]">{detailsError.message}</p>
                )}
              </div>

              {hasPhysicalPrasad ? (
                <div>
                  <label htmlFor="order-address" className="text-sm font-semibold text-[#111111] block mb-1">
                    Delivery Address *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#555555] absolute left-3 top-3 pointer-events-none" />
                    <textarea
                      rows={2}
                      required
                      id="order-address" name="address" autoComplete="street-address" value={address}
                      aria-invalid={detailsError?.id === "order-address"}
                      aria-describedby={detailsError?.id === "order-address" ? "order-address-error" : undefined}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House/Flat No., Street, Landmark, City, PIN"
                      className="w-full min-h-[44px] text-base pl-9 pr-3 py-2.5 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-[#D9A441] focus:outline-none bg-white font-medium text-[#111111]"
                    />
                  </div>
                  {detailsError?.id === "order-address" && (
                    <p id="order-address-error" role="alert" className="mt-1.5 text-sm text-[#991B1B]">{detailsError.message}</p>
                  )}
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
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-base py-2.5 px-4 rounded-2xl transition cursor-pointer"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToStep("thali")}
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
        <form onSubmit={handleCompleteOrder} className="mx-auto w-full max-w-3xl overflow-hidden rounded-xl border border-[#EBD7B0] bg-[#FFFDF8]">
          <div className="space-y-5 p-4 sm:p-6">
            <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5E5] space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-[#555555] font-medium">Name & Gotra:</span>
                <span className="font-semibold text-[#111111]">{fullName}{gotra.trim() ? ` (${gotra.trim()})` : ""}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#555555] font-medium">WhatsApp:</span>
                <span className="font-semibold text-[#111111]">{phone}</span>
              </div>
              {hasPhysicalPrasad && (
                <div className="flex justify-between gap-4 text-sm">
                  <span className="shrink-0 font-medium text-[#555555]">Address:</span>
                  <span className="min-w-0 break-words text-right font-medium text-[#555555]">{address}</span>
                </div>
              )}
            </div>

            {/* Payment Methods */}
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-[#111111]">Payment method</h2>
              <div className="space-y-2">
                <button
                  type="button"
                  aria-pressed={selectedPayment === "cashfree"}
                  onClick={() => setPaymentMethod("cashfree")}
                  className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                    selectedPayment === "cashfree"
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
                      <span className="block text-[#111111]">UPI (test)</span>
                      <span className="text-sm font-normal text-[#555555]">Simulate a UPI payment</span>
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
                      <span className="block text-[#111111]">Card / NetBanking (test)</span>
                      <span className="text-sm font-normal text-[#555555]">Simulate a card or bank payment</span>
                    </div>
                  </div>
                </button>

                {hasPhysicalPrasad && <button
                  type="button"
                  aria-pressed={selectedPayment === "cod"}
                  onClick={() => setPaymentMethod("cod")}
                  className={`w-full p-3 rounded-2xl border text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                    selectedPayment === "cod"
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
                </button>}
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
              Online payment is in test mode. No money is charged.
            </p>
          </div>

          {/* Step 3 Footer */}
          <div className="p-4 bg-[#FFFFFF] border-t border-[#E5E5E5] space-y-2 flex-shrink-0">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-base py-2.5 px-4 rounded-2xl transition-colors cursor-pointer disabled:opacity-60"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>
                {isProcessing
                  ? "Processing..."
                  : selectedPayment === "cod"
                    ? `Confirm COD Booking • ₹${effectiveGrandTotal.toLocaleString("en-IN")}`
                    : `Pay via Cashfree (Test) • ₹${effectiveGrandTotal.toLocaleString("en-IN")}`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => goToStep("sankalp")}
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
        <div className="mx-auto max-w-xl rounded-xl border border-[#EBD7B0] bg-[#FFFDF8] p-6 text-center space-y-6">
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
                  ? "Test payment completed"
                  : "Order placed"}
              </h3>
              <p className="text-sm text-[#555555] max-w-xs mx-auto">
                {lastOrderPaid
                  ? "No money was charged. This order was recorded in test mode."
                  : "Pay when your Prasad is delivered."}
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
                  {lastOrderPaid ? "Simulated payment" : "Pay on delivery"}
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
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-base py-2.5 px-4 rounded-2xl transition cursor-pointer"
            >
              <span>Track Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={continueShopping}
              className="w-full text-center text-sm font-semibold text-[#555555] hover:text-[#111111] py-2 cursor-pointer"
            >
              Continue shopping
            </button>
          </div>
        </div>
      )}
      {/* Cashfree Sandbox Test Payment Modal */}
      {cashfreeTestOpen && (
        <dialog
          ref={(dialog) => {
            if (dialog && !dialog.open) dialog.showModal();
          }}
          aria-labelledby="order-payment-dialog-title"
          className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#EBD7B0] bg-[#FFFDF8] text-[#2A1A12] shadow-2xl backdrop:bg-black/60"
          onCancel={(event) => {
            if (isProcessing) event.preventDefault();
          }}
          onClose={() => setCashfreeTestOpen(false)}
        >
          <div>
            <div className="px-5 py-4 bg-[#FFF8DB] text-[#111111] border-b border-[#EAEAEA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C62828]" />
                <div>
                  <p id="order-payment-dialog-title" className="text-sm font-bold text-[#111111]">Cashfree Payments • Sandbox Test</p>
                  <p className="text-xs text-[#555555]">Veda Structure Checkout Simulator</p>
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
                  {selectedPayment.toUpperCase()} (Cashfree Sandbox)
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => finalizeOrder(true)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                >
                  {isProcessing ? "Simulating payment…" : "Simulate successful payment"}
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
        </dialog>
      )}
    </div>
  );
}
