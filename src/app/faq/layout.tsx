import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Veda Structure",
  description:
    "Answers about Gotra Sankalp, Puja WhatsApp video delivery, Chadhava offerings, and temple prasad shipping.",
  alternates: { canonical: "https://vedatirth.com/faq" },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
