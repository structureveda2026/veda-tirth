"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  HandHeart,
  HeartHandshake,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { HelpBand } from "@/components/home/HomeSections";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FAQAccordion,
  FAQItem,
} from "@/components/page";

const TOP_FAQS: FAQItem[] = [
  {
    question: "Where can I track my puja video or prasad delivery?",
    answer:
      "Visit the Track Order page with your Booking ID (e.g. VT-123456) or registered mobile number, or message us on WhatsApp.",
  },
  {
    question: "Can I update my Gotra or delivery address after booking?",
    answer:
      "Yes, message our WhatsApp seva desk with your Booking ID before the scheduled Muhurat or parcel dispatch.",
  },
  {
    question: "How long does it take to receive prasad?",
    answer:
      "Prasad boxes are dispatched after the ritual concludes and typically arrive within 4–7 business days depending on your location.",
  },
  {
    question: "Whom should I contact for urgent support?",
    answer:
      "Our devotee support team is available daily from 6:00 AM to 10:00 PM IST on WhatsApp and our helpline number.",
  },
];

const SUPPORT_TOPICS = [
  "Tracking Puja Video or Prasad Courier Status",
  "Updating Gotra or Delivery Address",
  "Modify Booking Details",
  "General Seva Queries",
];

const SUPPORT_TRUST = [
  { icon: ShieldCheck, title: "Trusted by", sub: "Thousands of Devotees" },
  { icon: Flame, title: "Authentic Vedic", sub: "Pujas & Prasad" },
  { icon: HandHeart, title: "Dedicated Support", sub: "Always" },
  { icon: HeartHandshake, title: "Seva with", sub: "Bhakti & Care" },
];

