"use client";

import { useEffect, useState } from "react";
import { CHADHAVA_OFFERINGS, ChadhavaOffering } from "@/data/chadhavaData";
import { fetchChadhavaOfferings } from "@/services/chadhavaApi";

export function useChadhavaOfferings() {
  const [apiOfferings, setApiOfferings] = useState<ChadhavaOffering[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchChadhavaOfferings({ limit: 100 })
      .then((items) => {
        if (active && items.length > 0) {
          setApiOfferings(items);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const offerings = apiOfferings.length > 0 ? apiOfferings : CHADHAVA_OFFERINGS;

  return { apiOfferings, offerings, isLoading };
}
