"use client";

import { useState } from "react";

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setState("done");
    setEmail("");
  }

  if (state === "done") {
    return (
      <p className={`font-display text-xl ${dark ? "text-ivory" : "text-charcoal"}`}>
        Welcome to ScentWorthy. Your 10% code is on its way.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className={`flex-1 border-b bg-transparent px-1 py-3 text-sm outline-none transition-colors ${
          dark
            ? "border-ivory/30 text-ivory placeholder:text-ivory/50 focus:border-ivory"
            : "border-charcoal/20 placeholder:text-taupe focus:border-charcoal"
        }`}
      />
      <button
        disabled={state === "loading"}
        className={`tracked-sm shrink-0 px-7 py-3 text-[10px] transition-colors ${
          dark
            ? "bg-ivory text-charcoal hover:bg-beige"
            : "bg-charcoal text-ivory hover:bg-ink"
        }`}
      >
        {state === "loading" ? "…" : "Subscribe"}
      </button>
    </form>
  );
}
