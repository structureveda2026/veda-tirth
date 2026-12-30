"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import PujaBookingModal from "./PujaBookingModal";

const PujaEnquiryContext = createContext<(slug: string) => void>(() => {});
const subscribe = () => () => {};
const ready = () => true;
const waiting = () => false;

export function usePujaEnquiryReady() {
  return useSyncExternalStore(subscribe, ready, waiting);
}

export function PujaEnquiryProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  return (
    <PujaEnquiryContext.Provider value={setSlug}>
      {children}
      {slug !== null && <PujaBookingModal pujaSlug={slug} onDismiss={() => setSlug(null)} />}
    </PujaEnquiryContext.Provider>
  );
}

export function useOpenPujaEnquiry() {
  return useContext(PujaEnquiryContext);
}

export function PujaEnquiryLink({ pujaSlug = "", ...props }: Omit<ComponentProps<typeof Link>, "onNavigate"> & { pujaSlug?: string }) {
  const open = useOpenPujaEnquiry();
  const isReady = usePujaEnquiryReady();
  if (!isReady) return <span id={props.id} className={props.className}>{props.children}</span>;
  return <Link {...props} onNavigate={(event) => { event.preventDefault(); open(pujaSlug); }} />;
}
