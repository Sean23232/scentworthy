import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ScentBarBrowser from "@/components/ScentBarBrowser";
import { getFragrances } from "@/lib/data";
import { FAMILY_NOTES } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "The Scent Bar | ScentWorthy",
  description:
    "Browse 90+ ScentWorthy fragrances by scent family — fresh, fruity, floral, gourmand, cozy, woody and masculine.",
};

export default async function ScentBarPage({
  searchParams,
}: {
  searchParams: Promise<{ family?: string }>;
}) {
  const { family } = await searchParams;
  const fragrances = await getFragrances();
  const families = Array.from(new Set(fragrances.map((f) => f.family)));

  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0">
          <Image src="/images/scent-bar.jpg" alt="" fill sizes="100vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/85 to-ivory/55" />
        </div>
        <div className="relative mx-auto max-w-[1240px] px-5 py-20 text-center lg:px-10 lg:py-28">
          <p className="tracked animate-fade-up text-[9px] text-taupe-dark">The Scent Bar</p>
          <h1 className="font-display animate-fade-up mt-5 text-[clamp(2.6rem,8vw,4.8rem)] leading-none">
            Find your signature.
          </h1>
          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-charcoal/75">
            More than ninety handcrafted fragrances, organized the way you actually shop — by scent
            family. Choose the one you love, then decide how you want to wear or enjoy it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-10 pt-14 lg:px-10">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {families.slice(0, 4).map((f) => (
              <Link
                key={f}
                href={`/scent-bar?family=${encodeURIComponent(f)}`}
                className="hover-lift border hairline bg-cream/60 p-5"
              >
                <p className="font-display text-xl">{f}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-taupe-dark">
                  {FAMILY_NOTES[f]}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 lg:px-10">
        <ScentBarBrowser fragrances={fragrances} initialFamily={family ?? "All"} />
      </section>

      <section className="border-t hairline bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 py-20 text-center lg:px-10">
          <Reveal>
            <p className="tracked text-[9px] text-taupe">Next Step</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,5vw,3rem)]">
              Found it? Choose how you&apos;ll wear it.
            </h2>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="tracked-sm bg-charcoal px-9 py-4 text-[10px] text-ivory hover:bg-ink"
              >
                Shop the Collection
              </Link>
              <Link
                href="/diy-experiences"
                className="tracked-sm border border-charcoal px-9 py-4 text-[10px] hover:bg-charcoal hover:text-ivory"
              >
                Blend Your Own in Studio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
