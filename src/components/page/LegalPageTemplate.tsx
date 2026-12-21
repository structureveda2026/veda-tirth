"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  HandHeart,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { PageHero } from "./PageHero";
import { SITE_CONFIG } from "@/data/siteConfig";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const SECTION_ICONS = [UserCheck, FileText, Lock, ShieldCheck, RefreshCw, HandHeart];

export function LegalPageTemplate({
  title,
  description,
  lastUpdated,
  canonicalPath,
  sections,
  introTitle,
  variant = "icon",
  footerNote,
}: {
  title: string;
  description: string;
  lastUpdated: string;
  canonicalPath: string;
  sections: LegalSection[];
  introTitle?: string;
  variant?: "icon" | "numbered";
  footerNote?: string;
}) {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />
      <PageHero
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: title, href: canonicalPath },
        ]}
        imageSrc="/hero_kashi_temple.jpg"
        imageAlt="Sacred Kashi Vishwanath temple architecture"
        meta={<span>Last updated: {lastUpdated}</span>}
      />

      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 flex-1">
        <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-8 shadow-[0_8px_24px_rgba(126,15,21,0.06)] space-y-5">
          {introTitle && (
            <div className="pb-2 border-b border-[#EFE0C4]">
              <h2 className="font-veda-serif text-xl sm:text-2xl font-bold text-[#7E0F15]">
                {introTitle}
              </h2>
              <p className="mt-1 text-sm text-[#5A4634] leading-relaxed">{description}</p>
            </div>
          )}

          {/* Section Cards */}
          <div className="space-y-3.5">
            {sections.map((section, idx) => {
              const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-xl border border-[#EFE0C4] bg-[#FFF8EB] p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4"
                >
                  {variant === "numbered" ? (
                    <span className="w-9 h-9 rounded-full bg-[#FCECD2] border border-[#D9A441]/60 text-[#7E0F15] font-veda-serif text-base font-bold flex items-center justify-center shrink-0">
                      {idx + 1}.
                    </span>
                  ) : (
                    <span className="w-10 h-10 rounded-full bg-[#FCECD2] border border-[#EBD1A7] text-[#7E0F15] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  )}

                  <div className="min-w-0 flex-1 space-y-2">
                    <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15] leading-snug">
                      {section.title}
                    </h2>
                    <div className="space-y-2.5 text-sm sm:text-[15px] text-[#3A2A1E] leading-relaxed">
                      {section.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                      {section.bullets && (
                        <ul className="list-disc pl-5 space-y-1.5 text-[#3A2A1E]">
                          {section.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Warm Bottom Callout */}
          {footerNote && (
            <div className="rounded-xl border border-[#EBD1A7] bg-gradient-to-r from-[#FCECD2] to-[#F8E0BA] px-5 py-3.5 flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-semibold text-[#5A0A0F]">
              <Sparkles className="w-4 h-4 text-[#B8893A] shrink-0" aria-hidden="true" />
              <span>{footerNote}</span>
            </div>
          )}

          {/* Contact block */}
          <section className="rounded-xl border border-[#EBD1A7] bg-[#FBEFD6] p-5 sm:p-6">
            <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
              Questions about this policy?
            </h2>
            <p className="mt-1 text-sm text-[#5A4634] max-w-prose">
              Reach out to our devotee support desk for any clarification.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full bg-white border border-[#E3D3B3] text-xs sm:text-sm font-semibold text-[#7E0F15] hover:border-[#B8893A]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </a>
              <a
                href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full bg-white border border-[#E3D3B3] text-xs sm:text-sm font-semibold text-[#7E0F15] hover:border-[#B8893A]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full bg-[#7E0F15] text-white text-xs sm:text-sm font-semibold hover:bg-[#5A0A0F]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Seva Support Desk
              </Link>
            </div>
          </section>
        </div>
      </div>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
