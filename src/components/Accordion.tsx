"use client";

import { useState } from "react";

export default function Accordion({
  sections,
  defaultOpen = 0,
}: {
  sections: { title: string; body: string }[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="border-t hairline">
      {sections.map((s, i) => (
        <div key={s.title} className="border-b hairline">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between py-4 text-left"
          >
            <span className="tracked-sm text-[10px]">{s.title}</span>
            <span
              className={`text-taupe-dark transition-transform duration-300 ${
                open === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          <div
            className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p className="pb-5 text-[13.5px] leading-relaxed text-charcoal/75">{s.body}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
