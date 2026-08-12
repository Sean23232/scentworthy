import Image from "next/image";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import { getExperiences } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "DIY Experiences | ScentWorthy" };

const STEPS = [
  ["Arrive", "Settle in with a welcome drink and a walk through the note library."],
  ["Blend", "Work one-on-one with our perfumer to build your top, middle and base."],
  ["Create", "Pour, whip or bottle your blend into the product of your choosing."],
  ["Take home", "Leave with your creation and a formula card so it can be remade anytime."],
];

export default async function DiyPage() {
  const experiences = await getExperiences();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative aspect-[4/3] sm:aspect-[21/9]">
          <Image src="/images/diy.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-charcoal/45" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
            <p className="tracked animate-fade-up text-[9px] text-ivory/70">DIY Experiences</p>
            <h1 className="font-display animate-fade-up mt-4 text-[clamp(2.4rem,7vw,4.4rem)] leading-none">
              Make it yours,
              <br />
              by hand.
            </h1>
            <p className="animate-fade-up mt-5 max-w-lg text-[14.5px] text-ivory/85">
              Studio classes where you blend a custom fragrance and craft it into perfume, candles,
              bath and body.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div>
                <p className="font-display text-3xl text-blush-deep">0{i + 1}</p>
                <h3 className="font-display mt-2 text-2xl">{t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-charcoal/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-10 lg:py-24">
          <Reveal>
            <h2 className="font-display text-[clamp(1.9rem,5vw,3rem)]">Upcoming experiences</h2>
          </Reveal>
          <div className="mt-12 space-y-6">
            {experiences.map((e, i) => (
              <Reveal key={e.id} delay={i * 80}>
                <article className="hover-lift grid gap-6 border hairline bg-ivory sm:grid-cols-[240px_1fr]">
                  <div className="img-zoom relative aspect-[4/3] overflow-hidden sm:aspect-auto">
                    <Image src={e.image} alt={e.title} fill sizes="240px" className="object-cover" />
                  </div>
                  <div className="p-6 sm:py-8 sm:pr-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.75rem] leading-tight">{e.title}</h3>
                      <span className="font-display text-xl">${Number(e.price).toFixed(0)}</span>
                    </div>
                    <p className="mt-2 text-[14px] text-charcoal/75">{e.summary}</p>
                    <p className="mt-4 text-[13px] leading-relaxed text-charcoal/60">{e.details}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-taupe">
                      <li>{e.duration}</li>
                      <li>{e.dateLabel}</li>
                      <li>Up to {e.seats} guests</li>
                      <li>{e.location}</li>
                    </ul>
                    <a
                      href="#book"
                      className="link-underline tracked-sm mt-6 inline-block text-[10px] text-charcoal"
                    >
                      Reserve a seat →
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto max-w-[720px] scroll-mt-24 px-5 py-20 lg:py-28">
        <Reveal>
          <div className="text-center">
            <p className="tracked text-[9px] text-taupe">Booking</p>
            <h2 className="font-display mt-3 text-[clamp(1.9rem,5vw,3rem)]">Save your place.</h2>
            <p className="mt-3 text-[14px] text-charcoal/70">
              Seats are limited and classes fill quickly. Private groups welcome.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-10">
            <BookingForm
              experiences={experiences.map((e) => ({
                id: e.id,
                title: e.title,
                dateLabel: e.dateLabel,
                price: e.price,
              }))}
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
