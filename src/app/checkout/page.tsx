"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ShieldCheck, ShoppingBag } from "lucide-react";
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
    clearCart,
    setActiveOrder,
  } = useCart();
  const { devotee, addresses, addOrder } = useAccount();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState(sankalp.devoteeName || "");
  const [phone, setPhone] = useState(sankalp.phone || "");
  const [gotra, setGotra] = useState(sankalp.gotra || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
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
    }
  }, [devotee, addresses]);

  const validateStep1 = () => {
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
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = () => {
    const orderId = `VT-${Math.floor(100000 + Math.random() * 900000)}`;
    updateSankalp("devoteeName", fullName.trim());
    updateSankalp("phone", phone.trim());
    updateSankalp("gotra", gotra.trim() || "Kashyap");

    addOrder({
      orderId,
      orderType: hasPhysicalPrasad ? "prasad" : "chadhava",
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
      currentStatus: "Order Placed",
      currentStatusHindi: "आर्डर प्राप्त",
      currentStepIndex: 1,
      courierName: "Express Sacred Dispatch",
      awbNumber: orderId,
      courierTrackingUrl: "/track-order",
      estimatedDelivery: "3-5 Business Days",
      tamperSealId: `SEAL-${orderId}`,
      amount: grandTotal,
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
    setConfirmedId(orderId);
    toast.success("Order placed successfully!");
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) handlePlaceOrder();
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title={confirmedId ? "Order Confirmed" : "Sacred Thali Checkout"}
        hindiEyebrow="॥ शुभ आर्डर ॥"
        description="Complete your address and Sankalp details to place your order."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout", href: "/checkout" },
        ]}
      />

      <SectionShell className="flex-1">
        {confirmedId ? (
          <div className="max-w-xl mx-auto rounded-[16px] border border-[#E3D3B3] bg-white p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#ECFDF5] border border-[#BBF7D0] flex items-center justify-center text-[#166534]">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              Order Placed Successfully
            </h2>
            <p className="text-sm text-[#6B5A4A]">
              Order ID: <strong className="text-[#2A1A12]">{confirmedId}</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`/track-order?id=${encodeURIComponent(confirmedId)}`}
                className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Track Order</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/prasad"
                className="min-h-[46px] px-6 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] text-[#7E0F15] text-sm font-semibold inline-flex items-center"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* Stepper */}
              <ol className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { n: 1, label: "Address & Sankalp" },
                  { n: 2, label: "Review" },
                  { n: 3, label: "Confirm" },
                ].map((s) => (
                  <li
                    key={s.n}
                    className={`p-3 rounded-[10px] border text-sm font-semibold ${
                      step === s.n
                        ? "border-[#7E0F15] bg-[#FBEFD6] text-[#7E0F15]"
                        : step > s.n
                        ? "border-[#B8893A] bg-white text-[#2A1A12]"
                        : "border-[#F1DDBB] bg-white/60 text-[#6B5A4A]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 text-xs">
                      {step > s.n ? <Check className="w-3.5 h-3.5" /> : `Step ${s.n}`}
                    </span>
                    <p className="truncate">{s.label}</p>
                  </li>
                ))}
              </ol>

              <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-4">
                {step === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  </>
                )}

                {step === 2 && (
                  <div className="space-y-3 text-sm">
                    <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">
                      Review Details
                    </h2>
                    <p>
                      <strong>Devotee:</strong> {fullName} ({phone})
                    </p>
                    <p>
                      <strong>Gotra:</strong> {gotra || "Kashyap"}
                    </p>
                    {hasPhysicalPrasad && (
                      <p>
                        <strong>Delivery Address:</strong> {address}, {city} - {pincode}
                      </p>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-3 text-sm">
                    <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">
                      Confirm &amp; Place Order
                    </h2>
                    <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FBEFD6] p-4 flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#7E0F15] shrink-0 mt-0.5" />
                      <p>
                        Total payable: <strong>{formatINR(grandTotal)}</strong>. Our seva desk will
                        share your confirmation and tracking link on WhatsApp.
                      </p>
                    </div>
                  </div>
                )}

                <div className="hidden lg:flex items-center justify-between pt-4 border-t border-[#F1DDBB]">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                      className="min-h-[44px] px-5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] text-sm font-semibold text-[#7E0F15] inline-flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold inline-flex items-center gap-2"
                  >
                    <span>{step === 3 ? "Place Order" : "Continue"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-3">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                Thali Summary ({items.length})
              </h2>
              <div className="space-y-2 text-sm py-3 border-y border-[#F1DDBB]">
                {items.map((i) => (
                  <div key={i.product.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {i.product.name} × {i.quantity}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {formatINR(i.product.price * i.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-[#F1DDBB]">
                  <span className="text-[#6B5A4A]">Shipping</span>
                  <span className="font-semibold tabular-nums">
                    {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                  </span>
                </div>
                {gauSevaAmount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6B5A4A]">Gau Seva</span>
                    <span className="font-semibold tabular-nums">{formatINR(gauSevaAmount)}</span>
                  </div>
                )}
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-[#2A1A12]">Grand Total</span>
                <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </aside>
          </div>
        )}
      </SectionShell>

      {!confirmedId && items.length > 0 && (
        <StickyCTA
          label={step === 3 ? "Place Order" : "Continue"}
          price={grandTotal}
          priceLabel={`Step ${step} of 3`}
          onAction={handleNext}
        />
      )}

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
