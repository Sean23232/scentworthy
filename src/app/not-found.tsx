import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <p className="tracked text-[9px] text-taupe">404</p>
      <h1 className="font-display mt-4 text-[clamp(2.2rem,7vw,3.4rem)] leading-tight">
        This page has drifted away.
      </h1>
      <p className="mt-4 text-[14.5px] text-charcoal/70">
        Let&apos;s get you back to something lovely.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="tracked-sm bg-charcoal px-9 py-4 text-[10px] text-ivory hover:bg-ink">
          Return Home
        </Link>
        <Link
          href="/scent-bar"
          className="tracked-sm border border-charcoal px-9 py-4 text-[10px] hover:bg-charcoal hover:text-ivory"
        >
          Explore the Scent Bar
        </Link>
      </div>
    </div>
  );
}
