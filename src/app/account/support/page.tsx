"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Headphones, HelpCircle, Truck } from "lucide-react";
import { FAQAccordion, FAQItem } from "@/components/page";
import { SITE_CONFIG } from "@/data/siteConfig";

const ACCOUNT_FAQS: FAQItem[] = [
  {
    question: "How to book a puja?",
    answer:
      "Browse our Pujas or Sacred Dhams, choose Online or In-person mode, enter your family name & Gotra, and complete checkout.",
  },
  {
    question: "Can I cancel or reschedule my booking?",
    answer:
      "Yes, you can reschedule or cancel for a full refund up to 24 hours before the scheduled Muhurat by messaging our WhatsApp seva desk with your Booking ID.",
  },
  {
    question: "When will I receive prasad?",
    answer:
      "Consecrated prasad boxes are dispatched after the ritual and typically arrive within 2–5 business days depending on your pincode.",
  },
  {
    question: "How to track my order?",
    answer:
      "Open the Orders & Videos tab in your account or visit the Track Order page with your Booking ID (e.g. VT-123456).",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Approved refunds are initiated to your original payment method within 5–7 business days. Broken seal or damaged prasad parcels are eligible for free replacement.",
  },
];

export default function AccountSupportPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-7 shadow-[0_6px_20px_rgba(126,15,21,0.06)] space-y-6">
        <div>
          <h1 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
            Support Center
          </h1>
          <p className="text-sm text-[#6B5A4A]">Get help with your queries, bookings, and deliveries.</p>
        </div>

        {/* 3 Quick Help Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/faq"
            className="group rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-5 text-center flex flex-col items-center hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
          >
            <span className="w-11 h-11 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#B84A14] group-hover:text-[#7E0F15]">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-veda-serif text-base font-bold text-[#2A1A12]">FAQs</h2>
            <p className="mt-1 text-xs text-[#5A4634]">Find quick answers</p>
          </Link>

          <Link
            href="/support"
            className="group rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-5 text-center flex flex-col items-center hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
          >
            <span className="w-11 h-11 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#B84A14] group-hover:text-[#7E0F15]">
              <Headphones className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-veda-serif text-base font-bold text-[#2A1A12]">Contact Us</h2>
            <p className="mt-1 text-xs text-[#5A4634]">Talk to our seva team</p>
          </Link>

          <Link
            href="/track-order"
            className="group rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-5 text-center flex flex-col items-center hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
          >
            <span className="w-11 h-11 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#B84A14] group-hover:text-[#7E0F15]">
              <Truck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-veda-serif text-base font-bold text-[#2A1A12]">Track Order</h2>
            <p className="mt-1 text-xs text-[#5A4634]">Know your order status</p>
          </Link>
        </div>

        {/* Frequently Asked Questions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
              Frequently Asked Questions
            </h2>
            <Link href="/faq" className="text-xs sm:text-sm font-semibold text-[#7E0F15] hover:underline inline-flex items-center gap-1">
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <FAQAccordion items={ACCOUNT_FAQS} />
        </div>

        {/* Still need help? Banner */}
        <div className="relative overflow-hidden rounded-xl border border-[#EBD1A7] bg-gradient-to-r from-[#FCECD2] via-[#FBE4C2] to-[#F7D7A8] grid sm:grid-cols-[1fr_200px] items-center">
          <div className="p-5 sm:p-6 space-y-2">
            <h3 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
              Still need help?
            </h3>
            <p className="text-sm text-[#3A2A1E]">
              Our support team is ready to assist you daily from 6 AM to 10 PM IST.
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <Link
                href="/support"
                className="min-h-[40px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-5 rounded-full border border-[#7E0F15]/35 bg-[#FFF9EF] hover:bg-white text-[#7E0F15] text-xs sm:text-sm font-semibold inline-flex items-center transition-colors"
              >
                WhatsApp Desk
              </a>
            </div>
          </div>
          <img
            src="/help_diya_hands.jpg"
            alt="Seva support desk"
            loading="lazy"
            className="hidden sm:block w-full h-full min-h-[140px] object-cover [mask-image:linear-gradient(to_left,black_70%,transparent)]"
          />
        </div>
      </section>
    </div>
  );
}
