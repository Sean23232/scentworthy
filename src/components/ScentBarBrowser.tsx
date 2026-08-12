"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Fragrance } from "@/lib/data";

const FAMILIES = [
  "Fresh & Clean",
  "Fruity",
  "Floral",
  "Gourmand & Sweet",
  "Warm & Cozy",
  "Woody & Earthy",
  "Masculine",
];

const BADGES = ["New", "Bestseller", "Limited", "Seasonal"];

function badgeStyle(b: string) {
  switch (b) {
    case "Bestseller":
      return "bg-charcoal text-ivory";
    case "New":
      return "bg-blush text-charcoal";
    case "Limited":
      return "bg-taupe-dark text-ivory";
    default:
      return "border hairline text-taupe-dark";
  }
}

export default function ScentBarBrowser({
  fragrances,
  initialFamily = "All",
}: {
  fragrances: Fragrance[];
  initialFamily?: string;
}) {
  const [q, setQ] = useState("");
  const [family, setFamily] = useState<string>(initialFamily);
  const [badge, setBadge] = useState<string>("All");
  const [active, setActive] = useState<Fragrance | null>(null);
  const [visible, setVisible] = useState(24);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return fragrances.filter((f) => {
      if (family !== "All" && f.family !== family) return false;
      if (badge !== "All" && f.badge !== badge) return false;
      if (!term) return true;
      return (
        f.name.toLowerCase().includes(term) ||
        f.family.toLowerCase().includes(term) ||
        f.description.toLowerCase().includes(term) ||
        `${f.topNotes} ${f.middleNotes} ${f.baseNotes}`.toLowerCase().includes(term)
      );
    });
  }, [fragrances, q, family, badge]);

  useEffect(() => setVisible(24), [q, family, badge]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    fragrances.forEach((f) => (m[f.family] = (m[f.family] ?? 0) + 1));
    return m;
  }, [fragrances]);

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-[70px] z-30 -mx-5 border-y hairline bg-ivory/95 px-5 py-4 backdrop-blur-md lg:top-[76px] lg:mx-0 lg:px-0 lg:py-5">
        <div className="lg:px-0">
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search 90+ fragrances by name or note…"
              className="w-full border hairline bg-transparent py-3.5 pl-11 pr-10 text-sm outline-none transition-colors focus:border-taupe-dark"
            />
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-taupe">
              ⌕
            </span>
            {q && (
              <button
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe hover:text-charcoal"
              >
                ×
              </button>
            )}
          </div>

          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
            {["All", ...FAMILIES].map((f) => (
              <button
                key={f}
                onClick={() => setFamily(f)}
                className={`tracked-sm shrink-0 whitespace-nowrap border px-4 py-2.5 text-[9px] transition-all duration-300 ${
                  family === f
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/15 text-charcoal/70 hover:border-charcoal/40"
                }`}
              >
                {f}
                {f !== "All" && counts[f] ? ` (${counts[f]})` : ""}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-taupe">Filter</span>
            {["All", ...BADGES].map((b) => (
              <button
                key={b}
                onClick={() => setBadge(b)}
                className={`text-[11px] transition-colors ${
                  badge === b ? "text-charcoal underline underline-offset-4" : "text-taupe hover:text-charcoal"
                }`}
              >
                {b}
              </button>
            ))}
            <span className="ml-auto text-[11px] text-taupe">
              {filtered.length} fragrance{filtered.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="py-24 text-center font-display text-2xl text-taupe-dark">
          No fragrances match “{q}”. Try a note like <em>vanilla</em> or <em>cedar</em>.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, visible).map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f)}
              className="group bg-ivory p-6 text-left transition-colors duration-500 hover:bg-cream sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-taupe">{f.family}</p>
                  <h3 className="font-display mt-2 text-2xl leading-tight">{f.name}</h3>
                </div>
                {f.badge && (
                  <span
                    className={`tracked shrink-0 px-2 py-1 text-[8px] ${badgeStyle(f.badge)}`}
                  >
                    {f.badge}
                  </span>
                )}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-charcoal/70">{f.description}</p>
              <dl className="mt-5 space-y-1 border-t hairline pt-4 text-[11px] text-taupe-dark">
                <div className="flex gap-2">
                  <dt className="w-14 shrink-0 uppercase tracking-[0.12em] text-taupe">Top</dt>
                  <dd>{f.topNotes}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-14 shrink-0 uppercase tracking-[0.12em] text-taupe">Mid</dt>
                  <dd>{f.middleNotes}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-14 shrink-0 uppercase tracking-[0.12em] text-taupe">Base</dt>
                  <dd>{f.baseNotes}</dd>
                </div>
              </dl>
              <span className="tracked-sm mt-5 inline-block text-[9px] text-charcoal opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Shop this scent →
              </span>
            </button>
          ))}
        </div>
      )}

      {visible < filtered.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisible((v) => v + 24)}
            className="tracked-sm border border-charcoal px-10 py-4 text-[10px] transition-colors hover:bg-charcoal hover:text-ivory"
          >
            Load more ({filtered.length - visible} remaining)
          </button>
        </div>
      )}

      {/* Detail sheet */}
      <div
        onClick={() => setActive(null)}
        className={`fixed inset-0 z-[70] bg-charcoal/40 transition-opacity duration-500 ${
          active ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        className={`fixed inset-x-0 bottom-0 z-[80] mx-auto max-h-[86dvh] w-full max-w-[560px] overflow-y-auto bg-ivory p-7 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:p-10 ${
          active ? "translate-y-0" : "translate-y-full sm:translate-y-[120%]"
        }`}
      >
        {active && (
          <>
            <button
              onClick={() => setActive(null)}
              className="absolute right-5 top-4 text-xl text-taupe hover:text-charcoal"
            >
              ×
            </button>
            <p className="text-[9px] uppercase tracking-[0.24em] text-taupe">{active.family}</p>
            <h3 className="font-display mt-2 text-4xl">{active.name}</h3>
            {active.badge && (
              <span className={`tracked mt-3 inline-block px-2 py-1 text-[8px] ${badgeStyle(active.badge)}`}>
                {active.badge}
              </span>
            )}
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75">{active.description}</p>
            <dl className="mt-6 divide-y divide-charcoal/10 border-y hairline text-sm">
              {[
                ["Top notes", active.topNotes],
                ["Middle notes", active.middleNotes],
                ["Base notes", active.baseNotes],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-3">
                  <dt className="w-28 shrink-0 text-[10px] uppercase tracking-[0.16em] text-taupe">
                    {k}
                  </dt>
                  <dd className="text-charcoal/80">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] text-taupe-dark">
              Available in nearly every ScentWorthy product — perfume, body butter, soap, bath soak,
              candles and more.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/shop?scent=${encodeURIComponent(active.name)}`}
                className="tracked-sm flex-1 bg-charcoal py-4 text-center text-[10px] text-ivory hover:bg-ink"
              >
                Shop this scent
              </Link>
              <button
                onClick={() => setActive(null)}
                className="tracked-sm flex-1 border border-charcoal py-4 text-[10px] hover:bg-cream"
              >
                Keep browsing
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
