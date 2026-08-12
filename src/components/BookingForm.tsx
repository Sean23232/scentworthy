"use client";

import { useState } from "react";

export default function BookingForm({
  experiences,
}: {
  experiences: { id: number; title: string; dateLabel: string; price: string }[];
}) {
  const [experienceId, setExperienceId] = useState(experiences[0]?.id ?? 0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seats, setSeats] = useState(1);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ experienceId, name, email, seats, note }),
    });
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="border hairline bg-ivory p-10 text-center">
        <p className="font-display text-3xl">Your seat is reserved.</p>
        <p className="mt-3 text-sm text-taupe-dark">
          We&apos;ve received your request and will email {email} within one business day to confirm
          your date and finalize payment.
        </p>
      </div>
    );
  }

  const selected = experiences.find((e) => e.id === experienceId);

  return (
    <form onSubmit={submit} className="border hairline bg-ivory p-7 sm:p-9">
      <p className="tracked-sm text-[10px] text-taupe-dark">Reserve your seat</p>
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.14em] text-taupe">Experience</span>
          <select
            value={experienceId}
            onChange={(e) => setExperienceId(Number(e.target.value))}
            className="mt-2 w-full appearance-none border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
          >
            {experiences.map((e) => (
              <option key={e.id} value={e.id}>
                {e.title} — ${Number(e.price).toFixed(0)}
              </option>
            ))}
          </select>
          {selected && <p className="mt-2 text-[11.5px] text-taupe">{selected.dateLabel}</p>}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
          />
        </div>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.14em] text-taupe">Guests</span>
          <input
            type="number"
            min={1}
            max={24}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            className="mt-2 w-full border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
          />
        </label>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          placeholder="Anything we should know? (occasion, preferred dates, accessibility)"
          className="w-full border hairline bg-transparent px-4 py-3.5 text-sm outline-none focus:border-charcoal"
        />
      </div>

      <button
        disabled={state === "loading"}
        className="tracked-sm mt-6 w-full bg-charcoal py-4 text-[10px] text-ivory transition-colors hover:bg-ink disabled:opacity-60"
      >
        {state === "loading" ? "Reserving…" : "Request Booking"}
      </button>
    </form>
  );
}
