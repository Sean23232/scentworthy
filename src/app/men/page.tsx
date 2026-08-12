import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { getFragrances, getMensProducts } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Men | ScentWorthy" };

export default async function MenPage() {
  const [items, fragrances] = await Promise.all([getMensProducts(), getFragrances()]);
  const masc = fragrances.filter((f) => f.family === "Masculine" || f.family === "Woody & Earthy");

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative aspect-[4/3] sm:aspect-[21/9]">
          <Image src="/images/cat-fragrance.jpg" alt="" fill sizes="100vw" priority className="object-cover" />
          <div className="absolute inset-0 bg-charcoal/55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
            <p className="tracked animate-fade-up text-[9px] text-ivory/70">ScentWorthy for Men</p>
            <h1 className="font-display animate-fade-up mt-4 text-[clamp(2.4rem,7vw,4.4rem)] leading-none">
              Structured. Clean. Confident.
            </h1>
            <p className="animate-fade-up mt-5 max-w-md text-[14.5px] text-ivory/80">
              Grooming and fragrance built for him — and made in any scent from the Scent Bar.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
        <Reveal>
          <h2 className="font-display text-[clamp(1.8rem,4.5vw,2.6rem)]">The Men&apos;s Collection</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
          <Reveal>
            <p className="tracked text-[9px] text-taupe">From the Scent Bar</p>
            <h2 className="font-display mt-3 text-[clamp(1.8rem,4.5vw,2.6rem)]">
              Fragrances he tends to love.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {masc.slice(0, 9).map((f, i) => (
              <Reveal key={f.id} delay={i * 50}>
                <div className="h-full bg-ivory p-6">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-taupe">{f.family}</p>
                  <p className="font-display mt-2 text-2xl">{f.name}</p>
                  <p className="mt-2 text-[13px] text-charcoal/70">{f.description}</p>
                  <p className="mt-3 text-[11px] text-taupe-dark">
                    {f.topNotes} · {f.middleNotes} · {f.baseNotes}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 text-center">
              <Link
                href="/scent-bar?family=Masculine"
                className="tracked-sm border border-charcoal px-9 py-4 text-[10px] hover:bg-charcoal hover:text-ivory"
              >
                Browse all masculine scents
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
