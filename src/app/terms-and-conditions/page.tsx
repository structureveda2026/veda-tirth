import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/page";

export const metadata: Metadata = {
  title: "Terms & Conditions | Veda Structure",
  description:
    "Terms and conditions governing Vedic puja facilitation, temple Chadhava offerings, and consecrated prasad delivery on Veda Structure.",
  alternates: { canonical: "https://vedatirth.com/terms-and-conditions" },
};

const SECTIONS: LegalSection[] = [
  {
    id: "nature-of-service",
    title: "1. Nature of Service",
    paragraphs: [
      "Veda Structure is an independent spiritual seva facilitation platform that coordinates Vedic Pujas, Chadhava offerings, and consecrated prasad dispatch across revered Indian temples.",
    ],
  },
  {
    id: "booking-sankalp",
    title: "2. Puja Bookings & Gotra Sankalp",
    paragraphs: [
      "Devotees are responsible for providing accurate names, Gotra, and WhatsApp contact numbers during booking. If Gotra is unknown, traditional Kashyap Gotra is used.",
      "Temple ritual timings may occasionally adjust due to local temple festival schedules or darshan protocols; our team notifies devotees proactively on WhatsApp.",
    ],
  },
  {
    id: "prasad-delivery",
    title: "3. Prasad Dispatch & Delivery",
    paragraphs: [
      "Prasad boxes are prepared using satvik ingredients and vacuum-sealed for transit. Estimated delivery timelines (typically 2–5 business days) depend on courier serviceability at your pincode.",
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Content & Video Recordings",
    paragraphs: [
      "Personalized Sankalp video clips shared on WhatsApp are intended for your family's personal devotional viewing.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageTemplate
      title="Terms & Conditions"
      description="Terms governing our puja facilitation, Chadhava offerings, and temple prasad delivery services."
      lastUpdated="October 2026"
      canonicalPath="/terms-and-conditions"
      sections={SECTIONS}
      variant="numbered"
      footerNote="By using our services, you agree to these Terms & Conditions."
    />
  );
}
