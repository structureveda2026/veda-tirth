"use client";

import React, { useState } from "react";
import { MapPin, Plus, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAccount, SavedAddress } from "@/context/AccountContext";
import { EmptyState, FormField, VedaBadge, inputBaseClass } from "@/components/page";

const PINCODE_MAP: Record<string, { city: string; state: string }> = {
  "221001": { city: "Varanasi", state: "Uttar Pradesh" },
  "224123": { city: "Ayodhya", state: "Uttar Pradesh" },
  "281121": { city: "Vrindavan", state: "Uttar Pradesh" },
  "249401": { city: "Haridwar", state: "Uttarakhand" },
  "400001": { city: "Mumbai", state: "Maharashtra" },
  "110001": { city: "New Delhi", state: "Delhi" },
  "560001": { city: "Bengaluru", state: "Karnataka" },
};

export default function AddressesPage() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress, devotee } = useAccount();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [label, setLabel] = useState<SavedAddress["label"]>("Home");
  const [fullName, setFullName] = useState(devotee?.fullName || "");
  const [phone, setPhone] = useState(devotee?.phone || "");
  const [streetAddress, setStreetAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [isDefault, setIsDefault] = useState(addresses.length === 0);

  const handlePincodeChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 6);
    setPincode(cleaned);
    if (cleaned.length === 6 && PINCODE_MAP[cleaned]) {
      setCity(PINCODE_MAP[cleaned].city);
      setState(PINCODE_MAP[cleaned].state);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !streetAddress.trim() || !/^\d{6}$/.test(pincode) || !city.trim()) {
      toast.error("Please fill all required address fields.");
      return;
    }

    addAddress({
      label,
      isDefault,
      fullName: fullName.trim(),
      phone: phone.trim(),
      streetAddress: streetAddress.trim(),
      landmark: landmark.trim() || undefined,
      city: city.trim(),
      state: state.trim() || "India",
      pincode: pincode.trim(),
    });

    toast.success("Address saved!");
    setIsFormOpen(false);
    setStreetAddress("");
    setLandmark("");
    setPincode("");
    setCity("");
    setState("");
  };

  const handleDelete = (addr: SavedAddress) => {
    if (typeof window !== "undefined" && !window.confirm(`Delete "${addr.label}" address for ${addr.fullName}?`)) {
      return;
    }
    deleteAddress(addr.id);
    toast.success("Address removed");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
            Saved Addresses
          </h1>
          <p className="text-sm text-[#6B5A4A]">
            Manage delivery addresses for consecrated temple prasad.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen((v) => !v)}
          className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>{isFormOpen ? "Cancel" : "Add New Address"}</span>
        </button>
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-4 shadow-[0_6px_20px_rgba(126,15,21,0.06)]"
        >
          <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">New Delivery Address</h2>

          <div className="flex flex-wrap gap-2">
            {(["Home", "Office", "Temple/Altar"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setLabel(t)}
                className={`min-h-[38px] px-4 rounded-full text-sm font-semibold border ${
                  label === t
                    ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                    : "bg-[#FFF8EC] text-[#2A1A12] border-[#E3D3B3]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="addr-name" label="Recipient Name" required>
              <input
                id="addr-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField id="addr-phone" label="Mobile Number" required>
              <input
                id="addr-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
          </div>

          <FormField id="addr-street" label="Street Address / House No." required>
            <input
              id="addr-street"
              type="text"
              autoComplete="street-address"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              className={inputBaseClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField id="addr-pin" label="6-Digit Pincode" required>
              <input
                id="addr-pin"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                value={pincode}
                onChange={(e) => handlePincodeChange(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField id="addr-city" label="City" required>
              <input
                id="addr-city"
                type="text"
                autoComplete="address-level2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField id="addr-state" label="State" required>
              <input
                id="addr-state"
                type="text"
                autoComplete="address-level1"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#2A1A12] cursor-pointer">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 accent-[#7E0F15]"
            />
            <span>Set as default delivery address</span>
          </label>

          <div>
            <button
              type="submit"
              className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold"
            >
              Save Address
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No Saved Addresses"
          description="Add a delivery address for faster prasad and puja bookings."
          actionLabel="Add Address"
          onAction={() => setIsFormOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <VedaBadge tone="gold">{addr.label}</VedaBadge>
                  {addr.isDefault && <VedaBadge tone="maroon">Default</VedaBadge>}
                </div>
                <h2 className="font-veda-serif text-lg font-bold text-[#2A1A12]">
                  {addr.fullName}
                </h2>
                <p className="text-sm text-[#6B5A4A]">
                  {addr.streetAddress}
                  {addr.landmark ? `, ${addr.landmark}` : ""}
                </p>
                <p className="text-sm text-[#6B5A4A]">
                  {addr.city}, {addr.state} — {addr.pincode}
                </p>
                <p className="text-xs font-medium text-[#2A1A12]">Phone: {addr.phone}</p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#F1DDBB]">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDefaultAddress(addr.id);
                      toast.success("Default address updated");
                    }}
                    className="min-h-[38px] px-3.5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] text-xs font-semibold text-[#7E0F15] inline-flex items-center gap-1"
                  >
                    <Star className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Set Default</span>
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-[#166534]">Primary Address</span>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(addr)}
                  aria-label={`Delete ${addr.label} address`}
                  className="min-h-[38px] px-3 rounded-full text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2] inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
