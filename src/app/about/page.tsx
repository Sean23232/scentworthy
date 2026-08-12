import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About | ScentWorthy" };

const VALUES = [
  ["Handcrafted", "Blended, poured and finished by hand in small batches — never mass produced."],
  ["Made to order", "Nothing sits on a shelf. Your order is created after you place it."],
  ["Customizable", "Ninety-plus fragrances across almost every product we make."],
  ["Thoughtful", "Phthalate-free fragrance, clean formulations, never tested on animals."],
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[860px] px-5 pb-14 pt-20 text-center lg:pt-28">
        <Reveal>
          <p className="tracked text-[9px] text-taupe">Our Story</p>
          <h1 className="font-display mt-5 text-[clamp(2.4rem,7vw,4.2rem)] leading-[1.02]">
            A scent you deserve.
          </h1>
          <p className="mt-6 text-[16px] leading-relaxed text-charcoal/75">
            ScentWorthy began the way most good things do — quietly, at a kitchen table, with a
            belief that fragrance should feel personal. Not a shelf of pre-decided scents, but a
            library you get to choose from.
          </p>
        </Reveal>
      </section>

      <Reveal>
        <div className="relative mx-auto aspect-[16/9] max-w-[1240px] overflow-hidden px-0 sm:aspect-[21/9]">
          <Image src="/images/about.jpg" alt="Handcrafted small batch" fill sizes="100vw" className="object-cover" />
        </div>
      </Reveal>

      <section className="mx-auto max-w-[760px] px-5 py-16 lg:py-24">
        <Reveal>
          <p className="text-[16px] leading-[1.9] text-charcoal/80">
            What started as one bar of soap became a full studio: whipped body butters, cold-process
            soaps, bath soaks, coconut-soy candles, reed diffusers, perfume oils and eau de parfum —
            all of it made by hand, in whichever fragrance you choose.
          </p>
          <p className="mt-6 text-[16px] leading-[1.9] text-charcoal/80">
            That is the heart of the Scent Bar. Ninety-plus fragrances, organized into scent
            families so a large collection feels like a gift instead of a decision. Fall in love
            with a scent, then choose how you want to live with it — on your skin, in your bath, or
            drifting through your home.
          </p>
          <p className="font-display mt-10 text-[26px] leading-snug italic text-taupe-dark">
            Choose your signature scent. We&apos;ll handcraft the rest.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80}>
                <div>
                  <h3 className="font-display text-2xl">{t}</h3>
                  <div className="mt-3 h-px w-10 bg-blush-deep" />
                  <p className="mt-3 text-[13.5px] leading-relaxed text-charcoal/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-20 text-center lg:py-28">
        <Reveal>
          <h2 className="font-display text-[clamp(1.9rem,5vw,3rem)]">Come find your scent.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/scent-bar" className="tracked-sm bg-charcoal px-9 py-4 text-[10px] text-ivory hover:bg-ink">
              Explore the Scent Bar
            </Link>
            <Link
              href="/shop"
              className="tracked-sm border border-charcoal px-9 py-4 text-[10px] hover:bg-charcoal hover:text-ivory"
            >
              Shop the Collection
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
