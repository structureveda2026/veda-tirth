import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { formatINR } from "@/components/page";

export function BookingSuccessView({
  orderId,
  pujaTitle,
  templeName,
  devoteeName,
  totalDakshina,
  usedTestPayment,
}: {
  orderId: string;
  pujaTitle: string;
  templeName: string;
  devoteeName: string;
  totalDakshina: number;
  usedTestPayment: boolean;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 md:py-14">
      <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-6 sm:p-8 text-center space-y-5 shadow-[0_6px_24px_rgba(61,10,10,0.06)]">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#ECFDF5] border border-[#BBF7D0] flex items-center justify-center text-[#166534]">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>

        <div>
          <p className="font-devanagari text-sm font-semibold text-[#9A6B16]">
            ॥ शुभ संकल्प स्वीकृत ॥
          </p>
          <h2 id="booking-success-heading" tabIndex={-1} className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15] mt-1">
            {usedTestPayment ? "Test payment recorded" : "Awaiting temple confirmation"}
          </h2>
          <p className="mt-2 text-sm text-[#6B5A4A]">
            Thank you, <strong className="text-[#2A1A12]">{devoteeName}</strong>.{" "}
            {usedTestPayment
              ? "The sandbox recorded a simulated payment. No money was charged."
              : "Use your booking ID to track your request. The seva desk will share the next steps on WhatsApp."}
          </p>
        </div>

        <div className="rounded-2xl border border-[#F1DDBB] bg-[#FFF9EF] p-4 text-left space-y-2 text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A]">Booking ID</span>
            <span className="font-bold text-[#7E0F15] tabular-nums">{orderId}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A]">Puja</span>
            <span className="font-semibold text-[#2A1A12] text-right">{pujaTitle}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A]">Temple</span>
            <span className="font-semibold text-[#2A1A12] text-right">{templeName}</span>
          </div>
          <div className="flex justify-between gap-2 pt-2 border-t border-[#F1DDBB]">
            <span className="text-[#6B5A4A]">{usedTestPayment ? "Test payment amount" : "Amount due after confirmation"}</span>
            <span className="font-bold text-[#7E0F15] tabular-nums">
              {formatINR(totalDakshina)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href={`/track-order?id=${encodeURIComponent(orderId)}`}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors"
          >
            <span>Track Booking</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Seva Desk</span>
          </a>
        </div>
      </div>
    </div>
  );
}
