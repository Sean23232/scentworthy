"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Fragrance } from "@/lib/data";

export default function ScentSelect({
  fragrances,
  value,
  onChange,
}: {
  fragrances: { id: number; name: string; family: string; badge: string | null }[] | Fragrance[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [family, setFamily] = useState("All");
  const box = useRef<HTMLDivElement>(null);

  const families = useMemo(
    () => ["All", ...Array.from(new Set(fragrances.map((f) => f.family)))],
    [fragrances],
  );

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return fragrances.filter(
      (f) =>
        (family === "All" || f.family === family) &&
        (!term || f.name.toLowerCase().includes(term) || f.family.toLowerCase().includes(term)),
    );
  }, [fragrances, q, family]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between border px-4 py-4 text-left text-sm transition-colors ${
          open ? "border-charcoal" : "border-charcoal/20 hover:border-charcoal/45"
        }`}
      >
        <span className={value ? "text-charcoal" : "text-taupe"}>
          {value || "Select your scent"}
        </span>
        <span className={`text-taupe-dark transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          ⌄
        </span>
      </button>

      <div
        className={`absolute z-40 mt-1 w-full origin-top border hairline bg-ivory shadow-[0_24px_70px_-30px_rgba(36,33,30,0.55)] transition-all duration-300 ${
          open ? "scale-y-100 opacity-100" : "pointer-events-none scale-y-95 opacity-0"
        }`}
      >
        <div className="border-b hairline p-3">
          <input
            autoFocus={open}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search fragrances…"
            className="w-full border hairline bg-transparent px-3 py-2.5 text-sm outline-none focus:border-taupe-dark"
          />
          <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
            {families.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFamily(f)}
                className={`shrink-0 whitespace-nowrap px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  family === f ? "bg-charcoal text-ivory" : "text-taupe-dark hover:text-charcoal"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <ul className="max-h-64 overflow-y-auto">
          {list.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-taupe">No matches</li>
          )}
          {list.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => {
                  onChange(f.name);
                  setOpen(false);
                  setQ("");
                }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-cream ${
                  value === f.name ? "bg-cream" : ""
                }`}
              >
                <span>{f.name}</span>
                <span className="ml-3 shrink-0 text-[10px] uppercase tracking-[0.12em] text-taupe">
                  {f.badge ?? f.family}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
