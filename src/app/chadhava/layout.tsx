import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sacred Chadhava Offerings | Veda Structure",
  description:
    "Offer sacred Chadhava at Kashi Vishwanath, Ayodhya Hanuman Garhi, Har Ki Pauri, and Shani Shingnapur with instant 2-step Sankalp & UPI payment.",
};

export default function ChadhavaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
