"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ScrollText,
  ShoppingBag,
  Sparkles,
  Truck,
  Video,
} from "lucide-react";
import { ALL_PUJAS, PUJA_CATEGORIES, getPujaStartingDakshina } from "@/data/pujaData";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";
import { PrasadItem } from "@/data/tirthData";
import { FOUR_DHAMS } from "@/components/DhamSwitcher";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/data/siteConfig";
import { GoldLink, OrnateHeading, SectionShell, btnPrimary, btnSecondary, cardBase } from "./shared";

const scrollRow =
  "flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 veda-noscroll md:mx-0 md:px-0 md:grid md:overflow-visible md:pb-0";
const scrollItem = "w-[80vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none";

/* ------------------------------------------------------------------ */
/* 1. Service doors — Puja / Chadhava / Prasad                         */
/* ------------------------------------------------------------------ */
const SERVICES = [
  {
    title: "Puja",
    hindi: "पूजा एवं संकल्प",
    desc: "Gotra Sankalp by temple Acharyas, with HD video proof",
    price: "From ₹501",
    image: "/banner_puja_hero.jpg",
    href: "/all-pujas",
    cta: "Explore Pujas",
    icon: Flame,
  },
  {
    title: "Chadhava",
    hindi: "मंदिर चढ़ावा",
    desc: "Bilva, chola, deepdaan and bhog offered at the sanctum",
    price: "From ₹101",
    image: "/banner_chadhava_hero.jpg",
    href: "/chadhava",
    cta: "Offer Chadhava",
    icon: Sparkles,
  },
  {
    title: "Prasad",
    hindi: "पावन प्रसाद",
    desc: "Temple prasad, vacuum-sealed and delivered home",
    price: "Home delivery",
    image: "/banner_prasad_hero.jpg",
    href: "/prasad",
    cta: "Order Prasad",
    icon: Package,
  },
];

