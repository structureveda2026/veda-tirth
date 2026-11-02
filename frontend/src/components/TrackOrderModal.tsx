"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import {
  X,
  Clock,
  Package,
  Truck,
  Flame,
  ShieldCheck,
  Search,
  Sparkles,
  PhoneCall,
  Check,
  Download,
} from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";

export default function TrackOrderModal() {
  const { isTrackOrderOpen, setIsTrackOrderOpen, activeOrder } = useCart();
  const [searchId, setSearchId] = useState(activeOrder ? activeOrder.orderId : "TS-782419");
  const [searchedOrder, setSearchedOrder] = useState<any>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCert = async () => {
    try {
      setIsDownloading(true);
      await downloadSankalpCertificate({
        devoteeName: orderData.sankalp.devoteeName,
        gotra: orderData.sankalp.gotra,
        occasion: orderData.sankalp.occasion || "Family Blessing & Wellbeing",
        familyMembers: orderData.sankalp.familyMembers || "",
        templeName: orderData.items[0]?.product?.templeName || "Shri Kashi Vishwanath Dham",
        sankalpDate: orderData.date || "Today",
        sankalpId: orderData.orderId,
      });
    } catch {
      // Graceful fallback
    } finally {
      setIsDownloading(false);
    }
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsTrackOrderOpen(false);
    };
    if (isTrackOrderOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTrackOrderOpen, setIsTrackOrderOpen]);

  if (!isTrackOrderOpen) return null;

  const defaultOrder = {
    orderId: "TS-782419",
    date: "Today, Morning Shringar Aarti",
    items: [
      {
        product: {
          name: "Kashi Vishwanath Mahaprasad Box",
          templeName: "Shri Kashi Vishwanath Dham, Varanasi",
          image: "/hero_prasad_box.jpg",
        },
        quantity: 1,
      },
    ],
    total: 602,
    sankalp: {
      devoteeName: "Ramesh Chandra Sharma & Family",
      gotra: "Kashyap",
      occasion: "Family Blessing & Wellbeing (पारिवारिक कल्याण)",
    },
    address: "Flat 402, Shanti Kunj Apartments, MG Road",
    city: "Varanasi",
    pincode: "221001",
    statusStep: 3, // In Transit
    courierName: "Blue Dart / DTDC Express Food-Safe",
    awbNumber: "BD-982341098IN",
    estimatedArrival: "Tomorrow, by 05:00 PM",
  };

  const orderData = searchedOrder || activeOrder || defaultOrder;

  const trackingSteps = [
    {
      step: "01",
      title: "Order Placed & Sankalp Registered",
      hindi: "संकल्प पंजीकृत एवं मंदिर को प्रेषित",
      desc: "Family Gotra, name, and blessings entered into the daily temple offering register.",
      time: "Day 1 • 06:30 AM",
      completed: true,
      active: false,
      icon: Flame,
    },
    {
      step: "02",
      title: "Consecrated at Sanctum Sanctorum",
      hindi: "गर्भगृह में सिद्ध व अभिमंत्रित",
      desc: "Prasad offered at the deity's lotus feet during morning Mangala Aarti with Vedic mantras.",
      time: "Day 1 • 08:15 AM",
      completed: true,
      active: false,
      icon: Sparkles,
    },
    {
      step: "03",
      title: "Vacuum Sealed & Gold Box Packed",
      hindi: "खाद्य-सुरक्षित पैकिंग एवं गंगाजल संपुट",
      desc: "Fresh sweets airtight sealed with sacred Gangajal vial, Raksha Sutra, and Bhasma.",
      time: "Day 1 • 01:45 PM",
      completed: true,
      active: false,
      icon: Package,
    },
    {
      step: "04",
      title: "In Transit via Express Courier",
      hindi: "मार्ग में (एक्सप्रेस कूरियर परिवहन)",
      desc: `Dispatched via speed courier to ${orderData.city} (${orderData.pincode}). Real-time GPS active.`,
      time: "Live • In Transit",
      completed: false,
      active: true,
      icon: Truck,
    },
    {
      step: "05",
      title: "Divine Home Altar Arrival",
      hindi: "घर पर महाप्रसाद का पावन आगमन",
      desc: "Courier hands over consecrated gold box for immediate placement on your home temple.",
      time: orderData.estimatedArrival,
      completed: false,
      active: false,
      icon: Package,
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      setSearchedOrder({
        ...defaultOrder,
        orderId: searchId.trim().toUpperCase(),
      });
    }
  };

  const quickTrackSample = (id: string) => {
    setSearchId(id);
    setSearchedOrder({
      ...defaultOrder,
      orderId: id,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsTrackOrderOpen(false);
      }}
    >
      {/* Slide-out Drawer from Right - Exactly like Add to Thali / CartDrawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-lg lg:max-w-xl bg-[#FFFDF9] shadow-2xl border-l-2 border-[#D4AF37] flex flex-col h-full overflow-hidden animate-in slide-in-from-right duration-300">
          
          {/* Drawer Header with Royal Temple Aesthetics */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] text-amber-100 flex items-center justify-between border-b-2 border-[#D4AF37] shadow-md flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-950/70 border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] shadow-inner flex-shrink-0">
                <Clock className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] font-bold text-amber-200 tracking-widest uppercase">
                    Live Temple Dispatch
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight">
                  Track Your Prasad (ऑर्डर स्थिति)
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsTrackOrderOpen(false)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-amber-100 hover:text-white border border-amber-300/40 flex items-center justify-center transition cursor-pointer"
              aria-label="Close track order drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-gradient-to-b from-[#FFFDF9] via-[#FAF7F0] to-[#FFFDF9]">
            
            {/* Search Input Box */}
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-amber-200/90 shadow-sm space-y-2.5">
              <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wider">
                <Search className="w-3.5 h-3.5 text-[#E65100]" /> Enter Tracking ID or Mobile
              </label>
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter Order ID (e.g. TS-782419)"
                    className="w-full text-xs font-mono font-bold px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] bg-[#FCFBF7] text-stone-800 uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#E65100] to-[#FF6F00] hover:from-[#BF360C] hover:to-[#E65100] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer flex items-center gap-1"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Track</span>
                </button>
              </form>

              {/* Quick Sample ID Chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[11px] text-stone-500">
                <span className="font-semibold text-stone-700">Quick Samples:</span>
                {["TS-782419", "AY-910243", "VR-441829"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => quickTrackSample(chip)}
                    className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-[#7A1B1B] font-mono font-semibold border border-amber-200 transition cursor-pointer text-[10px]"
                  >
                    #{chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Order Summary Card */}
            <div className="bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-white p-4 rounded-2xl border-2 border-[#D4AF37]/50 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/80 pb-2.5">
                <div>
                  <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                    Vedic Order Reference
                  </span>
                  <span className="font-mono text-base font-extrabold text-[#7A1B1B]">
                    #{orderData.orderId}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>In Express Transit</span>
                </div>
              </div>

              {/* Devotee Sankalp & Delivery Info */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-white/80 p-2.5 rounded-xl border border-amber-100">
                  <span className="text-[10px] text-stone-500 font-semibold uppercase block">
                    Devotee Name
                  </span>
                  <strong className="text-stone-900 truncate block">
                    {orderData.sankalp.devoteeName}
                  </strong>
                </div>
                <div className="bg-white/80 p-2.5 rounded-xl border border-amber-100">
                  <span className="text-[10px] text-stone-500 font-semibold uppercase block">
                    Family Gotra
                  </span>
                  <strong className="text-stone-900 truncate block">
                    {orderData.sankalp.gotra}
                  </strong>
                </div>
              </div>

              {/* Courier & Estimated Delivery */}
              <div className="bg-white p-3 rounded-xl border border-amber-200/80 space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-600">
                  <span className="flex items-center gap-1 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#E65100]" /> Express Logistics
                  </span>
                  <span className="font-semibold text-stone-800">{orderData.courierName}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span className="font-medium">Waybill / AWB:</span>
                  <span className="font-mono font-bold text-[#7A1B1B]">{orderData.awbNumber}</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-stone-100">
                  <span className="font-semibold text-emerald-800">Expected At Home:</span>
                  <span className="font-bold text-emerald-800">{orderData.estimatedArrival}</span>
                </div>
              </div>

              {/* Download Consecrated Sankalp Certificate Button */}
              <button
                type="button"
                onClick={handleDownloadCert}
                disabled={isDownloading}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-100 to-amber-50 hover:bg-amber-200 text-[#7A1B1B] text-xs font-bold border border-[#D4AF37] transition flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-98"
              >
                <Download className="w-3.5 h-3.5 text-[#E65100]" />
                <span>
                  {isDownloading
                    ? "Generating High-Res Blessing Certificate..."
                    : "Download Auspicious Sankalp Patra (संकल्प पत्र डाउनलोड)"}
                </span>
              </button>
            </div>

            {/* Step-by-Step Sanctified Dispatch Journey */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <h4 className="font-serif text-sm font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                  <DiyaIcon className="w-4 h-4 text-[#E65100]" />
                  Sacred Transit Protocol
                </h4>
                <span className="text-[11px] font-semibold text-stone-500">
                  Step 4 of 5
                </span>
              </div>

              <div className="space-y-4 pl-1 pt-1">
                {trackingSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3.5 relative">
                      {/* Connecting vertical line */}
                      {idx < trackingSteps.length - 1 && (
                        <div
                          className={`absolute left-4 top-8 -bottom-4 w-0.5 ${
                            step.completed ? "bg-emerald-600" : "bg-stone-200"
                          }`}
                        />
                      )}

                      {/* Step Icon Indicator */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                          step.completed
                            ? "bg-emerald-600 text-white shadow-md shadow-emerald-700/20"
                            : step.active
                            ? "bg-[#E65100] text-white ring-4 ring-orange-200 shadow-md animate-pulse"
                            : "bg-stone-100 text-stone-400 border border-stone-300"
                        }`}
                      >
                        {step.completed ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </div>

                      {/* Step Details */}
                      <div className="flex-1 space-y-0.5 pb-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className={`text-xs font-bold ${step.active ? "text-[#E65100]" : "text-stone-900"}`}>
                            {step.title}
                          </p>
                          <span className="text-[10px] text-stone-400 font-medium whitespace-nowrap">
                            {step.time}
                          </span>
                        </div>
                        <p className="font-devanagari text-[11px] font-bold text-[#7A1B1B]">
                          {step.hindi}
                        </p>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sacred Assurance Banner */}
            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-300/80 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700 flex-shrink-0" />
              <p className="text-[11px] text-stone-700 leading-snug">
                <strong>100% Tamper-Evident Gold Seal:</strong> Every box contains genuine temple Gangajal and energized Raksha Sutra packed fresh within 24 hours of consecration.
              </p>
            </div>
          </div>

          {/* Drawer Sticky Bottom Footer */}
          <div className="p-4 bg-[#F8F2E4] border-t-2 border-[#D4AF37]/50 flex items-center justify-between gap-3 flex-shrink-0">
            <div className="flex items-center gap-2 text-xs text-stone-700">
              <PhoneCall className="w-4 h-4 text-[#7A1B1B]" />
              <div>
                <span className="text-[10px] text-stone-500 block leading-none">Need Support?</span>
                <span className="font-bold text-[#7A1B1B]">1800-VEDA-TIRTH</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsTrackOrderOpen(false)}
              className="bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] hover:from-[#581010] hover:to-[#7A1B1B] text-amber-100 text-xs font-bold px-6 py-2.5 rounded-xl shadow-md transition cursor-pointer"
            >
              Done (पूर्ण)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
