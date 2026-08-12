import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Accordion from "@/components/Accordion";
import ProductPurchase from "@/components/ProductPurchase";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getFragrances, getProduct, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ scent?: string }>;
}) {
  const { slug } = await params;
  const { scent } = await searchParams;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [fragrances, all] = await Promise.all([getFragrances(), getProducts()]);
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const options = fragrances.map((f) => ({
    id: f.id,
    name: f.name,
    family: f.family,
    badge: f.badge,
  }));
  const initialScent = scent && options.some((o) => o.name === scent) ? scent : "";

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-8 lg:px-10 lg:pt-14">
      <nav className="text-[11px] text-taupe">
        <Link href="/shop" className="link-underline">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/shop/${product.category}`} className="link-underline capitalize">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-cream">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="tracked absolute left-4 top-4 bg-ivory/95 px-3 py-1.5 text-[8px]">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="tracked text-[9px] text-taupe">{product.tagline}</p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,6vw,3.4rem)] leading-[1.02]">
            {product.name}
          </h1>

          <div className="mt-6">
            <ProductPurchase
              slug={product.slug}
              name={product.name}
              image={product.image}
              sizes={product.sizes ?? []}
              basePrice={Number(product.price)}
              scentable={product.scentable}
              fragrances={options}
              initialScent={initialScent}
            />
          </div>

          <div className="mt-12">
            <Accordion
              sections={[
                { title: "Product Description", body: product.description },
                { title: "How to Use", body: product.howToUse },
                { title: "Ingredients", body: product.ingredients },
                { title: "Shipping & Pickup", body: product.shipping },
                { title: "Product Care", body: product.care },
              ]}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between border-b hairline pb-4">
              <h2 className="font-display text-[clamp(1.6rem,4vw,2.2rem)]">Pairs beautifully with</h2>
              <Link href={`/shop/${product.category}`} className="link-underline text-[11px] text-taupe-dark">
                View all →
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
