"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", body: "" });
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="border hairline bg-cream p-10 text-center">
        <p className="font-display text-3xl">Message received.</p>
        <p className="mt-3 text-sm text-taupe-dark">
          Thank you for writing. We reply to every message within one business day.
        </p>
      </div>
    );
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={set("name")}
          placeholder="Full name"
          className="border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={set("email")}
          placeholder="Email address"
          className="border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
        />
      </div>
      <input
        value={form.subject}
        onChange={set("subject")}
        placeholder="Subject (orders, custom, wholesale, classes)"
        className="w-full border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
      />
      <textarea
        required
        rows={6}
        value={form.body}
        onChange={set("body")}
        placeholder="How can we help?"
        className="w-full border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
      />
      <button
        disabled={state === "loading"}
        className="tracked-sm w-full bg-charcoal py-4 text-[10px] text-ivory hover:bg-ink disabled:opacity-60 sm:w-auto sm:px-12"
      >
        {state === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
