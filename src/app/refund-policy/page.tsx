import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/page";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Veda Structure",
  description:
    "Guidelines for puja cancellation, Muhurat rescheduling, and damaged prasad parcel replacements on Veda Structure.",
  alternates: { canonical: "https://vedatirth.com/refund-policy" },
};

const SECTIONS: LegalSection[] = [
  {
    id: "puja-cancellation",
    title: "1. Puja Cancellation & Rescheduling",
    paragraphs: [
      "You may reschedule your Puja Muhurat or cancel for a full refund up to 24 hours before the scheduled ritual time by contacting our WhatsApp seva desk with your Booking ID.",
      "Once the temple Acharya has begun Sankalp preparations or samagri procurement within 24 hours of the Muhurat, cancellations are not eligible for a refund, though rescheduling may still be accommodated.",
    ],
  },
  {
    id: "prasad-returns",
    title: "2. Prasad Orders & Damaged Parcels",
    paragraphs: [
      "Because temple prasad is a perishable consecrated food offering, opened or delivered boxes cannot be returned.",
      "However, if your parcel arrives with a broken tamper-evident seal or transit damage, share a photo on WhatsApp within 24 hours of delivery for a free replacement or full refund.",
    ],
  },
  {
    id: "refund-timeline",
    title: "3. Refund Processing Timeline",
    paragraphs: [
      "Approved refunds are initiated to your original payment method (UPI/card/bank) within 5–7 business days.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageTemplate
      title="Refund & Cancellation Policy"
      description="Clear guidelines for puja cancellation, rescheduling, and parcel replacements."
      lastUpdated="October 2026"
      canonicalPath="/refund-policy"
      sections={SECTIONS}
      variant="icon"
      footerNote="Your satisfaction and devotion are our priority."
    />
  );
}
