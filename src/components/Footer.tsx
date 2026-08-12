import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const cols = [
  {
    title: "Shop",
    links: [
      ["Perfume & Fragrance", "/shop/fragrance"],
      ["Body", "/shop/body"],
      ["Bath", "/shop/bath"],
      ["Home", "/shop/home"],
      ["Gift Cards", "/shop/gift"],
      ["New Arrivals", "/shop/new"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["The Scent Bar", "/scent-bar"],
      ["Men", "/men"],
      ["DIY Experiences", "/diy-experiences"],
      ["About ScentWorthy", "/about"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Information",
    links: [
      ["Shipping & Pickup", "/policies/shipping"],
      ["Returns & Exchanges", "/policies/returns"],
      ["Terms of Service", "/policies/terms"],
      ["Privacy Policy", "/policies/privacy"],
      ["FAQ", "/policies/faq"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-3xl">ScentWorthy</p>
            <p className="tracked mt-2 text-[8px] text-ivory/60">Bath · Body · Home</p>
            <p className="mt-6 max-w-xs text-sm text-ivory/70">
              Choose your signature scent. We&apos;ll handcraft the rest — in small batches, by hand,
              made to order.
            </p>
            <div className="mt-8">
              <p className="tracked-sm text-[10px] text-ivory/70">Join the list · 10% off</p>
              <div className="mt-4">
                <NewsletterForm dark />
              </div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="tracked-sm text-[10px] text-ivory/60">{c.title}</p>
              <ul className="mt-5 space-y-2.5">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="link-underline text-sm text-ivory/85 hover:text-ivory"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-[11px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ScentWorthy Bath, Body &amp; Home. All rights reserved.</p>
          <p className="tracked text-[9px]">A Scent You Deserve.</p>
        </div>
      </div>
    </footer>
  );
}