export function ServiceDoors() {
  return (
    <SectionShell id="services" className="[&>div]:!pb-0">
      <h2 className="sr-only">Our services</h2>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {SERVICES.map(({ title, hindi, desc, price, image, href, cta, icon: Icon }) => (
          <Link key={href} href={href} className={`group overflow-hidden flex flex-col ${cardBase}`}>
            <div className="relative h-20 sm:h-36 md:h-44 overflow-hidden bg-[#FBEFD6]">
              <img
                src={image}
                alt={`${title} — ${hindi}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-2.5 sm:p-5 flex flex-col gap-0.5 sm:gap-1 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon className="hidden sm:block w-5 h-5 text-[#B8893A] shrink-0" aria-hidden="true" />
                <h3 className="font-veda-serif text-base sm:text-xl font-bold text-[#7E0F15] tracking-normal">{title}</h3>
              </div>
              <p className="font-devanagari text-xs sm:text-sm text-[#5C1412]">{hindi}</p>
              <p className="hidden sm:block text-sm text-[#5A4634] leading-snug">{desc}</p>
              <p className="text-xs sm:text-sm font-semibold text-[#9A6B16] mt-auto sm:mt-1 leading-tight">{price}</p>
              <span className="hidden sm:inline-flex mt-2 items-center gap-1 text-sm font-semibold text-[#7E0F15] group-hover:underline underline-offset-4">
                {cta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Popular pujas                                                    */
/* ------------------------------------------------------------------ */
const FEATURED_PUJA_IDS = [
  "rudrabhishek-kashi",
  "ram-lalla-archana",
  "banke-bihari-chhappan-bhog-seva",
  "ganga-aarti-sankalp-haridwar",
];

export function PopularPujas() {
  const pujas = FEATURED_PUJA_IDS.map((id) => ALL_PUJAS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <SectionShell id="popular-pujas">
      <OrnateHeading
        title="Popular temple pujas"
        subtitle="Performed in your name and Gotra by the Acharyas of each Dham."
        action={{ href: "/all-pujas", label: "See all" }}
      />
      <div className={`${scrollRow} md:grid-cols-2 lg:grid-cols-4`}>
        {pujas.map((puja) => {
          const online = getPujaStartingDakshina(puja, "online");
          const inPerson = getPujaStartingDakshina(puja, "in-person");
          return (
            <article key={puja.id} className={`${scrollItem} group overflow-hidden flex flex-col ${cardBase}`}>
              <Link href={`/pujas/${puja.slug}`} className="relative block h-44 overflow-hidden bg-[#FBEFD6]">
                <img
                  src={puja.image}
                  alt={puja.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF9EF]/95 text-[#5A0A0F] text-sm font-semibold">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {puja.duration}
                </span>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <p className="flex items-center gap-1.5 text-sm text-[#6B5A4A] min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#B8893A] shrink-0" aria-hidden="true" />
                  <span className="truncate">{puja.temple}</span>
                </p>
                <Link href={`/pujas/${puja.slug}`}>
                  <h3 className="font-veda-serif mt-1 text-lg font-bold text-[#7E0F15] leading-snug line-clamp-2 tracking-normal hover:underline underline-offset-4">
                    {puja.title}
                  </h3>
                </Link>
                <p className="mt-1.5 text-sm text-[#5A4634] leading-relaxed line-clamp-2">{puja.description}</p>

                <dl className="mt-3 grid grid-cols-2 rounded-2xl border border-[#F1DDBB] bg-[#FFF9EF] text-center divide-x divide-[#F1DDBB]">
                  <div className="py-2">
                    <dt className="text-sm text-[#6B5A4A]">Online</dt>
                    <dd className="text-base font-bold text-[#2A1A12]">₹{online.toLocaleString("en-IN")}</dd>
                  </div>
                  <div className="py-2">
                    <dt className="text-sm text-[#6B5A4A]">In-person</dt>
                    <dd className="text-base font-bold text-[#2A1A12]">₹{inPerson.toLocaleString("en-IN")}</dd>
                  </div>
                </dl>

                <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
                  <Link href={`/puja-booking?puja=${puja.id}&mode=online`} className={`${btnPrimary} !px-3 !text-sm`}>
                    <Video className="w-4 h-4" aria-hidden="true" />
                    Online
                  </Link>
                  <Link href={`/puja-booking?puja=${puja.id}&mode=in-person`} className={`${btnSecondary} !px-3 !text-sm`}>
                    In-person
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Browse by purpose (puja categories)                              */
/* ------------------------------------------------------------------ */
export function PujaCategories() {
  return (
    <SectionShell id="puja-categories" tint>
      <OrnateHeading title="Pujas by purpose" action={{ href: "/pujas/category", label: "All categories" }} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {PUJA_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/pujas/category/${cat.slug}`}
            className={`group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-2.5 sm:p-3 ${cardBase}`}
          >
            <img
              src={cat.heroImage}
              alt=""
              loading="lazy"
              className="w-full h-20 sm:w-14 sm:h-14 rounded-2xl object-cover shrink-0 border border-[#F1DDBB]"
            />
            <div className="min-w-0 flex-1 px-0.5 sm:px-0">
              <h3 className="font-veda-serif text-sm sm:text-base font-bold text-[#7E0F15] leading-snug tracking-normal">{cat.title}</h3>
              <p className="font-devanagari text-sm text-[#6B5A4A] truncate">{cat.hindiTitle}</p>
            </div>
            <ArrowRight className="hidden sm:block w-4 h-4 text-[#B8893A] shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Chadhava                                                         */
/* ------------------------------------------------------------------ */
export function ChadhavaHighlights() {
  const items = CHADHAVA_OFFERINGS.filter((c) => c.featured).slice(0, 4);
  return (
    <SectionShell id="chadhava-offerings">
      <OrnateHeading
        title="Chadhava at the sanctum"
        subtitle="Offerings from ₹101, placed before the deity on your behalf."
        action={{ href: "/chadhava", label: "See all" }}
      />
      <div className={`${scrollRow} md:grid-cols-2 lg:grid-cols-4`}>
        {items.map((item) => (
          <article key={item.id} className={`${scrollItem} group overflow-hidden flex flex-col ${cardBase}`}>
            <Link href={`/chadhava/${item.id}`} className="relative block h-40 overflow-hidden bg-[#FBEFD6]">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {item.deityName && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF9EF]/95 text-[#5A0A0F] text-sm font-semibold max-w-[85%] truncate">
                  {item.deityName}
                </span>
              )}
            </Link>
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-veda-serif text-lg font-bold text-[#7E0F15] leading-snug line-clamp-2 tracking-normal">{item.name}</h3>
              <p className="font-devanagari text-sm text-[#5C1412]">{item.hindiName}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6B5A4A] min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#B8893A] shrink-0" aria-hidden="true" />
                <span className="truncate">{item.templeName}</span>
              </p>
              <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                <div>
                  <span className="block text-sm text-[#6B5A4A]">Dakshina</span>
                  <span className="text-lg font-bold text-[#2A1A12]">₹{item.price}</span>
                </div>
                <Link href={`/chadhava/${item.id}`} className={`${btnPrimary} !min-h-[42px] !px-4 !text-sm`}>
                  Arpan Karein
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Choose your Dham                                                 */
/* ------------------------------------------------------------------ */
const DHAM_HINDI: Record<string, string> = {
  kashi: "काशी",
  ayodhya: "अयोध्या",
  vrindavan: "वृन्दावन",
  haridwar: "हरिद्वार",
};
const DHAM_DEITY: Record<string, string> = {
  kashi: "Shri Kashi Vishwanath",
  ayodhya: "Prabhu Shri Ram Lalla",
  vrindavan: "Shri Banke Bihari",
  haridwar: "Maa Ganga · Har Ki Pauri",
};

export function DhamGrid() {
  return (
    <SectionShell id="dhams" tint>
      <OrnateHeading title="Choose a Dham" action={{ href: "/tirthas", label: "All Tirthas" }} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {FOUR_DHAMS.map((d) => (
          <Link
            key={d.id}
            id={`tirth-${d.id}`}
            href={d.href}
            className="group relative overflow-hidden rounded-2xl border border-[#E3D3B3] min-h-[180px] sm:min-h-[220px] flex items-end shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_8px_20px_rgba(120,60,10,0.16)] transition-shadow"
          >
            <img
              src={d.image}
              alt={`${d.label} Dham`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2A0507]/75 via-[#2A0507]/30 to-transparent" />
            <div className="relative p-3 sm:p-4 text-white w-full [text-shadow:0_1px_3px_rgba(42,5,7,0.8)]">
              <p className="font-devanagari text-sm text-[#F3D58A]">{DHAM_HINDI[d.id]}</p>
              <h3 className="font-veda-serif text-lg sm:text-xl font-bold text-white leading-tight tracking-normal">
                {d.label}
              </h3>
              <p className="text-sm text-white/85 truncate">{DHAM_DEITY[d.id] || d.city}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#F3D58A]">
                Explore
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Prasad (live from the Prasad API)                                */
/* ------------------------------------------------------------------ */
export function PrasadHighlights() {
  const { products, isLoading } = usePrasadProducts();
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const items = products.filter((p) => p.inStock !== false).slice(0, 4);

  const handleAdd = (product: PrasadItem) => {
    addToCart(product, 1);
    setAddedId(product.id);
    toast.success(`${product.name} added to Thali`);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <SectionShell id="prasad-store">
      <OrnateHeading
        title="Temple prasad"
        subtitle="Offered at the altar, vacuum-sealed and delivered home."
        action={{ href: "/prasad", label: "See all" }}
      />

      {isLoading ? (
        <div className={`${scrollRow} md:grid-cols-2 lg:grid-cols-4`} aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`${scrollItem} h-[330px] rounded-2xl bg-[#FBEFD6] animate-pulse`} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-8 rounded-2xl border border-dashed border-[#D9A441] bg-[#FFF9EF]">
          <p className="text-sm text-[#5A4634]">Prasad boxes are being restocked.</p>
          <div className="mt-3 flex justify-center">
            <GoldLink href="/prasad">Visit the Prasad page</GoldLink>
          </div>
        </div>
      ) : (
        <div className={`${scrollRow} md:grid-cols-2 lg:grid-cols-4`}>
          {items.map((product) => {
            const added = addedId === product.id;
            const save =
              product.originalPrice > product.price
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;
            return (
              <article key={product.id} className={`${scrollItem} group overflow-hidden flex flex-col ${cardBase}`}>
                <Link href={`/prasad/${product.slug}`} className="relative block h-44 overflow-hidden bg-[#FBEFD6]">
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF9EF]/95 text-[#5A0A0F] text-sm font-semibold">
                      {product.badge}
                    </span>
                  )}
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <p className="flex items-center gap-1.5 text-sm text-[#6B5A4A] min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[#B8893A] shrink-0" aria-hidden="true" />
                    <span className="truncate">{product.templeName}</span>
                  </p>
                  <Link href={`/prasad/${product.slug}`}>
                    <h3 className="font-veda-serif mt-1 text-lg font-bold text-[#7E0F15] leading-snug line-clamp-2 tracking-normal hover:underline underline-offset-4">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm text-[#6B5A4A]">
                    {[product.packageWeight, save ? `Save ${save}%` : ""].filter(Boolean).join(" · ")}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold text-[#2A1A12]">₹{product.price}</span>
                      {save > 0 && <span className="text-sm text-[#6B5A4A] line-through">₹{product.originalPrice}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`${btnPrimary} !min-h-[42px] !px-4 !text-sm`}
                      aria-label={`Add ${product.name} to Thali`}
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
      )}
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 7. How it works                                                     */
/* ------------------------------------------------------------------ */
const STEPS = [
  { title: "Sankalp", hindi: "संकल्प", desc: "Share your name, Gotra and Sankalp wish while booking.", icon: ScrollText },
  { title: "Puja", hindi: "पूजा", desc: "Temple Acharyas perform the ritual in your family's name at the Mandir.", icon: Flame },
  { title: "Video", hindi: "दर्शन", desc: "Receive the HD video of your Sankalp on WhatsApp within 24–48 hours.", icon: Video },
  { title: "Prasad", hindi: "प्रसाद", desc: "Vacuum-sealed prasad, Gangajal and Raksha Sutra reach your home.", icon: Truck },
];

export function HowItWorks() {
  return (
    <SectionShell id="how-it-works" tint>
      <OrnateHeading title="How it works" />
      <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-6">
        <span className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-[#D9A441]/70" aria-hidden="true" />
        {STEPS.map(({ title, hindi, desc, icon: Icon }, i) => (
          <li key={title} className="relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-3 lg:text-center pb-6 lg:pb-0 last:pb-0">
            {i < STEPS.length - 1 && (
              <span className="lg:hidden absolute left-7 top-14 bottom-0 w-px bg-[#D9A441]/70" aria-hidden="true" />
            )}
            <span className="relative z-10 w-14 h-14 shrink-0 rounded-full bg-[#7E0F15] text-[#F3D58A] flex items-center justify-center ring-4 ring-[#FBEFD6]">
              <Icon className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#9A6B16]">
                Step {i + 1} · <span className="font-devanagari">{hindi}</span>
              </p>
              <h3 className="font-veda-serif text-lg font-bold text-[#7E0F15] tracking-normal">{title}</h3>
              <p className="mt-1 text-sm sm:text-sm text-[#5A4634] leading-relaxed max-w-[280px] lg:mx-auto">{desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-3">
        <Link href="/sanctity" className={btnSecondary}>
          Our sanctity process
        </Link>
        <Link href="/track-order" className={btnSecondary}>
          Track an order
        </Link>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Help band                                                        */
/* ------------------------------------------------------------------ */
export function HelpBand() {
  const { contact } = SITE_CONFIG;
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-2 pb-8 sm:pb-10">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[#7E0F15] text-[#FFF9EF] p-5 sm:p-8 grid md:grid-cols-[1.4fr_1fr] gap-6 items-center">
        <img
          src="/hero_kashi_ghat_sunset.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#7E0F15]/90 via-[#7E0F15]/75 to-[#9A4A16]/60"
          aria-hidden="true"
        />
        <div className="relative">
          <h2 className="font-veda-serif text-xl sm:text-3xl font-bold text-white leading-tight tracking-normal">
            Not sure which puja to choose?
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#FFF9EF]/90 max-w-[520px]">
            Tell our seva desk the occasion or concern. We will suggest the right puja, Dham and muhurat for your Sankalp.
          </p>
        </div>
        <div className="relative flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 md:justify-self-end">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#F3D58A] hover:bg-[#D9A441] text-[#3D0A0A] text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp us
          </a>
          <a
            href={`tel:+${contact.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#F3D58A]/60 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
