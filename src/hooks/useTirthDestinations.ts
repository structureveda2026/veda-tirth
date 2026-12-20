"use client";

import { useEffect, useState } from "react";
import { DESTINATIONS, DestinationInfo } from "@/data/tirthData";
import { fetchTirthDestinations, TirthGuideItem } from "@/services/tirthApi";

export function useTirthDestinations() {
  const [tirthas, setTirthas] = useState<TirthGuideItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchTirthDestinations()
      .then((items) => {
        if (active && items.length > 0) {
          setTirthas(items);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const destinations: DestinationInfo[] = tirthas.length > 0 ? tirthas : DESTINATIONS;

  return { tirthas, destinations, isLoading };
}
