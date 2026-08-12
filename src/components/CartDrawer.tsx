"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, open, setOpen, remove, setQty, subtotal, clear } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [ref, setRef] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setCheckout(false);
      if (status === "done") setStatus("idle");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        items: items.map((i) => ({
          name: i.name,
          size: i.size,
          scent: i.scent,
          qty: i.qty,
          price: i.price,
        })),
      }),
    });
    const data = (await res.json()) as { reference?: string };
    setRef(data.reference ?? "SW-0000");
    setStatus("done");
    clear();
  }

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[70] bg-charcoal/30 backdrop-blur-[2px] transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[80] flex h-[100dvh] w-full max-w-[420px] flex-col bg-ivory shadow-2xl transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b hairline px-6 py-5">
          <p className="tracked-sm text-[11px]">Your Bag</p>
          <button onClick={() => setOpen(false)} className="text-xl leading-none text-taupe-dark hover:text-charcoal">
            ×
          </button>
        </header>

        {status === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl">Thank you.</p>
            <p className="mt-3 text-sm text-taupe-dark">
              Your order <span className="text-charcoal">{ref}</span> is confirmed. We handcraft each
              item to order and will email you when it ships.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="tracked-sm mt-8 border border-charcoal px-6 py-3 text-[10px] hover:bg-charcoal hover:text-ivory"
            >
              Continue Shopping
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-2xl">Your bag is empty.</p>
            <p className="mt-2 text-sm text-taupe-dark">
              Begin with a scent, and we&apos;ll handcraft the rest.
            </p>
            <Link
              href="/scent-bar"
              onClick={() => setOpen(false)}
              className="tracked-sm mt-8 border border-charcoal px-6 py-3 text-[10px] hover:bg-charcoal hover:text-ivory"
            >
              Explore the Scent Bar
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-4 border-b hairline py-5">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-cream">
                    <Image src={i.image} alt={i.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-lg leading-tight">{i.name}</p>
                    <p className="mt-1 text-xs text-taupe-dark">{i.size}</p>
                    {i.scent !== "—" && (
                      <p className="text-xs text-taupe-dark">Scent: {i.scent}</p>
                    )}
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center border hairline">
                        <button
                          className="px-2 py-1 text-sm text-taupe-dark hover:text-charcoal"
                          onClick={() => setQty(i.id, i.qty - 1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-xs">{i.qty}</span>
                        <button
                          className="px-2 py-1 text-sm text-taupe-dark hover:text-charcoal"
                          onClick={() => setQty(i.id, i.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm">${(i.price * i.qty).toFixed(2)}</span>
                      <button
                        onClick={() => remove(i.id)}
                        className="ml-auto text-[10px] uppercase tracking-widest text-taupe hover:text-charcoal"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <footer className="border-t hairline px-6 py-5">
              <div className="flex justify-between text-sm">
                <span className="tracked-sm text-[10px] text-taupe-dark">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <p className="mt-1 text-[11px] text-taupe">
                Shipping calculated at checkout · Free over $75
              </p>

              {!checkout ? (
                <button
                  onClick={() => setCheckout(true)}
                  className="tracked-sm mt-5 w-full bg-charcoal py-4 text-[10px] text-ivory transition-colors hover:bg-ink"
                >
                  Checkout
                </button>
              ) : (
                <form onSubmit={placeOrder} className="mt-5 space-y-3">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-taupe-dark"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full border hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-taupe-dark"
                  />
                  <button
                    disabled={status === "loading"}
                    className="tracked-sm w-full bg-charcoal py-4 text-[10px] text-ivory disabled:opacity-60"
                  >
                    {status === "loading" ? "Placing order…" : `Place Order · $${subtotal.toFixed(2)}`}
                  </button>
                </form>
              )}
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
