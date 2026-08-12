"use client";

import Link from "next/link";
import { useState } from "react";
import ScentSelect from "./ScentSelect";
import { useCart } from "./CartProvider";

type Size = { label: string; price: number };

export default function ProductPurchase({
  slug,
  name,
  image,
  sizes,
  basePrice,
  scentable,
  fragrances,
  initialScent = "",
}: {
  slug: string;
  name: string;
  image: string;
  sizes: Size[];
  basePrice: number;
  scentable: boolean;
  fragrances: { id: number; name: string; family: string; badge: string | null }[];
  initialScent?: string;
}) {
  const list = sizes.length ? sizes : [{ label: "One size", price: basePrice }];
  const [size, setSize] = useState<Size>(list[0]);
  const [scent, setScent] = useState(initialScent);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  function submit() {
    if (scentable && !scent) {
      setError("Please choose a scent — or explore the Scent Bar for help.");
      return;
    }
    setError("");
    add({
      slug,
      name,
      image,
      size: size.label,
      scent: scentable ? scent : "—",
      price: size.price,
      qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      <p className="font-display text-2xl">${(size.price * qty).toFixed(2)}</p>

      <div className="mt-8">
        <p className="tracked-sm text-[10px] text-taupe-dark">1 · Size</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {list.map((s) => (
            <button
              key={s.label}
              onClick={() => setSize(s)}
              className={`border px-4 py-3 text-[12.5px] transition-all duration-300 ${
                size.label === s.label
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/20 hover:border-charcoal/50"
              }`}
            >
              {s.label} · ${s.price.toFixed(0)}
            </button>
          ))}
        </div>
      </div>

      {scentable && (
        <div className="mt-8">
          <div className="flex items-baseline justify-between">
            <p className="tracked-sm text-[10px] text-taupe-dark">2 · Scent</p>
            <span className="text-[11px] text-taupe">{fragrances.length} available</span>
          </div>
          <div className="mt-3">
            <ScentSelect fragrances={fragrances} value={scent} onChange={setScent} />
          </div>
          <p className="mt-3 text-[12.5px] text-taupe-dark">
            Not sure which scent to choose?{" "}
            <Link href="/scent-bar" className="link-underline text-charcoal">
              Explore the Scent Bar →
            </Link>
          </p>
        </div>
      )}

      <div className="mt-8">
        <p className="tracked-sm text-[10px] text-taupe-dark">{scentable ? "3" : "2"} · Quantity</p>
        <div className="mt-3 inline-flex items-center border hairline">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3 text-taupe-dark hover:text-charcoal">
            −
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="px-4 py-3 text-taupe-dark hover:text-charcoal">
            +
          </button>
        </div>
      </div>

      {error && <p className="mt-4 text-[12.5px] text-blush-deep">{error}</p>}

      <button
        onClick={submit}
        className="tracked-sm mt-8 w-full bg-charcoal py-4.5 py-4 text-[10px] text-ivory transition-all duration-300 hover:bg-ink"
      >
        {added ? "Added to bag ✓" : "Add to Bag"}
      </button>

      <p className="mt-4 text-center text-[11.5px] text-taupe">
        Handcrafted to order · Ships in 3–5 business days · Local pickup available
      </p>
    </div>
  );
}
