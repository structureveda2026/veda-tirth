"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronRight,
  Clock,
  Droplets,
  Flame,
  Gift,
  HandHeart,
  MapPin,
  PhoneCall,
  ScrollText,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { ALL_PUJAS, PUJA_CATEGORIES, getPujaStartingDakshina } from "@/data/pujaData";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";
import { PrasadItem } from "@/data/tirthData";
import { FOUR_DHAMS } from "@/components/DhamSwitcher";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/data/siteConfig";
import { HomeSection, TempleHeading, maroonBtn, parchmentCard } from "./shared";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* Responsive card grid: 1–2 cols on mobile (no horizontal scroll), 2–4 cols on tablet/desktop */
const cardGrid = "grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5";
const cardGridItem = "";

/* ------------------------------------------------------------------ */
/* 1. Service cards (overlap the bottom of the hero)                    */
/* ------------------------------------------------------------------ */
const SERVICES = [
  { title: "Puja & Sankalp", price: "From ₹501", image: "/card_puja_shivling.jpg", href: "/all-pujas" },
  { title: "Temple Chadhava", price: "From ₹101", image: "/banner_puja_hero.jpg", href: "/chadhava" },
  { title: "Sacred Prasad", price: "Home delivery", image: "/card_prasad_laddoos.jpg", href: "/prasad" },
];

