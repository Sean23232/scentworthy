import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";

const POLICIES: Record<string, { title: string; sections: { h: string; p: string }[] }> = {
  shipping: {
    title: "Shipping & Pickup",
    sections: [
      { h: "Production time", p: "Every ScentWorthy order is handcrafted after it is placed. Please allow 3–5 business days for production before shipping." },
      { h: "Shipping", p: "Orders ship via USPS or UPS with tracking. Complimentary standard shipping on orders over $75." },
      { h: "Local pickup", p: "Choose local pickup at checkout and collect your order at the studio Thursday–Saturday, 11am–6pm. We'll email you when it's ready." },
      { h: "Warm weather", p: "Butters, balms and candles are heat sensitive. During summer months we ship with protective packaging, but softening may still occur — it does not affect performance." },
    ],
  },
  returns: {
    title: "Returns & Exchanges",
    sections: [
      { h: "Handcrafted to order", p: "Because each item is made to order in your chosen fragrance, we are unable to accept returns on opened or used products." },
      { h: "Damaged or incorrect items", p: "If something arrives damaged or is not what you ordered, email us within 7 days with a photo and we will make it right immediately." },
      { h: "Scent preference", p: "Fragrance is personal. If a scent isn't right for you, reach out — we'll help you find a better match and offer a courtesy credit on your next order." },
      { h: "Gift cards", p: "Gift cards are non-refundable and do not expire." },
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      { h: "Overview", p: "By placing an order with ScentWorthy Bath, Body & Home you agree to these terms, including our production timelines and return policy." },
      { h: "Products", p: "Handcrafted goods vary slightly in color, texture and finish. These variations are a feature of small-batch production, not a defect." },
      { h: "Pricing", p: "Prices are listed in USD and may change without notice. Promotions cannot be combined unless stated." },
      { h: "Safety", p: "Perform a patch test before first use. Discontinue use if irritation occurs. Keep candles away from children, pets and flammable materials." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      { h: "What we collect", p: "We collect only what is needed to fulfill your order and communicate with you: name, email, shipping address and order details." },
      { h: "Email", p: "If you join our list, you'll receive occasional updates. You may unsubscribe at any time from any email." },
      { h: "Sharing", p: "We never sell your information. Data is shared only with the services required to process payments and deliver orders." },
      { h: "Questions", p: "Email hello@scentworthyco.com and we will respond within one business day." },
    ],
  },
  faq: {
    title: "Frequently Asked",
    sections: [
      { h: "How do I choose a scent?", p: "Visit the Scent Bar. Filter by scent family — fresh, fruity, floral, gourmand, cozy, woody or masculine — or search by name and note. Then select that scent on any product page." },
      { h: "Can I get the same scent in multiple products?", p: "Yes, and it's the best way to shop ScentWorthy. Nearly every product can be made in any Scent Bar fragrance so your perfume, lotion and candle all match." },
      { h: "Do fragrances change?", p: "The library grows and rotates seasonally. Fragrances marked Limited or Seasonal are available only while supplies last." },
      { h: "Do you offer classes?", p: "Yes — our DIY Experiences run weekly in the studio, and we host private groups for showers, birthdays and team events." },
      { h: "Are your products safe for sensitive skin?", p: "We use phthalate-free fragrance and skin-safe formulations, but we always recommend a patch test." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();

  return (
    <div className="mx-auto max-w-[760px] px-5 pb-24 pt-20 lg:pt-28">
      <Reveal>
        <p className="tracked text-[9px] text-taupe">Information</p>
        <h1 className="font-display mt-4 text-[clamp(2.2rem,6vw,3.4rem)] leading-none">
          {policy.title}
        </h1>
      </Reveal>
      <div className="mt-12 divide-y divide-charcoal/10 border-y hairline">
        {policy.sections.map((s, i) => (
          <Reveal key={s.h} delay={i * 60}>
            <div className="py-7">
              <h2 className="font-display text-2xl">{s.h}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-charcoal/75">{s.p}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
