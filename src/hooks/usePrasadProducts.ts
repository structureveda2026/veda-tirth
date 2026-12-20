"use client";

import { useEffect, useState } from "react";
import { PrasadItem } from "@/data/tirthData";
import { fetchPrasadProducts } from "@/services/prasadApi";

export function usePrasadProducts(initialProducts: PrasadItem[] = []) {
  const [products, setProducts] = useState<PrasadItem[]>(initialProducts);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    fetchPrasadProducts()
      .then((items) => {
        if (active) {
          setProducts(items);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { products, isLoading };
}
