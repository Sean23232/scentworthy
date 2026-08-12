import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

const EXTRA: Record<string, { label: string; blurb: string }> = {
  new: { label: "New Arrivals", blurb: "The newest additions to the studio — freshly blended and just released." },
  bestsellers: { label: "Bestsellers", blurb: "The pieces our customers return for, again and again." },
};

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ scent?: string }>;
}) {
  const { category } = await params;
  const { scent } = await searchParams;
  const known = CATEGORIES.find((c) => c.slug === category);
  const extra = EXTRA[category];
  if (!known && !extra) notFound();

  const all = await getProducts();
  const items =
    category === "new"
      ? all.filter((p) => p.badge === "New" || p.badge === "Limited")
      : category === "bestsellers"
        ? all.filter((p) => p.badge === "Bestseller")
        : all.filter((p) => p.category === category);

  const title = known?.label ?? extra.label;
  const blurb = known?.blurb ?? extra.blurb;
  const suffix = scent ? `?scent=${encodeURIComponent(scent)}` : "";

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 lg:px-10 lg:pt-20">
      <Reveal>
        <nav className="text-[11px] text-taupe">
          <Link href="/shop" className="link-underline">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{title}</span>
        </nav>
        <h1 className="font-display mt-5 text-[clamp(2.2rem,6.5vw,3.8rem)] leading-none">{title}</h1>
        <p className="mt-4 max-w-lg text-[15px] text-charcoal/70">{blurb}</p>
      </Reveal>

      <Reveal>
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-y hairline py-4">
          <Link
            href={`/shop${suffix}`}
            className="tracked-sm shrink-0 border border-charcoal/15 px-4 py-2.5 text-[9px] hover:border-charcoal"
          >
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/${c.slug}${suffix}`}
              className={`tracked-sm shrink-0 whitespace-nowrap border px-4 py-2.5 text-[9px] transition-all ${
                c.slug === category
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/15 hover:border-charcoal"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </Reveal>

      {items.length === 0 ? (
        <p className="py-28 text-center font-display text-2xl text-taupe-dark">
          Nothing here just yet — new pieces are always in the works.
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-6">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      )}

      <Reveal>
        <p className="mt-20 border-t hairline pt-8 text-center text-[14px] text-taupe-dark">
          Not sure which scent to choose?{" "}
          <Link href="/scent-bar" className="link-underline text-charcoal">
            Explore the Scent Bar →
          </Link>
        </p>
      </Reveal>
    </div>
  );
}
