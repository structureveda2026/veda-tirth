"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Flame,
  HandHeart,
  Lock,
  MapPin,
  Plus,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { useAccount } from "@/context/AccountContext";
import {
  PageHero,
  SectionShell,
  EmptyState,
  FormField,
  StickyCTA,
  formatINR,
  inputBaseClass,
} from "@/components/page";

type PaymentMethod = "upi" | "card" | "netbanking" | "wallet" | "cod";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "upi", label: "UPI / QR", sub: "Google Pay, PhonePe, Paytm, BHIM", icon: QrCode },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", sub: "All major Indian banks", icon: Building2 },
  { id: "wallet", label: "Wallets", sub: "Paytm, Amazon Pay, PhonePe", icon: Wallet },
  { id: "cod", label: "COD (Cash on Delivery)", sub: "Pay at doorstep for prasad orders", icon: Truck },
];

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    shippingFee,
    gauSevaAmount,
    grandTotal,
    hasPhysicalPrasad,
    sankalp,
    updateSankalp,
    removeFromCart,
    clearCart,
    setActiveOrder,
  } = useCart();
  const { devotee, addresses, addOrder } = useAccount();

  const [fullName, setFullName] = useState(sankalp.devoteeName || "");
  const [phone, setPhone] = useState(sankalp.phone || "");
  const [gotra, setGotra] = useState(sankalp.gotra || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [editingAddress, setEditingAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [cashfreeTestOpen, setCashfreeTestOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [lastOrderPaid, setLastOrderPaid] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    if (devotee) {
      setFullName((p) => p || devotee.fullName);
      setPhone((p) => p || devotee.phone);
      setGotra((p) => p || devotee.primaryGotra || "");
    }
    if (addresses.length > 0) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      if (def) {
        setAddress((p) => p || def.streetAddress);
        setCity((p) => p || def.city);
        setPincode((p) => p || def.pincode);
      }
    } else {
      setEditingAddress(true);
    }
  }, [devotee, addresses]);

  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter your full name";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ""))) {
      next.phone = "Enter valid 10-digit mobile number";
    }
    if (hasPhysicalPrasad) {
      if (!address.trim()) next.address = "Enter delivery address";
      if (!city.trim()) next.city = "Enter city";
      if (!/^\d{6}$/.test(pincode.trim())) next.pincode = "Enter valid 6-digit pincode";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setEditingAddress(true);
      toast.error("Please complete the required delivery & Sankalp fields.");
      return false;
    }
    return true;
  };

  const finalizeOrder = (paidViaCashfree: boolean) => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      const orderId = `VT-${Math.floor(100000 + Math.random() * 900000)}`;
      updateSankalp("devoteeName", fullName.trim());
      updateSankalp("phone", phone.trim());
      updateSankalp("gotra", gotra.trim() || "Kashyap");

      addOrder({
        orderId,
        orderType: hasPhysicalPrasad ? "prasad" : "chadhava",
        paymentStatus: paidViaCashfree ? "paid" : "pending",
        templeName: items[0]?.product.templeName || "VedaTirth Mandir",
        templeHindi: items[0]?.product.hindiTempleName || "",
        deityName: "Sacred Offering",
        templeImage: items[0]?.product.images[0] || "/banner_prasad_hero.jpg",
        orderDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        devoteeName: fullName.trim(),
        devoteePhone: phone.trim(),
        gotra: gotra.trim() || "Kashyap",
        occasion: sankalp.occasion || "General",
        destinationCity: city.trim() || "Online",
        destinationPincode: pincode.trim() || "000000",
        address: hasPhysicalPrasad ? `${address.trim()}, ${city.trim()} - ${pincode.trim()}` : "Temple Sanctum",
        currentStatus: paidViaCashfree ? "Paid via Cashfree (Test)" : "Order Placed (COD)",
        currentStatusHindi: paidViaCashfree ? "भुगतान सफल • आर्डर प्राप्त" : "आर्डर प्राप्त",
        currentStepIndex: paidViaCashfree ? 2 : 1,
        courierName: "Express Sacred Dispatch",
        awbNumber: orderId,
        courierTrackingUrl: "/track-order",
        estimatedDelivery: "3-5 Business Days",
        tamperSealId: `SEAL-${orderId}`,
        amount: grandTotal,
        paymentBreakdown: {
          subtotal,
          gauSeva: gauSevaAmount,
          shippingFee: hasPhysicalPrasad ? shippingFee : 0,
          total: grandTotal,
          method: paidViaCashfree ? `Cashfree Test (${paymentMethod.toUpperCase()})` : "COD",
        },
        items: items.map((i) => ({
          name: i.product.name,
          hindiName: i.product.hindiName,
          quantity: i.quantity,
          weight: i.product.packageWeight,
          image: i.product.images[0],
        })),
      });

      setActiveOrder({
        orderId,
        items,
        totalAmount: grandTotal,
        devoteeName: fullName.trim(),
        gotra: gotra.trim() || "Kashyap",
        destinationCity: city.trim() || "Online",
        pincode: pincode.trim() || "000000",
        date: new Date().toISOString(),
      });

      clearCart();
      setIsProcessingPayment(false);
      setCashfreeTestOpen(false);
      setLastOrderPaid(paidViaCashfree);
      setConfirmedId(orderId);
      toast.success(
        paidViaCashfree
          ? `Cashfree Test Payment Successful! Order ${orderId}`
          : "Order placed successfully (COD)!"
      );
    }, 500);
  };

  const handlePlaceOrder = () => {
    if (!validateDetails()) return;
    if (paymentMethod === "cod") {
      finalizeOrder(false);
      return;
    }
    setCashfreeTestOpen(true);
  };

  const applySavedAddress = (addrId: string) => {
    const selected = addresses.find((a) => a.id === addrId);
    if (!selected) return;
    setFullName(selected.fullName);
    setPhone(selected.phone);
    setAddress(selected.streetAddress);
    setCity(selected.city);
    setPincode(selected.pincode);
    setEditingAddress(false);
    setErrors({});
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title={confirmedId ? "Order Confirmed" : "Secure Checkout"}
        description={
          confirmedId
            ? "Your sacred offering has been recorded with devotion."
            : "Complete your order with peace of mind."
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout", href: "/checkout" },
        ]}
        imageSrc="/hero_vedic_altar_banner.jpg"
        imageAlt="Sacred Vedic altar for puja and prasad"
      />

      <SectionShell className="flex-1">
        {confirmedId ? (
          <div className="max-w-xl mx-auto rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-6 sm:p-8 text-center space-y-4 shadow-[0_8px_24px_rgba(126,15,21,0.08)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#ECFDF5] border border-[#BBF7D0] flex items-center justify-center text-[#166534]">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              {lastOrderPaid ? "Payment Successful & Order Confirmed" : "Order Placed Successfully"}
            </h2>
            <p className="text-sm text-[#5A4634]">
              Order ID: <strong className="text-[#2A1A12] tabular-nums">{confirmedId}</strong> ·{" "}
              <span className={lastOrderPaid ? "font-semibold text-[#166534]" : "font-semibold text-[#7E0F15]"}>
                {lastOrderPaid ? "Paid (Cashfree Test)" : "Pending (COD)"}
              </span>
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`/track-order?id=${encodeURIComponent(confirmedId)}`}
                className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Track Order</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/prasad"
                className="min-h-[46px] px-6 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold inline-flex items-center transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your Thali is Empty"
            description="Add prasad or Chadhava offerings before proceeding to checkout."
            actionLabel="Browse Prasad"
            actionHref="/prasad"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: 1. Delivery Address, 2. Order Items, 3. Payment Method */}
            <div className="lg:col-span-7 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-6 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
              {/* 1. Delivery Address & Sankalp */}
              <section aria-labelledby="checkout-address-heading" className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 id="checkout-address-heading" className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
                    1. Delivery Address &amp; Sankalp
                  </h2>
                  {!editingAddress && (
                    <button
                      type="button"
                      onClick={() => setEditingAddress(true)}
                      className="text-xs font-semibold text-[#7E0F15] hover:underline underline-offset-4"
                    >
                      Change
                    </button>
                  )}
                </div>

                {!editingAddress && fullName && phone && (!hasPhysicalPrasad || (address && city && pincode)) ? (
                  <div className="rounded-xl border border-[#EBD1A7] bg-[#FFF8EB] p-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#FCECD2] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 text-sm">
                        <p className="font-bold text-[#2A1A12]">
                          {fullName} <span className="font-normal text-[#6B5A4A] tabular-nums">· {phone}</span>
                        </p>
                        {hasPhysicalPrasad && (
                          <p className="text-[#5A4634] mt-0.5">
                            {address}, {city} - {pincode}
                          </p>
                        )}
                        <p className="text-xs text-[#9A6B16] font-semibold mt-1">
                          Gotra: {gotra || "Kashyap"}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {addresses.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {addresses.map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => applySavedAddress(a.id)}
                            className="px-3 py-1.5 rounded-full border border-[#E7CCA0] bg-[#FFF8EB] hover:border-[#7E0F15] text-xs font-semibold text-[#2A1A12]"
                          >
                            Use {a.label}: {a.city}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FormField id="co-name" label="Full Name" required error={errors.fullName}>
                        <input
                          id="co-name"
                          type="text"
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={inputBaseClass}
                        />
                      </FormField>
                      <FormField id="co-phone" label="Mobile Number" required error={errors.phone}>
                        <input
                          id="co-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={inputBaseClass}
                        />
                      </FormField>
                    </div>

                    <FormField id="co-gotra" label="Family Gotra (Optional)">
                      <input
                        id="co-gotra"
                        type="text"
                        value={gotra}
                        onChange={(e) => setGotra(e.target.value)}
                        placeholder="e.g. Kashyap"
                        className={inputBaseClass}
                      />
                    </FormField>

                    {hasPhysicalPrasad && (
                      <>
                        <FormField id="co-addr" label="Delivery Address" required error={errors.address}>
                          <input
                            id="co-addr"
                            type="text"
                            autoComplete="street-address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className={inputBaseClass}
                          />
                        </FormField>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <FormField id="co-city" label="City" required error={errors.city}>
                            <input
                              id="co-city"
                              type="text"
                              autoComplete="address-level2"
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              className={inputBaseClass}
                            />
                          </FormField>
                          <FormField id="co-pin" label="Pincode" required error={errors.pincode}>
                            <input
                              id="co-pin"
                              type="text"
                              inputMode="numeric"
                              autoComplete="postal-code"
                              maxLength={6}
                              value={pincode}
                              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                              className={inputBaseClass}
                            />
                          </FormField>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <Link
                  href="/account/addresses"
                  className="w-full min-h-[40px] rounded-xl border border-dashed border-[#D9A441] bg-[#FFF9EF]/80 hover:bg-[#FBEFD6] text-xs font-semibold text-[#7E0F15] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Manage Saved Addresses</span>
                </Link>
              </section>

              <hr className="border-[#EFE0C4]" />

              {/* 2. Order Items */}
              <section aria-labelledby="checkout-items-heading" className="space-y-3">
                <h2 id="checkout-items-heading" className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
                  2. Order Items
                </h2>
                <div className="space-y-2.5">
                  {items.map((i) => (
                    <div
                      key={i.product.id}
                      className="rounded-xl border border-[#F1DDBB] bg-[#FFF8EB] p-3 flex items-center gap-3.5"
                    >
                      <img
                        src={i.product.images?.[0] || "/hero_prasad_box.jpg"}
                        alt={i.product.name}
                        className="w-16 h-14 rounded-lg object-cover border border-[#EBD7B0] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-veda-serif text-sm sm:text-base font-bold text-[#2A1A12] truncate">
                          {i.product.name}
                        </p>
                        <p className="text-xs text-[#6B5A4A]">Qty: {i.quantity}</p>
                      </div>
                      <div className="text-right shrink-0 space-y-1">
                        <p className="text-sm sm:text-base font-bold text-[#7E0F15] tabular-nums">
                          {formatINR(i.product.price * i.quantity)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(i.product.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] hover:text-[#7E0F15]"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="border-[#EFE0C4]" />

              {/* 3. Payment Method */}
              <section aria-labelledby="checkout-payment-heading" className="space-y-3">
                <h2 id="checkout-payment-heading" className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
                  3. Payment Method
                </h2>
                <div className="rounded-xl border border-[#EBD1A7] bg-[#FFFDF8] divide-y divide-[#F1DDBB] overflow-hidden">
                  {PAYMENT_OPTIONS.map(({ id, label, sub, icon: Icon }) => {
                    const selected = paymentMethod === id;
                    return (
                      <label
                        key={id}
                        className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                          selected ? "bg-[#FCECD2]/75" : "hover:bg-[#FFF8EB]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={id}
                          checked={selected}
                          onChange={() => setPaymentMethod(id)}
                          className="accent-[#7E0F15] w-4 h-4 shrink-0"
                        />
                        <Icon className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-semibold text-[#2A1A12]">{label}</span>
                          <span className="block text-xs text-[#6B5A4A]">{sub}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="hidden lg:inline-flex w-full min-h-[50px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold shadow-[0_8px_20px_rgba(126,15,21,0.25)] items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                  <span>Pay Securely {formatINR(grandTotal)}</span>
                </button>
              </section>
            </div>

            {/* Right Column: Order Summary + Security & Trust */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-3 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
                <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                  Order Summary ({items.length})
                </h2>
                <div className="space-y-2.5 text-sm py-3 border-y border-[#EFE0C4]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A4634]">Item Total</span>
                    <span className="font-semibold tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A4634]">Delivery Charges</span>
                    <span className="font-semibold tabular-nums">
                      {shippingFee === 0 ? "₹0" : formatINR(shippingFee)}
                    </span>
                  </div>
                  {gauSevaAmount > 0 && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#5A4634]">Gau Seva</span>
                      <span className="font-semibold tabular-nums">{formatINR(gauSevaAmount)}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="font-bold text-base text-[#2A1A12]">Total Amount</span>
                  <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                    {formatINR(grandTotal)}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-[#D4E4C8] bg-[#F5F9EE] p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#E3F1D6] text-[#2F6B2F] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#2A1A12]">100% Secure &amp; Trusted</p>
                  <p className="text-xs text-[#5A4634]">Your information is safe with us.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-4 space-y-3">
                {[
                  { icon: Users, label: "Trusted by Lakhs of Devotees" },
                  { icon: Flame, label: "Authentic Rituals & Prasadam" },
                  { icon: HandHeart, label: "Dedicated Seva Support" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-sm font-semibold text-[#2A1A12]">
                    <span className="w-8 h-8 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}
      </SectionShell>

      {!confirmedId && items.length > 0 && (
        <StickyCTA
          label={`Pay Securely ${formatINR(grandTotal)}`}
          price={grandTotal}
          priceLabel="Total Amount"
          onAction={handlePlaceOrder}
        />
      )}

      {cashfreeTestOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          onClick={() => {
            if (!isProcessingPayment) setCashfreeTestOpen(false);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#EBD7B0] bg-[#FFFDF8] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#FCECD2] border-b border-[#EBD7B0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#7E0F15]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#2A1A12]">Cashfree Payments • Sandbox Test</p>
                  <p className="text-xs text-[#5A4634]">VedaTirth Checkout Simulator</p>
                </div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#7E0F15] text-white">
                TEST MODE
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-[#FFF8EB] border border-[#EBD1A7] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5A4634]">Payable Amount</span>
                <span className="text-lg font-bold text-[#7E0F15] tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <div className="text-xs text-[#5A4634] space-y-1">
                <p>
                  <strong className="text-[#2A1A12]">Devotee:</strong> {fullName} ({phone})
                </p>
                <p>
                  <strong className="text-[#2A1A12]">Payment Mode:</strong>{" "}
                  {paymentMethod.toUpperCase()} (Cashfree Sandbox)
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={() => finalizeOrder(true)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-full bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                >
                  {isProcessingPayment ? "Verifying Cashfree Payment..." : "Simulate Payment Success (Paid)"}
                </button>
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={() => {
                    setCashfreeTestOpen(false);
                    toast.error("Cashfree Test Payment cancelled / failed.");
                  }}
                  className="w-full min-h-[40px] py-2 px-4 rounded-full border border-[#EBD1A7] bg-[#FFF9EF] hover:bg-[#FCECD2] text-xs font-semibold text-[#7E0F15] transition cursor-pointer"
                >
                  Cancel / Simulate Failed Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
