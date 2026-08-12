import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = { title: "Shop | ScentWorthy" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ scent?: string }>;
}) {
  const { scent } = await searchParams;
  const products = await getProducts();
  const suffix = scent ? `?scent=${encodeURIComponent(scent)}` : "";

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 lg:px-10 lg:pt-20">
      <Reveal>
        <p className="tracked text-[9px] text-taupe">The Collection</p>
        <h1 className="font-display mt-4 text-[clamp(2.4rem,7vw,4.2rem)] leading-none">Shop</h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-charcoal/70">
          Every piece below can be made in the fragrance of your choosing. Choose the product, then
          choose the scent — we handcraft the rest.
        </p>
      </Reveal>

      {scent && (
        <Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-3 border hairline bg-cream px-5 py-4">
            <span className="tracked-sm text-[9px] text-taupe-dark">Shopping in</span>
            <span className="font-display text-2xl">{scent}</span>
            <Link href="/shop" className="link-underline ml-auto text-[11px] text-taupe-dark">
              Clear scent
            </Link>
          </div>
        </Reveal>
      )}

      <Reveal>
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-y hairline py-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/${c.slug}${suffix}`}
              className="tracked-sm shrink-0 whitespace-nowrap border border-charcoal/15 px-4 py-2.5 text-[9px] transition-all hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            >
              {c.label}
            </Link>
          ))}
          <Link
            href={`/shop/new${suffix}`}
            className="tracked-sm shrink-0 whitespace-nowrap border border-charcoal/15 px-4 py-2.5 text-[9px] transition-all hover:border-charcoal hover:bg-charcoal hover:text-ivory"
          >
            New Arrivals
          </Link>
        </div>
      </Reveal>

      {CATEGORIES.map((cat) => {
        const items = products.filter((p) => p.category === cat.slug);
        if (!items.length) return null;
        return (
          <section key={cat.slug} className="mt-20">
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b hairline pb-4">
                <h2 className="font-display text-[clamp(1.6rem,4vw,2.4rem)]">{cat.label}</h2>
                <Link href={`/shop/${cat.slug}${suffix}`} className="link-underline text-[11px] text-taupe-dark">
                  View all →
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={i * 70}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <Reveal>
        <div className="relative mt-24 overflow-hidden">
          <div className="relative aspect-[16/9] sm:aspect-[21/8]">
            <Image src="/images/scent-bar.jpg" alt="Scent Bar" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-charcoal/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
              <p className="font-display text-[clamp(1.6rem,4vw,2.6rem)]">
                Not sure which scent to choose?
              </p>
              <Link
                href="/scent-bar"
                className="tracked-sm mt-6 border border-ivory px-8 py-3.5 text-[10px] transition-colors hover:bg-ivory hover:text-charcoal"
              >
                Explore the Scent Bar
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
