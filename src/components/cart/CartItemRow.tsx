"use client";

import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PrasadItem } from "@/data/tirthData";
import { formatINR } from "@/components/page";

interface CartItemRowProps {
  product: PrasadItem;
  quantity: number;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemRow({
  product,
  quantity,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="rounded-[12px] border border-[#E3D3B3] bg-white p-3.5 sm:p-4 flex gap-3.5 items-start">
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-20 h-20 rounded-[10px] object-cover border border-[#F1DDBB] bg-[#FBEFD6] shrink-0"
      />
      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-veda-serif text-base font-bold text-[#2A1A12] truncate">
              {product.name}
            </h3>
            <p className="text-xs text-[#6B5A4A] truncate">{product.templeName}</p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label={`Remove ${product.name}`}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#6B5A4A] hover:text-[#7E0F15] hover:bg-[#FEF2F2] transition-colors shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="inline-flex items-center rounded-full border border-[#E3D3B3] bg-[#FFF9EF]">
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-9 h-9 inline-flex items-center justify-center text-[#7E0F15]"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-[#2A1A12] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-9 h-9 inline-flex items-center justify-center text-[#7E0F15]"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-base font-bold text-[#7E0F15] tabular-nums">
            {formatINR(product.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
