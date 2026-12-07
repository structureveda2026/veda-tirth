"use client";

import React, { useState } from "react";
import { useAccount, SavedAddress } from "@/context/AccountContext";
import { toast } from "sonner";
import {
  MapPin,
  Plus,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Sparkles,
  Phone,
  Home,
  Building,
  Star,
  Check,
  ChevronDown,
} from "lucide-react";
import { DiyaIcon, KalashIcon } from "@/components/icons/VedicIcons";

// Real-time Pincode Lookup Table mirroring CartContext
const PINCODE_MAP: Record<string, { city: string; state: string; days: number; hub: string }> = {
  "221001": { city: "Varanasi", state: "Uttar Pradesh", days: 2, hub: "Kashi Temple Hub" },
  "221002": { city: "Varanasi", state: "Uttar Pradesh", days: 2, hub: "Kashi Temple Hub" },
  "221005": { city: "Varanasi", state: "Uttar Pradesh", days: 2, hub: "BHU / Kashi Hub" },
  "224123": { city: "Ayodhya", state: "Uttar Pradesh", days: 2, hub: "Ram Janmabhoomi Hub" },
  "281001": { city: "Mathura", state: "Uttar Pradesh", days: 2, hub: "Braj Mandal Hub" },
  "281121": { city: "Vrindavan", state: "Uttar Pradesh", days: 2, hub: "Banke Bihari Hub" },
  "249401": { city: "Haridwar", state: "Uttarakhand", days: 2, hub: "Har Ki Pauri Hub" },
  "400001": { city: "Mumbai", state: "Maharashtra", days: 3, hub: "Western Air Express" },
  "400050": { city: "Mumbai", state: "Maharashtra", days: 3, hub: "Western Air Express" },
  "110001": { city: "New Delhi", state: "Delhi", days: 2, hub: "Northern Air Express" },
  "110054": { city: "New Delhi", state: "Delhi", days: 2, hub: "Northern Air Express" },
  "560001": { city: "Bengaluru", state: "Karnataka", days: 3, hub: "Southern Air Express" },
  "560038": { city: "Bengaluru", state: "Karnataka", days: 3, hub: "Southern Air Express" },
  "500001": { city: "Hyderabad", state: "Telangana", days: 3, hub: "Deccan Air Hub" },
  "600001": { city: "Chennai", state: "Tamil Nadu", days: 3, hub: "Southern Coastal Hub" },
  "700001": { city: "Kolkata", state: "West Bengal", days: 3, hub: "Eastern Hub" },
  "302001": { city: "Jaipur", state: "Rajasthan", days: 2, hub: "Rajasthan Air Hub" },
  "380001": { city: "Ahmedabad", state: "Gujarat", days: 3, hub: "Gujarat Express Hub" },
};

