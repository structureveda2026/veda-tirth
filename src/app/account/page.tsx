"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Flame,
  Gift,
  Headphones,
  Landmark,
  MapPin,
  Package,
  Pencil,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
  Users,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { useAccount } from "@/context/AccountContext";
import { downloadSankalpCertificate } from "@/lib/certificateGenerator";
import { VedaBadge } from "@/components/page";

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function AccountOverviewPage() {
  const { devotee, familyMembers, addresses, orders } = useAccount();

  const pujaOrders = orders.filter((o) => o.orderType === "puja");
  const prasadOrders = orders.filter((o) => o.orderType === "prasad");
  const activeBookings = orders.filter(
    (o) => !/delivered|completed|cancelled/i.test(o.currentStatus)
  );
  const upcomingPuja = pujaOrders[0] ?? orders[0];
  const recentPrasad = prasadOrders[0];

  const handleDownloadSampleCertificate = async () => {
    try {
      toast.info("Generating Sankalp Certificate...");
      await downloadSankalpCertificate({
        devoteeName: devotee?.fullName || "Vedic Devotee",
        gotra: devotee?.primaryGotra || "Kashyap",
        occasion: "Samastha Parivar Arogya, Shanti & Kalyan",
        familyMembers: familyMembers.map((m) => m.name).join(", "),
        templeName: "Shri Kashi Vishwanath Jyotirlinga Dham",
        sankalpDate: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        sankalpId: "VT-SANKALP-99210",
      });
      toast.success("Sankalp Certificate downloaded!");
    } catch {
      toast.error("Failed to generate certificate. Please try again.");
    }
  };

  const STATS = [
    { icon: Landmark, count: pad2(pujaOrders.length), label: "Total Pujas" },
    { icon: Calendar, count: pad2(activeBookings.length), label: "Active Bookings" },
    { icon: Gift, count: pad2(prasadOrders.length), label: "Prasad Orders" },
    { icon: MapPin, count: pad2(addresses.length), label: "Saved Addresses" },
  ];

  const HUB_CARDS = [
    {
      title: "My Pujas",
      icon: Landmark,
      image: "/banner_puja_hero.jpg",
      heading: "Booking History",
      desc: "View your past and upcoming pujas.",
      cta: "View All",
      href: "/account/orders",
    },
    {
      title: "My Orders",
      icon: ShoppingBag,
      image: "/prasad_kashi_annapurna.jpg",
      heading: "Prasad Orders",
      desc: "Track your prasad orders and delivery status.",
      cta: "View All",
      href: "/account/orders",
    },
    {
      title: "Address Book",
      icon: MapPin,
      image: "/hero_haridwar_dham.jpg",
      heading: "Delivery Addresses",
      desc: "Manage your addresses for prasad delivery.",
      cta: "Manage",
      href: "/account/addresses",
    },
    {
      title: "Family & Gotra",
      icon: Users,
      image: "/hero_pandit_aarti_source.jpg",
      heading: "Sankalp Profiles",
      desc: "Update your family members and Gotra.",
      cta: "Update",
      href: "/account/family-gotra",
    },
    {
      title: "Support",
      icon: Headphones,
      image: "/hero_support_consultation.jpg",
      heading: "Help & Support",
      desc: "Raise a ticket or contact our seva desk.",
      cta: "Get Help",
      href: "/account/support",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Row: Profile Card (left) + Stats & Upcoming Puja (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Profile Card */}
        <aside className="lg:col-span-3 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 flex flex-col items-center text-center shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-[#FCECD2] to-[#F3D299] border-2 border-[#D9A441] flex items-center justify-center text-[#7E0F15] shadow-sm">
            <User className="w-11 h-11" strokeWidth={1.6} aria-hidden="true" />
            <Link
              href="/account/family-gotra"
              aria-label="Edit profile"
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#7E0F15] text-white flex items-center justify-center border-2 border-[#FFFDF8]"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <h2 className="mt-3.5 font-veda-serif text-xl font-bold text-[#2A1A12] truncate max-w-full">
            {devotee?.fullName || "Devotee Name"}
          </h2>
          <p className="text-xs font-medium text-[#6B5A4A] tabular-nums mt-0.5">
            {devotee?.phone || "—"}
          </p>
          {devotee?.primaryGotra && (
            <p className="mt-1 text-xs font-semibold text-[#9A6B16]">
              Gotra: {devotee.primaryGotra}
            </p>
          )}

          <div className="mt-4 w-full space-y-2">
            <Link
              href="/account/family-gotra"
              className="w-full min-h-[40px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit Profile</span>
            </Link>
            <button
              type="button"
              onClick={handleDownloadSampleCertificate}
              className="w-full min-h-[40px] px-4 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sankalp Certificate</span>
            </button>
          </div>

          <p className="mt-auto pt-4 border-t border-[#EFE0C4] text-xs italic text-[#7E0F15]/85">
            &ldquo;May the divine grace always be with you.&rdquo;
          </p>
        </aside>

        {/* Right: 4 KPI Cards + Upcoming Puja */}
        <div className="lg:col-span-9 flex flex-col gap-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {STATS.map(({ icon: Icon, count, label }) => (
              <div
                key={label}
                className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-4 text-center flex flex-col items-center shadow-[0_4px_12px_rgba(126,15,21,0.05)]"
              >
                <span className="w-9 h-9 rounded-full bg-[#FFF9EF]/85 border border-[#EBD1A7] flex items-center justify-center text-[#B84A14]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="mt-2 font-veda-serif text-2xl sm:text-[28px] font-bold text-[#7E0F15] leading-none tabular-nums">
                  {count}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#3A2A1E]">{label}</p>
              </div>
            ))}
          </div>

          {/* Your Upcoming Puja */}
          <div className="flex-1 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 shadow-[0_6px_20px_rgba(126,15,21,0.06)] flex flex-col justify-between">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#C9973F]" aria-hidden="true" />
              <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
                Your Upcoming Puja
              </h2>
              <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#C9973F]" aria-hidden="true" />
            </div>

            {upcomingPuja ? (
              <div className="rounded-xl border border-[#F1DDBB] bg-[#FFF8EB] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={upcomingPuja.templeImage || "/temple_kashi_home.jpg"}
                  alt={upcomingPuja.templeName}
                  className="w-full sm:w-32 h-24 rounded-lg object-cover shrink-0 border border-[#EBD7B0]"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] truncate">
                    {upcomingPuja.templeName}
                  </h3>
                  <p className="mt-1 text-xs text-[#5A4634] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7E0F15]" aria-hidden="true" />
                    <span>{upcomingPuja.orderDate}</span>
                    <span>·</span>
                    <span className="font-semibold text-[#7E0F15]">{upcomingPuja.orderId}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <VedaBadge tone="gold">{upcomingPuja.currentStatus}</VedaBadge>
                    <span className="text-xs text-[#5A4634]">
                      We will share updates on WhatsApp.
                    </span>
                  </div>
                </div>
                <Link
                  href={`/track-order?id=${encodeURIComponent(upcomingPuja.orderId)}`}
                  className="shrink-0 min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#D9A441] bg-[#FFF8EB] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Flame className="w-8 h-8 text-[#7E0F15] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-veda-serif text-base font-bold text-[#2A1A12]">
                      No upcoming puja scheduled yet
                    </p>
                    <p className="text-xs text-[#5A4634]">
                      Book a sacred puja in Kashi, Ayodhya, Vrindavan or Haridwar.
                    </p>
                  </div>
                </div>
                <Link
                  href="/all-pujas"
                  className="shrink-0 min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Book a Puja</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Middle Row: Recent Prasad Order + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Prasad Order */}
        <section className="lg:col-span-6 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
          <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15] mb-3.5">
            Recent Prasad Order
          </h2>
          {recentPrasad ? (
            <div className="rounded-xl border border-[#F1DDBB] bg-[#FFF8EB] p-3.5 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <img
                src="/hero_prasad_box.jpg"
                alt={recentPrasad.templeName}
                className="w-full sm:w-24 h-20 rounded-lg object-cover shrink-0 border border-[#EBD7B0]"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-veda-serif text-base font-bold text-[#2A1A12] truncate">
                  {recentPrasad.templeName}
                </h3>
                <p className="text-xs text-[#6B5A4A] mt-0.5">
                  Order #{recentPrasad.orderId} · {recentPrasad.orderDate}
                </p>
                <div className="mt-1.5">
                  <VedaBadge tone="parchment">{recentPrasad.currentStatus}</VedaBadge>
                </div>
              </div>
              <Link
                href={`/track-order?id=${encodeURIComponent(recentPrasad.orderId)}`}
                className="shrink-0 min-h-[40px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <span>Track Order</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-[#F1DDBB] bg-[#FFF8EB] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/hero_prasad_box.jpg"
                  alt="Sacred Prasad Box"
                  className="w-16 h-14 rounded-lg object-cover border border-[#EBD7B0]"
                />
                <div>
                  <p className="font-veda-serif text-sm font-bold text-[#2A1A12]">
                    Order Sacred Temple Prasad
                  </p>
                  <p className="text-xs text-[#5A4634]">Consecrated &amp; delivered home.</p>
                </div>
              </div>
              <Link
                href="/prasad"
                className="shrink-0 min-h-[38px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section className="lg:col-span-6 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
          <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15] mb-3.5">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { href: "/all-pujas", icon: Landmark, label: "Book a Puja" },
              { href: "/prasad", icon: Gift, label: "Order Prasad" },
              { href: "/track-order", icon: Truck, label: "Track Order" },
              { href: "/support", icon: Headphones, label: "Get Support" },
            ].map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-3 text-center flex flex-col items-center justify-center gap-1.5 hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
              >
                <Icon className="w-6 h-6 text-[#B84A14] group-hover:text-[#7E0F15]" strokeWidth={1.7} aria-hidden="true" />
                <span className="text-xs font-bold text-[#2A1A12] leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom 5-Card Hub Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {HUB_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] overflow-hidden flex flex-col shadow-[0_4px_14px_rgba(126,15,21,0.06)]"
            >
              <div className="bg-[#7E0F15] text-white px-3.5 py-2.5 flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#F3D58A] shrink-0" aria-hidden="true" />
                <span className="font-veda-serif text-sm font-bold truncate">{card.title}</span>
              </div>
              <div className="h-24 overflow-hidden bg-[#FBEFD6]">
                <img src={card.image} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-3.5 flex flex-col items-center text-center flex-1">
                <h3 className="text-sm font-bold text-[#2A1A12]">{card.heading}</h3>
                <p className="mt-1 text-xs text-[#5A4634] leading-snug">{card.desc}</p>
                <Link
                  href={card.href}
                  className="mt-auto pt-3 w-full"
                >
                  <span className="w-full min-h-[34px] px-3 rounded-full border border-[#D9A441] bg-[#FCECD2] hover:bg-[#7E0F15] hover:text-white text-[#7E0F15] text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors">
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4-Item Trust Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { icon: ShieldCheck, title: "Verified Temple", sub: "Seva" },
          { icon: Package, title: "Secure Booking", sub: "& Payments" },
          { icon: Video, title: "Video Updates", sub: "from Dhams" },
          { icon: Gift, title: "Home-Delivered", sub: "Prasad" },
        ].map(({ icon: Icon, title, sub }) => (
          <div
            key={title}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA]"
          >
            <span className="w-9 h-9 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#2A1A12] leading-tight">
              {title}
              <span className="block font-medium text-[#5A4634]">{sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
