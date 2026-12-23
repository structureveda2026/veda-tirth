"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight, FilePenLine, Gift, MapPin, Video } from "lucide-react";
import { DiyaIcon, MandirIcon } from "@/components/icons/VedicIcons";
import styles from "./HomeSevaSteps.module.css";

const STEPS = [
  {
    step: "01",
    title: "Sankalp",
    description: "Share your name, Gotra, and wish.",
    icon: FilePenLine,
  },
  {
    step: "02",
    title: "Puja",
    description: "Temple Acharyas perform your puja.",
    icon: DiyaIcon,
  },
  {
    step: "03",
    title: "Video",
    description: "HD video on WhatsApp within 24–48 hours.",
    icon: Video,
  },
  {
    step: "04",
    title: "Prasad",
    description: "Prasad, Gangajal, and Raksha Sutra delivered to your address.",
    icon: Gift,
  },
];

const stepLinkClass =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-[#7E0F15] transition-colors hover:bg-[#FFF3DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E0F15] sm:px-5 sm:text-[15px]";

export default function HomeSevaSteps() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      list.setAttribute("data-seva-entered", "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          list.setAttribute("data-seva-entered", "");
          observer.disconnect();
          break;
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      aria-labelledby="home-seva-title"
      className="scroll-mt-28 bg-[#FFF6E8] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#C9973F]"
            />
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rotate-45 bg-[#C9973F] sm:block"
            />
            <h2
              id="home-seva-title"
              className="font-veda-serif text-[24px] leading-tight font-bold text-[#7E0F15] sm:text-[32px] lg:text-[36px]"
            >
              Your Seva, in Four Simple Steps
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rotate-45 bg-[#C9973F] sm:block"
            />
            <span
              aria-hidden="true"
              className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#C9973F]"
            />
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5A4634] sm:text-base">
            Book a puja online and receive prasad at your doorstep.
          </p>
        </div>

        <ol
          ref={listRef}
          role="list"
          className={`${styles.list} relative mx-auto mt-6 max-w-xl space-y-3.5 lg:mt-10 lg:grid lg:max-w-none lg:grid-cols-4 lg:gap-6 lg:space-y-0`}
        >
          {/* Desktop continuous horizontal connector rail aligned to node centers */}
          <span
            aria-hidden="true"
            className={`${styles.rail} pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden h-[2px] bg-gradient-to-r from-[#D9A441]/60 via-[#C9973F] to-[#D9A441]/60 lg:block`}
          />

          {STEPS.map(({ step, title, description, icon: Icon }, index) => (
            <li
              key={title}
              className={`${styles.step} group relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0`}
            >
              {/* Mobile/tablet vertical connector segment to next step's medallion center */}
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`${styles.rail} pointer-events-none absolute top-6 -bottom-10 left-[23px] w-[2px] bg-gradient-to-b from-[#D9A441] via-[#C9973F] to-[#D9A441] lg:hidden`}
                />
              )}

              {/* Step medallion node on the rail */}
              <div className="relative z-10 flex shrink-0 flex-col items-center lg:mb-5">
                <div className="relative grid size-12 place-items-center rounded-full border-2 border-[#D9A441] bg-[#FFFBF3] text-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.12)] ring-4 ring-[#FFF6E8] transition-transform duration-200 group-hover:scale-105 lg:size-14">
                  <Icon className="size-5 lg:size-6" strokeWidth={1.7} aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-[#7E0F15] text-[12px] font-bold text-white ring-2 ring-[#FFF6E8]">
                    {index + 1}
                  </span>
                </div>
              </div>

              {/* Desktop directional chevron centered between step nodes */}
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-7 -right-3 z-10 hidden size-6 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full border border-[#E7CCA0] bg-[#FFF6E8] text-[#B87924] lg:grid"
                >
                  <ChevronRight className="size-3.5" strokeWidth={2.4} />
                </span>
              )}

              {/* Step content: compact timeline on mobile, full card on desktop */}
              <div className="flex-1 py-0.5 lg:rounded-2xl lg:border lg:border-[#EBD7B0] lg:bg-[#FFFBF3] lg:px-5 lg:py-5 lg:shadow-[0_4px_14px_rgba(126,15,21,0.06)] lg:transition-all lg:duration-200 lg:group-hover:-translate-y-0.5 lg:group-hover:border-[#D9A441] lg:group-hover:shadow-[0_10px_24px_rgba(126,15,21,0.11)] lg:flex lg:w-full lg:flex-col lg:items-center lg:text-center">
                <span className="text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#7D5318]">
                  Step {step}
                </span>
                <h3 className="mt-0.5 font-veda-serif text-[17px] leading-snug font-bold text-[#7E0F15] lg:mt-1 lg:text-[20px]">
                  {title}
                </h3>
                <p className="mt-0.5 text-[14px] leading-snug text-[#3E2E22] lg:mt-1 lg:leading-relaxed">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex justify-center sm:mt-8">
          <div className="flex w-full sm:w-auto flex-col items-stretch sm:flex-row sm:items-center rounded-2xl border border-[#EBD7B0] bg-[#FFFBF3] p-1.5 shadow-[0_2px_10px_rgba(126,15,21,0.05)] sm:rounded-full">
            <Link href="/sanctity" className={stepLinkClass}>
              <MandirIcon aria-hidden="true" className="size-5 shrink-0" />
              See our sanctity process
            </Link>
            <span
              aria-hidden="true"
              className="mx-3 h-px bg-[#EBD7B0] sm:mx-0 sm:h-5 sm:w-px"
            />
            <Link href="/track-order" className={stepLinkClass}>
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              Track an order
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
