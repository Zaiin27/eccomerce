"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { CheckIcon, PlusIcon } from "@/components/icons";

export function QuickAdd({
  slug,
  name,
  image,
  price,
  variant,
  label = "Quick add",
  className = "",
}: {
  slug: string;
  name: string;
  image: string;
  price: number;
  variant?: string;
  label?: string;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addItem({ slug, name, image, unitPrice: price, variant, quantity: 1 });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className={className}
    >
      {added ? (
        <>
          <CheckIcon className="h-4 w-4" />
          Added
        </>
      ) : (
        <>
          <PlusIcon className="h-4 w-4" />
          {label}
        </>
      )}
    </button>
  );
}