export default function SupportPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "")) || !message.trim()) {
      toast.error("Please enter your name, 10-digit mobile number, and message.");
      return;
    }
    setSubmitted(true);
    toast.success("Support request submitted! Our seva desk will reach out shortly.");
  };

  const inputCls =
    "w-full min-h-[44px] pl-11 pr-3.5 rounded-xl border border-[#E3CCA6] bg-[#FFFDF8] text-sm text-[#2A1A12] placeholder:text-[#8A7864] focus:outline-none focus:border-[#7E0F15] focus:ring-2 focus:ring-[#D9A441]/35 transition-colors";

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Seva Desk & Devotee Support"
        title="We're Here to Help with Your Seva"
        description="Get assistance for puja bookings, Sankalp details, prasad delivery, video updates and more."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support", href: "/support" },
        ]}
        imageSrc="/hero_pandit_aarti_source.jpg"
        imageAlt="Devotee and Acharya at the sacred ghat"
        primaryCta={{ label: "Contact Us Today", href: "#support-form" }}
      />

      {/* 3 Contact Channel Cards overlapping hero */}
      <section className="relative z-10 -mt-7 sm:-mt-10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 p-4 rounded-xl border border-[#E7CCA0] bg-gradient-to-br from-[#FFF9ED] via-[#FDF0D7] to-[#F9E3BE] shadow-[0_10px_24px_rgba(126,15,21,0.12)] hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
            >
              <span className="w-11 h-11 shrink-0 rounded-full bg-[#1F8F4E] text-white flex items-center justify-center shadow-sm">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                  Chat on WhatsApp
                </span>
                <span className="block text-sm text-[#5A4634]">Fastest Support</span>
              </span>
              <span className="w-8 h-8 rounded-full border border-[#7E0F15]/40 text-[#7E0F15] flex items-center justify-center shrink-0 group-hover:bg-[#7E0F15] group-hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
              className="group flex items-center gap-3.5 p-4 rounded-xl border border-[#E7CCA0] bg-gradient-to-br from-[#FFF9ED] via-[#FDF0D7] to-[#F9E3BE] shadow-[0_10px_24px_rgba(126,15,21,0.12)] hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
            >
              <span className="w-11 h-11 shrink-0 rounded-full bg-[#7E0F15]/10 border border-[#7E0F15]/20 text-[#7E0F15] flex items-center justify-center">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                  Call Our Helpline
                </span>
                <span className="block text-sm font-semibold text-[#5A4634] tabular-nums">
                  {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </span>
              <span className="w-8 h-8 rounded-full border border-[#7E0F15]/40 text-[#7E0F15] flex items-center justify-center shrink-0 group-hover:bg-[#7E0F15] group-hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="group flex items-center gap-3.5 p-4 rounded-xl border border-[#E7CCA0] bg-gradient-to-br from-[#FFF9ED] via-[#FDF0D7] to-[#F9E3BE] shadow-[0_10px_24px_rgba(126,15,21,0.12)] hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
            >
              <span className="w-11 h-11 shrink-0 rounded-full bg-[#7E0F15]/10 border border-[#7E0F15]/20 text-[#7E0F15] flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                  Email Us
                </span>
                <span className="block text-sm text-[#5A4634] truncate">{SITE_CONFIG.contact.email}</span>
              </span>
              <span className="w-8 h-8 rounded-full border border-[#7E0F15]/40 text-[#7E0F15] flex items-center justify-center shrink-0 group-hover:bg-[#7E0F15] group-hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Send Us Your Query + Quick Help */}
      <SectionShell id="support-form">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Send Us Your Query */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] shadow-[0_8px_24px_rgba(126,15,21,0.08)] flex flex-col">
            <div className="bg-[#7E0F15] text-white px-5 py-4 flex items-center gap-3.5">
              <span className="w-10 h-10 rounded-full bg-white/15 border border-[#F3D58A]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#F3D58A]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-veda-serif text-xl sm:text-2xl font-bold leading-tight text-white">
                  Send Us Your Query
                </h2>
                <p className="text-xs sm:text-sm text-white/85">
                  Fill the form and we&apos;ll get back to you shortly.
                </p>
              </div>
            </div>

            <div className="relative z-10 p-5 sm:p-6 flex-1">
              {submitted ? (
                <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-5 text-sm text-[#166534] space-y-2">
                  <p className="font-bold text-base">Thank you, {name}!</p>
                  <p>Your inquiry has been logged. Our seva coordinator will contact you on {phone}.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="text-xs font-semibold underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="relative">
                    <label htmlFor="sup-name" className="sr-only">Your Name</label>
                    <User className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="sup-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputCls}
                      required
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="sup-phone" className="sr-only">WhatsApp or Mobile</label>
                    <Phone className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="sup-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="WhatsApp / Mobile *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputCls}
                      required
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="sup-order" className="sr-only">Booking or Order ID</label>
                    <Mail className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="sup-order"
                      type="text"
                      placeholder="Booking / Order ID (Optional)"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      className={inputCls}
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="sup-msg" className="sr-only">How can we help</label>
                    <MessageCircle className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-3.5 pointer-events-none" aria-hidden="true" />
                    <textarea
                      id="sup-msg"
                      rows={4}
                      placeholder="How can we help? *"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full pl-11 pr-3.5 py-3 rounded-xl border border-[#E3CCA6] bg-[#FFFDF8] text-sm text-[#2A1A12] placeholder:text-[#8A7864] focus:outline-none focus:border-[#7E0F15] focus:ring-2 focus:ring-[#D9A441]/35 transition-colors"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.25)] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-[#6B5A4A] pt-1">
                    <Clock className="w-3.5 h-3.5 text-[#7E0F15]" aria-hidden="true" />
                    <span>We typically reply within 2 hours</span>
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Right: Quick Help */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 shadow-[0_8px_24px_rgba(126,15,21,0.08)] flex flex-col">
            <img
              src="/footer_temple_silhouette.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="hidden sm:block pointer-events-none select-none absolute right-0 bottom-0 h-44 w-auto object-contain object-right-bottom opacity-[0.22] invert sepia saturate-[1.5] mix-blend-multiply [mask-image:linear-gradient(to_left,black_55%,transparent)]"
            />

            <div className="relative z-10 flex items-center gap-3 pb-4 border-b border-[#EBD7B0]">
              <span className="w-10 h-10 rounded-full bg-[#FCEAD0] border border-[#EBD1A7] flex items-center justify-center text-[#B84A14] shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-veda-serif text-xl sm:text-2xl font-bold text-[#7E0F15] leading-tight">
                  Quick Help
                </h2>
                <p className="text-xs sm:text-sm text-[#5A4634]">
                  Find answers to common questions or track your order.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-4 text-center flex flex-col items-center">
                <span className="w-10 h-10 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15]">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="mt-2.5 font-veda-serif text-base font-bold text-[#2A1A12]">Track Order</h3>
                <p className="mt-1 text-xs text-[#5A4634] leading-snug">
                  Check your puja, prasad or delivery status
                </p>
                <Link
                  href="/track-order"
                  className="mt-3.5 inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold transition-colors"
                >
                  <span>Track Now</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-4 text-center flex flex-col items-center">
                <span className="w-10 h-10 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15]">
                  <HelpCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="mt-2.5 font-veda-serif text-base font-bold text-[#2A1A12]">FAQs</h3>
                <p className="mt-1 text-xs text-[#5A4634] leading-snug">
                  Get answers to frequently asked questions
                </p>
                <Link
                  href="/faq"
                  className="mt-3.5 inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold transition-colors"
                >
                  <span>View FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative z-10 mt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px flex-1 bg-[#EBD7B0]" aria-hidden="true" />
                <h3 className="font-veda-serif text-sm sm:text-base font-bold text-[#7E0F15]">
                  Popular Support Topics
                </h3>
                <span className="h-px flex-1 bg-[#EBD7B0]" aria-hidden="true" />
              </div>
              <ul className="space-y-2.5">
                {SUPPORT_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-center gap-2.5 text-sm font-medium text-[#2A1A12]">
                    <CheckCircle2 className="w-4 h-4 text-[#B84A14] shrink-0" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* FAQs */}
      <SectionShell className="pt-0">
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-4xl mx-auto">
          <FAQAccordion items={TOP_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      {/* 4-item trust strip */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SUPPORT_TRUST.map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA]"
            >
              <span className="w-10 h-10 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#2A1A12] leading-tight">
                {title}
                <span className="block font-medium text-[#5A4634]">{sub}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <HelpBand
        title="Need Immediate Assistance? We are here to help!"
        subtitle="Chat with us on WhatsApp for quick support."
      />

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
