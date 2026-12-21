"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, Send, Truck } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FormField,
  FAQAccordion,
  FAQItem,
  inputBaseClass,
} from "@/components/page";

const TOP_FAQS: FAQItem[] = [
  {
    question: "How can I check my Puja video or Prasad courier status?",
    answer:
      "Visit the Track Order page with your Booking ID (e.g. VT-123456) or registered mobile number, or message us on WhatsApp.",
  },
  {
    question: "Can I update my Gotra or delivery address after booking?",
    answer:
      "Yes, message our WhatsApp seva desk with your Booking ID before the scheduled Muhurat or parcel dispatch.",
  },
  {
    question: "What are the Seva Desk support hours?",
    answer: "Our devotee support team is available daily from 6:00 AM to 10:00 PM IST.",
  },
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

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Seva Desk"
        title="How Can We Help You Today?"
        description="Help with a puja booking, Sankalp details, video or prasad delivery. Reach us on WhatsApp, phone or email, daily 6 AM to 10 PM IST."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support", href: "/support" },
        ]}
        imageSrc="/help_diya_hands.jpg"
        imageAlt="Hands holding a lit diya"
      />

      {/* Contact Channels */}
      <SectionShell>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(126,15,21,0.08)] p-4 sm:p-5 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 transition-all"
          >
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#FBEFD6] border border-[#EBD7B0] flex items-center justify-center text-[#7E0F15]"><MessageCircle className="w-5 h-5" aria-hidden="true" /></span><span className="min-w-0">
            <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">WhatsApp Seva</h2>
            <p className="text-sm text-[#5A4634]">Fastest reply for video &amp; order help</p></span>
          </a>

          <a
            href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
            className="group rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(126,15,21,0.08)] p-4 sm:p-5 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 transition-all"
          >
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#FBEFD6] border border-[#EBD7B0] flex items-center justify-center text-[#7E0F15]"><Phone className="w-5 h-5" aria-hidden="true" /></span><span className="min-w-0">
            <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">Call Helpline</h2>
            <p className="text-sm text-[#5A4634] tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</p></span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="group rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(126,15,21,0.08)] p-4 sm:p-5 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 transition-all"
          >
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#FBEFD6] border border-[#EBD7B0] flex items-center justify-center text-[#7E0F15]"><Mail className="w-5 h-5" aria-hidden="true" /></span><span className="min-w-0">
            <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">Email Desk</h2>
            <p className="text-sm text-[#5A4634] truncate">{SITE_CONFIG.contact.email}</p></span>
          </a>

          <Link
            href="/track-order"
            className="group rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(126,15,21,0.08)] p-4 sm:p-5 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 transition-all"
          >
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#FBEFD6] border border-[#EBD7B0] flex items-center justify-center text-[#7E0F15]"><Truck className="w-5 h-5" aria-hidden="true" /></span><span className="min-w-0">
            <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">Track Order</h2>
            <p className="text-sm text-[#5A4634]">Live puja &amp; prasad status</p></span>
          </Link>
        </div>
      </SectionShell>

      {/* Inquiry Form + FAQs */}
      <SectionShell tint className="flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-4 sm:p-6 shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
            <OrnateHeading title="Send a Message" subtitle="We typically reply within 2 hours." />
            {submitted ? (
              <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-5 text-sm text-[#166534] space-y-2">
                <p className="font-bold">Thank you, {name}!</p>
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
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField id="sup-name" label="Your Name" required>
                    <input
                      id="sup-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputBaseClass}
                    />
                  </FormField>
                  <FormField id="sup-phone" label="WhatsApp / Mobile" required>
                    <input
                      id="sup-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputBaseClass}
                    />
                  </FormField>
                </div>

                <FormField id="sup-order" label="Booking / Order ID (Optional)">
                  <input
                    id="sup-order"
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. VT-123456"
                    className={inputBaseClass}
                  />
                </FormField>

                <FormField id="sup-msg" label="How can we help?" required>
                  <textarea
                    id="sup-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputBaseClass}
                  />
                </FormField>

                <button
                  type="submit"
                  className="w-full sm:w-auto justify-center min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <OrnateHeading
              title="Common Support Questions"
              action={{ href: "/faq", label: "All FAQs" }}
            />
            <FAQAccordion items={TOP_FAQS} includeJsonLd />
          </div>
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