export default function AddressesPage() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress, devotee } = useAccount();

  // Form toggle
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form fields
  const [label, setLabel] = useState<SavedAddress["label"]>("Home");
  const [fullName, setFullName] = useState(devotee?.fullName || "");
  const [phone, setPhone] = useState(devotee?.phone || "");
  const [streetAddress, setStreetAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [isDefault, setIsDefault] = useState(addresses.length === 0);
  const [sanctityPackaging, setSanctityPackaging] = useState(true);
  const [callBeforeArrival, setCallBeforeArrival] = useState(true);
  const [deliveryInstructions, setDeliveryInstructions] = useState(
    "Deliver with Sanctity: Hand over directly to family member, do not place on floor."
  );

  // Handle Pincode Auto-Detection
  const handlePincodeChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 6);
    setPincode(cleaned);

    if (cleaned.length === 6) {
      if (PINCODE_MAP[cleaned]) {
        setCity(PINCODE_MAP[cleaned].city);
        setState(PINCODE_MAP[cleaned].state);
      } else {
        // Dynamic region heuristics for India 6-digit pin
        const firstDigit = cleaned[0];
        if (firstDigit === "1") {
          setCity("Delhi / NCR Region");
          setState("Northern Zone");
        } else if (firstDigit === "2") {
          setCity("Uttar Pradesh / Uttarakhand");
          setState("Central Zone");
        } else if (firstDigit === "3" || firstDigit === "4") {
          setCity("West India Hub");
          setState("Western Zone");
        } else if (firstDigit === "5" || firstDigit === "6") {
          setCity("South India Hub");
          setState("Southern Zone");
        } else if (firstDigit === "7" || firstDigit === "8") {
          setCity("East India Hub");
          setState("Eastern Zone");
        }
      }
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !streetAddress.trim() || pincode.length !== 6) {
      toast.error("Please fill in all mandatory fields with a 6-digit Pincode.");
      return;
    }

    addAddress({
      label,
      fullName: fullName.trim(),
      phone: phone.trim(),
      streetAddress: streetAddress.trim(),
      landmark: landmark.trim() || undefined,
      city: city.trim() || "India",
      state: state.trim() || "India",
      pincode,
      isDefault,
      sanctityPackaging,
      callBeforeArrival,
      deliveryInstructions: deliveryInstructions.trim() || undefined,
    });

    // Reset Form
    setStreetAddress("");
    setLandmark("");
    setPincode("");
    setCity("");
    setState("");
    setIsFormOpen(false);
    toast.success("New Pavitra Delivery Address saved successfully!");
  };

  const handleDeleteAddress = (id: string, name: string) => {
    deleteAddress(id);
    toast.info(`Address for ${name} removed`);
  };

  const handleSetDefault = (id: string) => {
    setDefaultAddress(id);
    toast.success("Default delivery address updated!");
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Card */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#C62828] to-[#B33925] text-amber-200 flex items-center justify-center shrink-0 shadow">
              <MapPin className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-sans text-[#111111]">
                Saved Delivery Addresses • पवित्र पते ({addresses.length})
              </h2>
              <p className="text-[13px] text-stone-600 mt-0.5">
                Manage destination homes and mandir altars for consecrated Prasad shipments and temple prasadam delivery across India.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-amber-100 text-[13px] font-bold shadow-sm hover:opacity-95 transition-all whitespace-nowrap self-stretch sm:self-auto justify-center"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span className="whitespace-nowrap">
              {isFormOpen ? "Close Form" : "Add New Pavitra Address (नया पता)"}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Zero-Modal Inline Collapsible Add Address Form */}
      {isFormOpen && (
        <div className="rounded-2xl bg-white border-2 border-[#D9A441] shadow-lg p-5 sm:p-6 transition-all">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold font-sans text-[#111111]">
                Add New Pavitra Delivery Address (नया पावन पता जोड़ें)
              </h3>
            </div>
            <span className="text-[13px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              ⚡ Zero Modal Inline Form
            </span>
          </div>

          <form onSubmit={handleAddAddress} className="space-y-4">
            {/* Address Type Selector */}
            <div>
              <label className="block text-[13px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Address Tag (पते का प्रकार)
              </label>
              <div className="flex gap-2">
                {(["Home", "Temple/Altar", "Office"] as SavedAddress["label"][]).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setLabel(tag)}
                    className={`px-3 py-1.5 rounded-xl text-[13px] font-semibold border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      label === tag
                        ? "bg-[#C62828] text-amber-100 border-[#C62828] shadow-sm"
                        : "bg-white text-stone-700 border-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    {tag === "Home" && <Home className="w-3.5 h-3.5" />}
                    {tag === "Temple/Altar" && <DiyaIcon className="w-3.5 h-3.5 text-[#D9A441]" />}
                    {tag === "Office" && <Building className="w-3.5 h-3.5" />}
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Recipient Full Name (प्राप्तकर्ता का नाम) *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rameshwar Dayal Sharma"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  WhatsApp / Mobile Number (मोबाइल नंबर) *
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                  required
                />
              </div>
            </div>

            {/* Street Address */}
            <div>
              <label className="block text-[13px] font-bold text-stone-700 mb-1">
                Flat, House No., Building, Street (पूरा पता) *
              </label>
              <input
                type="text"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="e.g. Flat 402, Shanti Kunj Apartments, Hill Road"
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Landmark */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Landmark (निकटतम पहचान)
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g. Near Shiv Mandir"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                />
              </div>

              {/* Pincode with live engine */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  6-Digit Pincode (पिनकोड) *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => handlePincodeChange(e.target.value)}
                  placeholder="e.g. 221001 or 400050"
                  className="w-full px-3 py-2 text-[13px] font-mono font-bold rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                  required
                />
              </div>

              {/* City / State */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  City & State (शहर / राज्य)
                </label>
                <input
                  type="text"
                  value={city && state ? `${city}, ${state}` : city || state}
                  onChange={(e) => {
                    const parts = e.target.value.split(",");
                    setCity(parts[0]?.trim() || "");
                    if (parts[1]) setState(parts[1].trim());
                  }}
                  placeholder="Autofilled by Pincode"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] outline-none focus:border-[#B33925]"
                />
              </div>
            </div>

            {/* Serviceability Banner */}
            {pincode.length === 6 && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[13px] text-emerald-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>⚡ Blue Dart & DTDC Air Priority Serviceable:</strong> Express delivery to {city || "your region"} within {PINCODE_MAP[pincode]?.days || 3} business days.
                </span>
              </div>
            )}

            {/* Sacred Delivery Checkboxes */}
            <div className="space-y-2 pt-2 border-t border-stone-200">
              <label className="flex items-start gap-2.5 cursor-pointer text-[13px] text-stone-700">
                <input
                  type="checkbox"
                  checked={sanctityPackaging}
                  onChange={(e) => setSanctityPackaging(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#C62828] rounded"
                />
                <span>
                  <strong>Deliver with Sanctity:</strong> Hand over directly to family member; do not place on floor or footwear threshold.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-[13px] text-stone-700">
                <input
                  type="checkbox"
                  checked={callBeforeArrival}
                  onChange={(e) => setCallBeforeArrival(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#C62828] rounded"
                />
                <span>
                  <strong>WhatsApp Call Prior to Arrival:</strong> Courier executive must call before arrival so family can receive with clean hands.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-[13px] text-stone-700">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#C62828] rounded"
                />
                <span>
                  Set as my primary default delivery address (मुख्य पता बनाएं)
                </span>
              </label>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2.5 pt-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-700 text-[13px] font-semibold whitespace-nowrap hover:bg-stone-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-amber-100 text-[13px] font-bold shadow-md hover:opacity-95 whitespace-nowrap"
              >
                <Check className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">Save Pavitra Address (पता सुरक्षित करें)</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Saved Addresses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`rounded-2xl p-4 sm:p-5 border transition-all ${
              addr.isDefault
                ? "bg-[#FFFFFF] via-[#FAF6ED] to-[#FFF9EE] border-[#D9A441] shadow-md ring-1 ring-[#D9A441]/50"
                : "bg-white border-stone-200/90 hover:border-amber-300 shadow-sm"
            }`}
          >
            {/* Top Bar with Badge */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-200/70">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-[13px] font-bold bg-amber-100 text-[#C62828] border border-amber-300 whitespace-nowrap">
                  {addr.label === "Home" && <Home className="w-3 h-3" />}
                  {addr.label === "Temple/Altar" && <DiyaIcon className="w-3 h-3 text-[#D9A441]" />}
                  {addr.label === "Office" && <Building className="w-3 h-3" />}
                  <span>{addr.label}</span>
                </span>

                {addr.isDefault && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] text-[13px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 whitespace-nowrap">
                    <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                    Default / मुख्य पता
                  </span>
                )}
              </div>

              {/* Delete button */}
              <button
                onClick={() => handleDeleteAddress(addr.id, addr.fullName)}
                className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                title="Delete this address"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Recipient Details */}
            <div className="pt-3">
              <h4 className="text-sm font-bold text-[#111111]">
                {addr.fullName}
              </h4>
              <p className="text-[13px] text-stone-600 flex items-center gap-1.5 mt-0.5">
                <Phone className="w-3 h-3 text-stone-400" />
                <span>+91 {addr.phone}</span>
              </p>

              {/* Address Lines */}
              <p className="text-[13px] text-stone-700 mt-2 leading-relaxed font-normal">
                {addr.streetAddress}
                {addr.landmark && `, Landmark: ${addr.landmark}`}
              </p>
              <p className="text-[13px] font-semibold text-stone-800 mt-1">
                {addr.city}, {addr.state} — <span className="font-mono">{addr.pincode}</span>
              </p>

              {/* Delivery Instruction Pill */}
              {addr.deliveryInstructions && (
                <div className="mt-2.5 p-2 rounded-lg bg-amber-50/60 border border-amber-200/60 text-[13px] text-amber-900 flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="leading-snug">{addr.deliveryInstructions}</span>
                </div>
              )}

              {/* Set Default Button */}
              {!addr.isDefault && (
                <div className="pt-3 mt-3 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[13px] font-semibold text-stone-600 hover:text-[#C62828] hover:bg-amber-50 border border-stone-200 hover:border-amber-300 transition-all whitespace-nowrap"
                  >
                    <Star className="w-3 h-3 text-amber-500" />
                    <span>Set as Default (मुख्य बनाएं)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {addresses.length === 0 && (
          <div className="md:col-span-2 py-10 rounded-2xl bg-white border border-stone-200 text-center text-[13px] text-stone-500">
            No saved addresses found. Click &quot;Add New Pavitra Address&quot; above to create one.
          </div>
        )}
      </div>
    </div>
  );
}
