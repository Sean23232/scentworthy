"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("sw-loaded")) {
      setDone(true);
      setHidden(true);
      return;
    }
    const t1 = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem("sw-loaded", "1");
    }, 1500);
    const t2 = setTimeout(() => setHidden(true), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory transition-opacity duration-[900ms] ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="animate-fade-up text-center">
        <p className="font-display text-[2.1rem] leading-none text-charcoal sm:text-[2.6rem]">
          ScentWorthy
        </p>
        <p className="tracked mt-4 text-[9px] text-taupe-dark sm:text-[10px]">
          Bath · Body · Home
        </p>
      </div>
      <div className="mt-8 h-px w-40 overflow-hidden bg-beige">
        <div className="animate-line h-px w-full bg-taupe-dark" />
      </div>
    </div>
  );
}
