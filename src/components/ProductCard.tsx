import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const sizes = product.sizes ?? [];
  const from = sizes.length ? Math.min(...sizes.map((s) => s.price)) : Number(product.price);

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
        {product.badge && (
          <span className="tracked absolute left-3 top-3 bg-ivory/95 px-2.5 py-1 text-[8px] text-charcoal">
            {product.badge}
          </span>
        )}
        <span className="tracked-sm absolute inset-x-0 bottom-0 translate-y-full bg-charcoal/90 py-3 text-center text-[9px] text-ivory transition-transform duration-500 group-hover:translate-y-0">
          View & choose scent
        </span>
      </div>
      <div className="pt-4">
        <h3 className="font-display text-xl leading-snug">{product.name}</h3>
        <p className="mt-1 text-[12px] text-taupe-dark">{product.tagline}</p>
        <p className="mt-2 text-[13px]">
          {sizes.length > 1 ? `From $${from.toFixed(0)}` : `$${Number(product.price).toFixed(0)}`}
        </p>
      </div>
    </Link>
  );
}
