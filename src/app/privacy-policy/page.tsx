import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/page";

export const metadata: Metadata = {
  title: "Privacy Policy | Veda Structure",
  description:
    "How Veda Structure collects, uses, and protects your family Gotra, Sankalp details, contact information, and delivery addresses.",
  alternates: { canonical: "https://vedatirth.com/privacy-policy" },
};

const SECTIONS: LegalSection[] = [
  {
    id: "information-collected",
    title: "1. Information We Collect",
    paragraphs: [
      "When you book a Vedic Puja, offer Chadhava, or order temple prasad on Veda Structure, we collect only the information needed to fulfill your ritual and deliver your parcel.",
    ],
    bullets: [
      "Devotee name, family Gotra, Nakshatra/Rashi (if provided), and family member names for Sankalp.",
      "Phone/WhatsApp number and email address to share your puja video and tracking updates.",
      "Delivery address and pincode for shipping consecrated temple prasad.",
    ],
  },
  {
    id: "how-we-use",
    title: "2. How Your Data Is Used",
    paragraphs: [
      "Your Sankalp details are shared exclusively with the assigned temple Acharya/seva coordinator performing your ritual. Your address and phone number are shared with our courier partner solely to deliver your prasad box.",
      "We never sell, rent, or trade devotee personal information or family lineage details to third parties.",
    ],
  },
  {
    id: "data-security",
    title: "3. Data Security & Retention",
    paragraphs: [
      "All communications and payment sessions are protected over HTTPS encryption. Saved addresses and family Gotra lists in your account can be edited or deleted by you at any time.",
    ],
  },
  {
    id: "your-rights",
    title: "4. Your Choices & Rights",
    paragraphs: [
      "You may request deletion of your account data or update your Sankalp records at any time by contacting our support desk.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      title="Privacy & Devotee Confidentiality Policy"
      introTitle="Our Commitment to Privacy"
      description="Respecting your family lineage and personal data with complete confidentiality."
      lastUpdated="October 2026"
      canonicalPath="/privacy-policy"
      sections={SECTIONS}
      variant="icon"
      footerNote="For any privacy-related queries, please contact us at support@vedastructure.com"
    />
  );
}
