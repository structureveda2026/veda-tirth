"use client";

import { useEffect, useState } from "react";
import { ALL_PUJAS, PujaOffering } from "@/data/pujaData";
import { fetchPujas } from "@/services/pujaBookingApi";

export function usePujas() {
  const [backendPujas, setBackendPujas] = useState<PujaOffering[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchPujas(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted && items.length > 0) {
          setBackendPujas(items);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, []);

  const isFromBackend = backendPujas.length > 0;
  const pujas = isFromBackend ? backendPujas : ALL_PUJAS;

  return { pujas, isLoading, isFromBackend };
}
