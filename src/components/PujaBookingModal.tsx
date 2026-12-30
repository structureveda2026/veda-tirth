"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, Copy, X } from "lucide-react";
import { FormField, inputBaseClass } from "@/components/page";
import { ALL_PUJAS } from "@/data/pujaData";
import { SITE_CONFIG } from "@/data/siteConfig";
import { fetchPujaEnquiryOptions, submitPujaEnquiry } from "@/services/pujaBookingApi";
import { useAuthStore } from "@/store/useAuthStore";

function formatEnquiryRef(id: string): string {
  const trimmed = id.trim();
  const uuidMatch = /^([0-9a-f]{8})-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.exec(trimmed);
  return uuidMatch ? `VT-${uuidMatch[1].toUpperCase()}` : trimmed;
}

function todayInIndia() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function PujaEnquiry({ pujaSlug, onDismiss }: { pujaSlug?: string; onDismiss?: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const suggestedSlug = pujaSlug ?? searchParams.get("puja") ?? "";
  const [pujas, setPujas] = useState(() => ALL_PUJAS.map(({ slug, title, temple }) => ({ slug, title, temple })));
  const [selection, setSelection] = useState<string>();
  const [name, setName] = useState<string>();
  const [phone, setPhone] = useState<string>();
  const account = useAuthStore((state) => state.isAuthenticated ? state.user : null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [enquiryId, setEnquiryId] = useState("");
  const [copied, setCopied] = useState(false);
  const inFlight = useRef(false);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const receiptRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectedPuja = pujas.find(({ slug }) => slug === (selection ?? suggestedSlug));
  const accountPhone = account?.phone?.replace(/\D/g, "").replace(/^91(?=[6-9]\d{9}$)/, "");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  function dismiss() {
    if (inFlight.current) return;
    if (onDismiss) onDismiss();
    else router.replace("/all-pujas");
  }

  useEffect(() => {
    const controller = new AbortController();
    fetchPujaEnquiryOptions(controller.signal).then((options) => {
      if (!controller.signal.aborted) setPujas(options);
    }).catch(() => {
      // Keep the bundled catalogue available when the catalogue endpoint is offline.
    });
    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !selectedPuja) return;
    const form = new FormData(event.currentTarget);
    const read = (name: string) => String(form.get(name) ?? "").trim();
    const devoteePhone = read("phone").replace(/\D/g, "");
    const devoteeName = read("name");
    if (!devoteeName || !/^[6-9]\d{9}$/.test(devoteePhone)) {
      setError(!devoteeName ? "Enter your name." : "Enter a valid 10-digit WhatsApp number.");
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    inFlight.current = true;
    setIsSubmitting(true);
    setError("");
    try {
      const id = await submitPujaEnquiry({
        pujaSlug: selectedPuja.slug,
        devoteeName,
        devoteePhone,
        pujaDate: read("date") || undefined,
        message: read("message") || undefined,
      });
      setEnquiryId(id);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn’t send your enquiry. Please try again.");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    if (enquiryId) receiptRef.current?.focus();
  }, [enquiryId]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="puja-enquiry-title"
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[34rem] overflow-y-auto overscroll-contain rounded-2xl border border-[#EBD7B0] bg-[#FFFBF3] text-[#2A1A12] shadow-xl backdrop:bg-[#2A1A12]/60"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#EBD7B0] bg-[#FFFBF3] px-4 py-2 sm:px-6">
        <h2 id="puja-enquiry-title" className="font-veda-serif text-xl font-semibold text-[#7E0F15] sm:text-2xl">Puja enquiry</h2>
        <button type="button" aria-label="Close Puja enquiry" disabled={isSubmitting} onClick={dismiss} className="grid size-11 shrink-0 place-items-center rounded-full text-[#7E0F15] hover:bg-[#FFF0D4] focus-visible:outline-2 focus-visible:outline-[#7E0F15] disabled:opacity-50">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="p-4 sm:p-6">
        {enquiryId ? (
          <section className="space-y-4">
            <CheckCircle2 aria-hidden="true" className="size-8 text-green-700" />
            <h2 ref={receiptRef} tabIndex={-1} className="font-veda-serif text-2xl font-semibold text-[#7E0F15]">Enquiry received</h2>
            <p className="text-sm leading-relaxed text-[#5A4634]">The seva desk will contact you on WhatsApp to confirm availability and share the next steps.</p>
            <dl className="flex items-center justify-between gap-3 rounded-lg bg-[#FFF4DF] px-3 py-2.5 text-sm">
              <div>
                <dt className="font-semibold text-[#5A4634]">Enquiry reference</dt>
                <dd className="mt-0.5 text-base font-bold tracking-wider text-[#7E0F15] tabular-nums">{formatEnquiryRef(enquiryId)}</dd>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(formatEnquiryRef(enquiryId)).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }).catch(() => {});
                }}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#EBD7B0] bg-white px-2.5 py-1 text-xs font-semibold text-[#7E0F15] hover:bg-[#FFF0D4]"
              >
                {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </dl>
          </section>
        ) : (
          <form aria-label="Puja enquiry" onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm leading-relaxed text-[#5A4634]">The seva desk will follow up on WhatsApp with availability and payment details.</p>
            <fieldset disabled={isSubmitting} className="min-w-0 space-y-4">
              <FormField id="enquiry-puja" label="Puja" required>
                <select id="enquiry-puja" className={inputBaseClass} required value={selectedPuja?.slug ?? ""} onChange={(event) => setSelection(event.target.value)}>
                  <option value="">Choose a puja</option>
                  {pujas.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
                </select>
                {selectedPuja && (
                  <p className="text-xs text-[#6B5A4A]">
                    <span className="sm:hidden">{selectedPuja.title} · </span>{selectedPuja.temple}
                  </p>
                )}
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="enquiry-name" label="Your name" required>
                  <input id="enquiry-name" name="name" autoComplete="name" required maxLength={120} className={inputBaseClass} value={name ?? account?.fullName ?? ""} onChange={(event) => setName(event.target.value)} />
                </FormField>
                <FormField id="enquiry-phone" label="WhatsApp number" required>
                  <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required maxLength={15} className={inputBaseClass} value={phone ?? accountPhone ?? ""} onChange={(event) => setPhone(event.target.value)} />
                </FormField>
              </div>
              <FormField id="enquiry-date" label="Preferred date (optional)">
                <input id="enquiry-date" name="date" type="date" min={todayInIndia()} className={`${inputBaseClass} min-w-0`} />
              </FormField>
              <FormField id="enquiry-message" label="Message (optional)">
                <textarea id="enquiry-message" name="message" rows={3} maxLength={500} placeholder="For example, an occasion or a question for the seva desk" className={inputBaseClass} />
              </FormField>
            </fieldset>
            {error && (
              <p ref={errorRef} tabIndex={-1} role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
            )}
            {pujas.length === 0 && (
              <p className="text-sm">For current availability, <a className="font-semibold text-[#7E0F15] underline" href={SITE_CONFIG.contact.whatsappUrl}>contact the seva desk</a>.</p>
            )}
            <button type="submit" disabled={isSubmitting || pujas.length === 0} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#7E0F15] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5A0A0F] disabled:opacity-60 sm:w-auto">
              {isSubmitting ? "Sending…" : "Send enquiry"} <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default function PujaBookingModal({ pujaSlug, onDismiss }: { pujaSlug?: string; onDismiss?: () => void }) {
  return <Suspense fallback={null}><PujaEnquiry pujaSlug={pujaSlug} onDismiss={onDismiss} /></Suspense>;
}
