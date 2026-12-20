"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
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

export function LegalPageTemplate({
  title,
  description,
  lastUpdated,
  canonicalPath,
  sections,
}: {
  title: string;
  description: string;
  lastUpdated: string;
  canonicalPath: string;
  sections: LegalSection[];
}) {
  const [tocOpen, setTocOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />
      <PageHero
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: title, href: canonicalPath },
        ]}
        meta={<span>Last updated: {lastUpdated}</span>}
      />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14 flex-1">
        {/* Mobile collapsible Table of Contents */}
        <div className="lg:hidden mb-6 rounded-[12px] border border-[#E3D3B3] bg-white overflow-hidden">
          <button
            type="button"
            aria-expanded={tocOpen}
            onClick={() => setTocOpen((v) => !v)}
            className="w-full min-h-[48px] px-4 flex items-center justify-between text-sm font-semibold text-[#7E0F15]"
          >
            <span>Table of Contents</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`} />
          </button>
          {tocOpen && (
            <nav aria-label="Legal sections" className="px-4 pb-3 pt-1 border-t border-[#F1DDBB] space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setTocOpen(false)}
                  className="block py-1.5 text-sm text-[#6B5A4A] hover:text-[#7E0F15]"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop sticky TOC */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24 rounded-[12px] border border-[#E3D3B3] bg-white p-5">
              <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15] mb-3">Contents</h2>
              <nav aria-label="Legal sections" className="space-y-1.5">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block py-1 text-sm text-[#6B5A4A] hover:text-[#7E0F15] hover:underline underline-offset-4"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main legal prose */}
          <div className="lg:col-span-8 space-y-8">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-veda-serif text-xl md:text-2xl font-bold text-[#7E0F15] mb-3">
                  {section.title}
                </h2>
                <div className="space-y-3 max-w-prose text-[15px] md:text-base text-[#2A1A12] leading-relaxed">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5 text-[#2A1A12]">
                      {section.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {/* Contact block */}
            <section className="rounded-[12px] border border-[#E3D3B3] bg-[#FBEFD6] p-6">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">Questions about this policy?</h2>
              <p className="mt-1.5 text-[15px] text-[#6B5A4A] max-w-prose">
                Reach out to our devotee support desk for any clarification.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white border border-[#E3D3B3] text-sm font-semibold text-[#7E0F15] hover:border-[#B8893A]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {SITE_CONFIG.contact.email}
                </a>
                <a
                  href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white border border-[#E3D3B3] text-sm font-semibold text-[#7E0F15] hover:border-[#B8893A]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#7E0F15] text-white text-sm font-semibold hover:bg-[#5A0A0F]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Seva Support Desk
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
