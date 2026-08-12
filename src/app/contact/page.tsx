import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | ScentWorthy" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-20 lg:px-10 lg:pt-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <Reveal>
          <div>
            <p className="tracked text-[9px] text-taupe">Contact</p>
            <h1 className="font-display mt-5 text-[clamp(2.2rem,6vw,3.6rem)] leading-none">
              Let&apos;s talk scent.
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal/75">
              Questions about an order, a custom blend, a private class or wholesale? We would love
              to hear from you.
            </p>

            <dl className="mt-10 space-y-6 border-t hairline pt-8 text-sm">
              <div>
                <dt className="tracked-sm text-[9px] text-taupe">Email</dt>
                <dd className="mt-1">hello@scentworthyco.com</dd>
              </div>
              <div>
                <dt className="tracked-sm text-[9px] text-taupe">Studio Hours</dt>
                <dd className="mt-1">Thursday – Saturday · 11am – 6pm</dd>
              </div>
              <div>
                <dt className="tracked-sm text-[9px] text-taupe">Local Pickup</dt>
                <dd className="mt-1">Available during studio hours — select at checkout.</dd>
              </div>
              <div>
                <dt className="tracked-sm text-[9px] text-taupe">Follow</dt>
                <dd className="mt-1">@scentworthyco</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
