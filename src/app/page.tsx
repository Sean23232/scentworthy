import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import { getFeaturedProducts, getFragrances, getReviews, CATEGORIES } from "@/lib/data";
import { FAMILY_NOTES } from "@/db/seed-data";

export const dynamic = "force-dynamic";

const STEPS = [
  { n: "01", t: "Choose your product", d: "Perfume, body butter, soap, bath soak, candle — whatever fits your ritual." },
  { n: "02", t: "Choose your scent", d: "Browse 90+ fragrances at the Scent Bar, organized by scent family." },
  { n: "03", t: "We handcraft it", d: "Blended, poured and finished by hand in small batches, made to order." },
];

export default async function HomePage() {
  const [featured, fragrances, reviews] = await Promise.all([
    getFeaturedProducts(),
    getFragrances(),
    getReviews(),
  ]);

  const families = Array.from(new Set(fragrances.map((f) => f.family)));
  const curated = featured.slice(0, 4);
  const cats = CATEGORIES.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-cream sm:min-h-[92vh]">
        <div className="animate-drift absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="ScentWorthy handcrafted fragrance"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/92 via-ivory/70 to-ivory/25 sm:from-ivory/88 sm:via-ivory/55 sm:to-transparent" />
        <div className="relative mx-auto w-full max-w-[1240px] px-5 py-24 lg:px-10">
          <div className="max-w-xl">
            <p
              className="tracked animate-fade-up text-[9px] text-taupe-dark"
              style={{ animationDelay: "1.55s" }}
            >
              Handcrafted Bath · Body · Home · Fragrance
            </p>
            <h1
              className="font-display animate-fade-up mt-6 text-[clamp(2.9rem,9vw,5.6rem)] leading-[0.98] text-charcoal"
              style={{ animationDelay: "1.7s" }}
            >
              A Scent
              <br />
              You Deserve.
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/75"
              style={{ animationDelay: "1.85s" }}
            >
              Choose your signature scent. We&apos;ll handcraft the rest — perfume, body, bath and
              home, blended by hand in over ninety fragrances.
            </p>
            <div
              className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "2s" }}
            >
              <Link
                href="/shop"
                className="tracked-sm bg-charcoal px-9 py-4 text-center text-[10px] text-ivory transition-colors hover:bg-ink"
              >
                Shop the Collection
              </Link>
              <Link
                href="/scent-bar"
                className="tracked-sm border border-charcoal px-9 py-4 text-center text-[10px] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Explore the Scent Bar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b hairline bg-ivory">
        <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-20">
          <Reveal>
            <p className="tracked text-center text-[9px] text-taupe">How ScentWorthy Works</p>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="sm:px-4">
                  <p className="font-display text-3xl text-blush-deep">{s.n}</p>
                  <h3 className="font-display mt-3 text-2xl">{s.t}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-charcoal/70">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col items-baseline justify-between gap-3 sm:flex-row">
            <div>
              <p className="tracked text-[9px] text-taupe">Shop by Category</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight">
                Find your ritual.
              </h2>
            </div>
            <Link href="/shop" className="link-underline tracked-sm text-[10px]">
              View all products →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {cats.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90}>
              <Link href={`/shop/${c.slug}`} className="group block">
                <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-cream">
                  <Image
                    src={c.image}
                    alt={c.short}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 transition-colors duration-700 group-hover:bg-charcoal/25" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                    <p className="font-display text-2xl drop-shadow-sm">{c.short}</p>
                    <p className="mt-0.5 text-[11px] text-ivory/85">{c.blurb}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SCENT BAR */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <Reveal>
            <div className="img-zoom relative aspect-[4/5] overflow-hidden lg:aspect-[4/5]">
              <Image
                src="/images/scent-bar.jpg"
                alt="The ScentWorthy Scent Bar"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="tracked text-[9px] text-taupe">The Scent Bar</p>
              <h2 className="font-display mt-4 text-[clamp(2.1rem,5.5vw,3.4rem)] leading-[1.05]">
                Ninety-plus fragrances.
                <br />
                One is yours.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal/75">
                Our Scent Bar is a fragrance library, not another product page. Browse by scent
                family, read the top, middle and base notes, then wear it however you like — as a
                perfume, a body butter, a candle or a bath soak.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {families.map((f) => (
                  <Link
                    key={f}
                    href={`/scent-bar?family=${encodeURIComponent(f)}`}
                    className="group border border-charcoal/15 bg-ivory px-4 py-2.5 text-[11px] transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                    title={FAMILY_NOTES[f]}
                  >
                    {f}
                  </Link>
                ))}
              </div>

              <Link
                href="/scent-bar"
                className="tracked-sm mt-10 inline-block bg-charcoal px-9 py-4 text-[10px] text-ivory transition-colors hover:bg-ink"
              >
                Explore the Scent Bar
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CURATED */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <div className="text-center">
            <p className="tracked text-[9px] text-taupe">Curated</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3rem)]">Quietly loved.</h2>
            <p className="mx-auto mt-3 max-w-md text-[14px] text-charcoal/70">
              A small selection of our most requested pieces — each one made in the scent you choose.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
          {curated.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-14 text-center">
            <Link
              href="/shop"
              className="tracked-sm border border-charcoal px-10 py-4 text-[10px] transition-colors hover:bg-charcoal hover:text-ivory"
            >
              Shop All
            </Link>
          </div>
        </Reveal>
      </section>

      {/* DIY */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <Reveal>
            <div>
              <p className="tracked text-[9px] text-ivory/55">DIY Experiences</p>
              <h2 className="font-display mt-4 text-[clamp(2.1rem,5.5vw,3.4rem)] leading-[1.05]">
                Blend it yourself,
                <br />
                with us.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70">
                Join us in the studio to build a fragrance from the note up — then pour it into
                perfume, candles, or bath and body. Perfect for date nights, bridal parties and
                team gatherings.
              </p>
              <Link
                href="/diy-experiences"
                className="tracked-sm mt-10 inline-block bg-ivory px-9 py-4 text-[10px] text-charcoal transition-colors hover:bg-beige"
              >
                View Experiences & Book
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="img-zoom relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/diy.jpg"
                alt="DIY fragrance blending experience"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        <Reveal>
          <div className="img-zoom relative aspect-[5/4] overflow-hidden bg-cream">
            <Image
              src="/images/about.jpg"
              alt="Handcrafted in small batches"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="tracked text-[9px] text-taupe">About ScentWorthy</p>
            <h2 className="font-display mt-4 text-[clamp(2rem,5vw,3rem)] leading-tight">
              Made by hand.
              <br />
              Made for you.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal/75">
              ScentWorthy began at a kitchen table with a simple belief: fragrance should feel
              personal. Every order is blended, poured and finished by hand in small batches — never
              mass produced, never sitting on a shelf.
            </p>
            <Link href="/about" className="link-underline tracked-sm mt-8 inline-block text-[10px]">
              Read our story →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* REVIEWS */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <p className="tracked text-center text-[9px] text-taupe">Kind Words</p>
          </Reveal>
          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible">
            {reviews.slice(0, 6).map((r, i) => (
              <Reveal key={r.id} delay={i * 70} className="min-w-[85%] snap-center sm:min-w-[48%] lg:min-w-0">
                <figure className="h-full border hairline bg-ivory p-7">
                  <p className="text-[13px] tracking-[0.3em] text-blush-deep">
                    {"★".repeat(r.rating)}
                  </p>
                  <blockquote className="font-display mt-4 text-[19px] leading-snug text-charcoal">
                    “{r.body}”
                  </blockquote>
                  <figcaption className="mt-5 text-[11px] uppercase tracking-[0.16em] text-taupe">
                    {r.name} · {r.location}
                    <span className="mt-1 block normal-case tracking-normal text-taupe-dark">
                      {r.item}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="tracked text-[9px] text-taupe">The List</p>
            <h2 className="font-display mt-4 text-[clamp(2rem,5vw,3rem)] leading-tight">
              Ten percent off your first order.
            </h2>
            <p className="mt-4 text-[14.5px] text-charcoal/70">
              New fragrance drops, seasonal releases and studio class dates — never more than twice
              a month.
            </p>
            <div className="mt-8 flex justify-center">
              <NewsletterForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