export function ServiceDoors() {
  return (
    <section id="services" className="relative z-10 mt-4 sm:mt-5 lg:-mt-12">
      <h2 className="sr-only">Our services</h2>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5 items-stretch">
          {SERVICES.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-3.5 p-1.5 lg:p-2.5 h-full bg-gradient-to-br from-[#FFF9ED] via-[#FDF0D7] to-[#F9E3BE] rounded-xl border border-[#E7CCA0] shadow-[0_10px_24px_rgba(126,15,21,0.13)] hover:border-[#D9A441] hover:-translate-y-0.5 transition-all"
            >
              <span className="relative block w-full aspect-[4/3] lg:w-[96px] lg:h-[72px] rounded-lg overflow-hidden shrink-0">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 96px, 33vw"
                  className="object-cover"
                />
              </span>
              <span className="flex-1 min-w-0 px-1 pb-1 sm:px-2 sm:pb-1.5 lg:p-0">
                <span className="block font-veda-serif text-[13px] sm:text-[15px] lg:text-[15.5px] xl:text-[17px] font-bold text-[#2A1A12] leading-tight group-hover:text-[#7E0F15]">
                  {s.title}
                </span>
                <span className="block mt-0.5 text-[12px] sm:text-sm font-semibold text-[#7E0F15]">{s.price}</span>
              </span>
              <span className="hidden lg:flex w-7 h-7 mr-1 rounded-full border border-[#7E0F15]/40 text-[#7E0F15] items-center justify-center shrink-0 group-hover:bg-[#7E0F15] group-hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Popular temple pujas                                             */
/* ------------------------------------------------------------------ */
const FEATURED_PUJA_IDS = [
  "rudrabhishek-kashi",
  "ram-lalla-archana",
  "banke-bihari-chhappan-bhog-seva",
  "ganga-aarti-sankalp-haridwar",
];

const FEATURED_TEMPLE_IMAGES: Record<string, string> = {
  "rudrabhishek-kashi": "/temple_kashi_home.jpg",
  "ram-lalla-archana": "/hero_ayodhya_mandir.jpg",
  "banke-bihari-chhappan-bhog-seva": "/temple_vrindavan_home.jpg",
  "ganga-aarti-sankalp-haridwar": "/temple_haridwar_home.jpg",
};

export function PopularPujas() {
  const pujas = FEATURED_PUJA_IDS.map((id) => ALL_PUJAS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <HomeSection id="popular-pujas" className="pt-4 sm:pt-6">
      <TempleHeading title="Popular Temple Pujas" action={{ href: "/all-pujas", label: "View all pujas" }} />
      <div className={`${cardGrid} lg:grid-cols-4`}>
        {pujas.map((puja, idx) => {
          const online = getPujaStartingDakshina(puja, "online");
          const inPerson = getPujaStartingDakshina(puja, "in-person");
          return (
            <article key={puja.id} className={`${cardGridItem} group relative overflow-hidden flex-row sm:flex-col ${idx >= 2 ? "hidden sm:flex" : "flex"} ${parchmentCard}`}>
              <div className="relative w-[32%] shrink-0 sm:w-full sm:aspect-video overflow-hidden bg-[#FBEFD6]">
                <Image
                  src={FEATURED_TEMPLE_IMAGES[puja.id] ?? puja.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 32vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>
              <div className="p-3 sm:p-3.5 flex min-w-0 flex-col flex-1">
                <h3 className="text-[14px] sm:text-[15px] font-bold text-[#2A1A12] leading-snug line-clamp-2">
                  <Link href={`/pujas/${puja.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                    {puja.temple}
                  </Link>
                </h3>
                <p className="mt-0.5 text-[13px] sm:text-sm text-[#5A4634] leading-snug line-clamp-2 sm:line-clamp-3">{puja.title}</p>

                <p className="mt-1.5 text-sm text-[#5A4634] sm:hidden">
                  Online from <strong className="text-[#7E0F15] tabular-nums">{inr(online)}</strong>
                </p>

                <dl className="hidden sm:block mt-auto pt-3">
                  <div className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 rounded-lg border border-[#F1DDBB] bg-[#FFF6E6] px-2.5 py-2">
                    <div>
                      <dt className="text-[13px] text-[#6B5A4A]">Online</dt>
                      <dd className="text-[15px] font-bold text-[#2A1A12] tabular-nums">{inr(online)}</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] text-[#6B5A4A] whitespace-nowrap">In-person</dt>
                      <dd className="text-[15px] font-bold text-[#2A1A12] tabular-nums">{inr(inPerson)}</dd>
                    </div>
                    <div className="flex items-center gap-1 text-[13px] text-[#5A4634] border-l border-[#F1DDBB] pl-2">
                      <Clock className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                      <dt className="sr-only">Duration</dt>
                      <dd className="leading-tight">{puja.duration}</dd>
                    </div>
                  </div>
                </dl>

                <span className={`${maroonBtn} mt-2.5 sm:mt-3 w-full !min-h-[38px] sm:!min-h-[40px]`} aria-hidden="true">
                  View details
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex justify-center sm:hidden">
        <Link
          href="/all-pujas"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full rounded-full border border-[#7E0F15]/40 bg-[#FFFBF3] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold transition-colors"
        >
          View all pujas
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Find a puja by purpose                                           */
/* ------------------------------------------------------------------ */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "daily-puja-temple-seva": Sun,
  "abhishek-special-puja": Droplets,
  "aarti-havan": Flame,
  "personalized-sankalp-puja": HandHeart,
  "dosh-nivaran-tirth-puja": ShieldCheck,
  "pind-daan-shraddha": Users,
  "festive-auspicious-occasion": CalendarHeart,
};

export function PujaCategories() {
  return (
    <HomeSection id="puja-categories">
      <TempleHeading title="Find a Puja by Purpose" />
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
        {PUJA_CATEGORIES.map((cat, idx) => {
          const Icon = CATEGORY_ICONS[cat.slug] ?? Flame;
          const isLastOdd = idx === PUJA_CATEGORIES.length - 1;
          return (
            <Link
              key={cat.slug}
              href={`/pujas/category/${cat.slug}`}
              className={`group flex flex-col items-center justify-center gap-2 px-2.5 py-3.5 sm:py-4 text-center rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] shadow-[0_4px_12px_rgba(126,15,21,0.06)] hover:border-[#D9A441] hover:shadow-[0_8px_20px_rgba(126,15,21,0.12)] hover:-translate-y-0.5 transition-all duration-200 ${
                isLastOdd ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Icon className="w-7 h-7 text-[#C0571B] group-hover:text-[#7E0F15] transition-colors" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-[13px] sm:text-sm font-semibold text-[#2A1A12] leading-tight">{cat.title}</span>
            </Link>
          );
        })}
      </div>
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Chadhava at the sanctum                                          */
/* ------------------------------------------------------------------ */
export function ChadhavaHighlights() {
  const items = CHADHAVA_OFFERINGS.filter((c) => c.featured).slice(0, 4);
  return (
    <HomeSection id="chadhava-offerings">
      <TempleHeading title="Chadhava at the Sanctum" action={{ href: "/chadhava", label: "View all chadhava" }} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {items.map((item) => (
          <Link key={item.id} href={`/chadhava/${item.id}`} className={`group overflow-hidden flex flex-col ${parchmentCard}`}>
            <div className="relative aspect-[16/10] overflow-hidden bg-[#FBEFD6]">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3 flex flex-col items-center text-center flex-1">
              <h3 className="text-sm sm:text-[15px] font-semibold text-[#2A1A12] leading-snug line-clamp-2">{item.name}</h3>
              <p className="mt-auto pt-1.5 text-base font-bold text-[#7E0F15]">{inr(item.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Explore the sacred Dhams                                         */
/* ------------------------------------------------------------------ */
const DHAM_IMAGES: Record<string, string> = {
  kashi: "/hero_kashi_ghat_sunset.jpg",
  ayodhya: "/hero_ayodhya_ram_mandir_altar.jpg",
  vrindavan: "/hero_vrindavan_dham.jpg",
  haridwar: "/hero_haridwar_dham.jpg",
};

export function DhamGrid() {
  return (
    <HomeSection id="dhams">
      <TempleHeading title="Explore the Sacred Dhams" action={{ href: "/tirthas", label: "All tirthas" }} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {FOUR_DHAMS.map((d) => (
          <Link
            key={d.id}
            id={`tirth-${d.id}`}
            href={d.href}
            className="group relative overflow-hidden rounded-xl border border-[#EBD7B0] aspect-video shadow-[0_4px_14px_rgba(126,15,21,0.08)] hover:shadow-[0_10px_24px_rgba(126,15,21,0.16)] transition-shadow"
          >
            <Image
              src={DHAM_IMAGES[d.id] ?? d.image}
              alt={`${d.label} Dham`}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" aria-hidden="true" />
            <span className="absolute left-1/2 -translate-x-1/2 bottom-2.5 inline-flex items-center px-5 h-8 rounded-full bg-[#7E0F15] text-white text-sm font-semibold shadow-md">
              {d.label}
            </span>
          </Link>
        ))}
      </div>
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Temple prasad — banner + live products from the Prasad API       */
/* ------------------------------------------------------------------ */
export function PrasadHighlights() {
  const { products, isLoading } = usePrasadProducts();
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const items = products.filter((p) => p.inStock !== false).slice(0, 4);

  const handleAdd = (product: PrasadItem) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <HomeSection id="prasad-store">
      <div className="relative overflow-hidden rounded-xl border border-[#EBD7B0] bg-[#140A06] sm:bg-gradient-to-r sm:from-[#FBE3C4] sm:via-[#FCEBD3] sm:to-[#F9E1BE] grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center">
        {/* Mobile background photo with light black scrim */}
        <div className="sm:hidden absolute inset-0 z-0" aria-hidden="true">
          <Image
            src="/hero_prasad_box_banner.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        {/* Intricate Nagara temple line-art on the right edge matching the reference */}
        <Image
          src="/prasad_banner_temple_art.jpg"
          alt=""
          aria-hidden="true"
          width={420}
          height={240}
          className="hidden sm:block pointer-events-none select-none absolute right-0 bottom-0 h-[105%] w-auto object-contain object-right-bottom opacity-45 mix-blend-multiply [mask-image:linear-gradient(to_left,black_65%,transparent)]"
        />
        <Image
          src="/hero_prasad_box_banner.jpg"
          alt="Veda Structure temple prasad box"
          width={560}
          height={320}
          className="hidden sm:block relative z-10 w-full sm:h-full sm:min-h-[180px] object-cover [mask-image:linear-gradient(to_right,black_70%,transparent)]"
        />
        <div className="relative z-10 p-4 sm:p-7 text-center sm:text-left">
          <h2 className="font-veda-serif text-xl sm:text-[28px] font-bold text-white sm:text-[#7E0F15] leading-tight">
            Temple prasad, brought to your doorstep
          </h2>
          <p className="mt-1.5 sm:mt-2 text-sm sm:text-[15px] text-white/90 sm:text-[#3A2A1E] leading-relaxed max-w-[460px] mx-auto sm:mx-0">
            Offered at the altar, vacuum-sealed, and delivered home with devotion.
          </p>
          <Link href="/prasad" className={`${maroonBtn} mt-3 sm:mt-4 !rounded-full !px-5`}>
            Explore prasad
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className={`mt-5 ${cardGrid} lg:grid-cols-4`} aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[250px] rounded-xl bg-[#FBEFD6] animate-pulse" />
          ))}
        </div>
      ) : (
        items.length > 0 && (
          <div className={`mt-5 ${cardGrid} ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {items.map((product) => {
              const added = addedId === product.id;
              const save =
                product.originalPrice > product.price
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                  : 0;
              return (
                <article key={product.id} className={`group overflow-hidden flex flex-col ${parchmentCard}`}>
                  <Link href={`/prasad/${product.slug}`} className="relative block h-40 overflow-hidden bg-[#FBEFD6]">
                    {product.images?.[0] && (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        unoptimized={!product.images[0].startsWith("/") && !product.images[0].includes("res.cloudinary.com")}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    )}
                    {save > 0 && (
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#7E0F15] text-white text-xs font-semibold">
                        Save {save}%
                      </span>
                    )}
                  </Link>
                  <div className="p-3.5 flex flex-col flex-1">
                    <p className="flex items-start gap-1 text-[13px] text-[#6B5A4A] min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#82560C] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="line-clamp-2">{product.templeName}</span>
                    </p>
                    <h3 className="mt-0.5 text-[15px] font-bold text-[#2A1A12] leading-snug line-clamp-3">
                      <Link href={`/prasad/${product.slug}`} className="hover:text-[#7E0F15]">
                        {product.name}
                      </Link>
                    </h3>
                    <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                      <span className="flex items-baseline gap-1.5">
                        <span className="text-base font-bold text-[#7E0F15] tabular-nums">{inr(product.price)}</span>
                        {save > 0 && <span className="text-[13px] text-[#6B5A4A] line-through tabular-nums">{inr(product.originalPrice)}</span>}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`${maroonBtn} !min-h-[44px] !px-3.5`}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        {added ? <Check className="w-4 h-4" aria-hidden="true" /> : <ShoppingBag className="w-4 h-4" aria-hidden="true" />}
                        {added ? "Added" : "Add"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}
      {products.length > items.length && (
        <div className="mt-4 flex justify-center sm:hidden">
          <Link
            href="/prasad"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full rounded-full border border-[#7E0F15]/40 bg-[#FFFBF3] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold transition-colors"
          >
            View all prasad
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Your seva, in four simple steps                                  */
/* ------------------------------------------------------------------ */
const STEPS = [
  { title: "Sankalp", desc: "Share your name, Gotra, and wish", icon: ScrollText },
  { title: "Puja", desc: "Temple Acharyas perform your puja", icon: Flame },
  { title: "Video", desc: "HD video on WhatsApp within 24–48 hours", icon: Video },
  { title: "Prasad", desc: "Prasad, Gangajal, and Raksha Sutra delivered", icon: Gift },
];

export type SevaStep = { title: string; desc: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> };

export function HowItWorks({
  title: heading = "Your Seva, in Four Simple Steps",
  steps = STEPS as SevaStep[],
  showLinks = true,
}: { title?: string; steps?: SevaStep[]; showLinks?: boolean } = {}) {
  return (
    <HomeSection id="how-it-works">
      <div className="rounded-2xl border border-[#EFE0C4] bg-gradient-to-b from-[#FFF9EF] to-[#FDF2DF] px-4 py-6 sm:px-8 sm:py-8 shadow-[0_6px_22px_rgba(126,15,21,0.05)]">
        <TempleHeading title={heading} />
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7">
          {steps.map(({ title, desc, icon: Icon }, i) => (
            <li key={title} className="relative flex flex-col items-center text-center px-1">
              {i < steps.length - 1 && (
                <svg
                  viewBox="0 0 64 16"
                  fill="none"
                  aria-hidden="true"
                  className="hidden lg:block absolute top-4 -right-8 xl:-right-9 w-14 xl:w-16 h-4 text-[#C99347]"
                >
                  <path
                    d="M2 8 H58 M52 3 L59 8 L52 13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#7E0F15] text-white text-sm font-bold flex items-center justify-center shadow-sm">
                  {i + 1}
                </span>
                <span className="w-11 h-11 rounded-full bg-[#FCEAD0] border border-[#EBD1A7] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#4A1C14]" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </span>
              <h3 className="mt-2.5 text-base sm:text-[17px] font-bold text-[#2A1A12]">{title}</h3>
              <p className="mt-1 text-sm text-[#5A4634] leading-snug max-w-[220px]">{desc}</p>
            </li>
          ))}
        </ol>
        {showLinks && (
          <p className="mt-6 text-center text-sm">
            <Link href="/sanctity" className="font-semibold text-[#7E0F15] hover:underline underline-offset-4">
              See our sanctity process
            </Link>
            <span className="mx-2 text-[#D9A441]" aria-hidden="true">·</span>
            <Link href="/track-order" className="font-semibold text-[#7E0F15] hover:underline underline-offset-4">
              Track an order
            </Link>
          </p>
        )}
      </div>
    </HomeSection>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Help band                                                        */
/* ------------------------------------------------------------------ */
function WhatsAppGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16c0-7.36-5.973-13.333-13.331-13.333zm0 24.448a11.07 11.07 0 0 1-5.643-1.544l-.405-.24-4.053 1.064 1.083-3.952-.264-.421A11.065 11.065 0 0 1 4.907 16c0-6.117 4.976-11.093 11.095-11.093S27.093 9.883 27.093 16s-4.976 11.115-11.091 11.115zm6.085-8.304c-.333-.168-1.973-.973-2.277-1.085-.304-.112-.528-.168-.752.168-.224.336-.864 1.085-1.059 1.309-.195.224-.389.253-.723.085-.333-.168-1.408-.517-2.683-1.653-.992-.885-1.661-1.979-1.856-2.312-.195-.336-.021-.517.147-.685.152-.149.333-.389.501-.584.168-.195.224-.336.336-.56.112-.224.056-.419-.027-.584-.083-.168-.752-1.811-1.032-2.48-.272-.651-.549-.563-.752-.573-.195-.011-.419-.011-.643-.011-.224 0-.587.083-.893.419-.307.336-1.173 1.147-1.173 2.795s1.203 3.24 1.371 3.464c.168.224 2.368 3.616 5.736 5.069.803.347 1.429.555 1.917.709.805.256 1.539.219 2.117.133.645-.096 1.973-.805 2.253-1.584.28-.779.28-1.445.195-1.584-.083-.141-.307-.224-.64-.392z" />
    </svg>
  );
}

export function HelpBand({
  title = "Not sure which puja to choose?",
  subtitle = "Ask our seva desk for guidance on occasion, Dham, and muhurat.",
}: { title?: string; subtitle?: string } = {}) {
  const { contact } = SITE_CONFIG;
  return (
    <section className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-2 pb-8 sm:pb-10">
      <div className="relative overflow-hidden rounded-xl bg-[#7E0F15] text-white grid grid-cols-1 sm:grid-cols-[150px_1fr] lg:grid-cols-[170px_1fr_auto] items-center shadow-[0_10px_28px_rgba(126,15,21,0.22)]">
        <div className="hidden sm:block relative h-full w-full min-h-[96px] row-span-2 lg:row-span-1">
          <Image
            src="/help_diya_hands.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="170px"
            className="object-cover [mask-image:linear-gradient(to_right,black_65%,transparent)]"
          />
        </div>
        <div className="p-4 pb-2.5 sm:py-4 sm:pr-4 sm:pl-5 text-center sm:text-left">
          <h2 className="font-veda-serif text-lg sm:text-2xl font-bold leading-tight text-white">{title}</h2>
          <p className="mt-1 text-sm text-white/85">{subtitle}</p>
        </div>
        <div className="sm:col-start-2 lg:col-start-3 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 px-4 pb-4 sm:pl-5 lg:p-0 lg:pr-6">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[44px] px-4 sm:px-5 rounded-full bg-white hover:bg-[#FFF3DA] text-[#2A1A12] text-sm font-semibold transition-colors"
          >
            <WhatsAppGlyph className="w-5 h-5 text-[#1F8F4E]" />
            Chat on WhatsApp
          </a>
          <span className="hidden lg:block w-px h-9 bg-white/30" aria-hidden="true" />
          <a href={`tel:+${contact.phoneRaw}`} className="inline-flex items-center gap-2 min-h-[42px] sm:min-h-[44px] px-1 text-sm sm:text-lg font-semibold hover:text-[#F3D58A]">
            <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 text-[#F3D58A]" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
