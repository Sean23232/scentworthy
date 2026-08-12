"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

const SHOP_LINKS = [
  { href: "/shop/fragrance", label: "Perfume & Fragrance" },
  { href: "/shop/body", label: "Body" },
  { href: "/shop/bath", label: "Bath" },
  { href: "/shop/home", label: "Home" },
  { href: "/shop/gift", label: "Gift Cards" },
  { href: "/shop/new", label: "New Arrivals" },
];

const NAV = [
  { href: "/scent-bar", label: "Scent Bar" },
  { href: "/men", label: "Men" },
  { href: "/diy-experiences", label: "DIY Experiences" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShop, setMobileShop] = useState(false);
  const { count, setOpen } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <div className="tracked bg-charcoal py-2 text-center text-[9px] text-ivory/85">
        Complimentary shipping over $75 · Handcrafted in small batches
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "border-charcoal/10 bg-ivory/92 backdrop-blur-md"
            : "border-transparent bg-ivory"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 lg:px-10">
          <button
            aria-label="Menu"
            onClick={() => setMenu(true)}
            className="flex w-16 flex-col gap-[5px] lg:hidden"
          >
            <span className="h-px w-5 bg-charcoal" />
            <span className="h-px w-4 bg-charcoal" />
            <span className="h-px w-5 bg-charcoal" />
          </button>

          <nav className="hidden flex-1 items-center gap-8 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <Link href="/shop" className="tracked-sm text-[10px] hover:text-taupe-dark">
                Shop
              </Link>
              <div
                className={`absolute left-1/2 top-full w-60 -translate-x-1/2 pt-5 transition-all duration-300 ${
                  shopOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <div className="border hairline bg-ivory p-5 shadow-[0_20px_60px_-30px_rgba(36,33,30,0.5)]">
                  {SHOP_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="block py-2 text-[13px] text-charcoal/80 transition-colors hover:text-charcoal"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {NAV.slice(0, 3).map((l) => (
              <Link key={l.href} href={l.href} className="tracked-sm text-[10px] hover:text-taupe-dark">
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="shrink-0 text-center lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <span className="font-display block text-[1.35rem] leading-none sm:text-[1.6rem]">
              ScentWorthy
            </span>
            <span className="tracked mt-1 block text-[7px] text-taupe-dark sm:text-[8px]">
              Bath · Body · Home
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-end gap-8 lg:flex">
            {NAV.slice(3).map((l) => (
              <Link key={l.href} href={l.href} className="tracked-sm text-[10px] hover:text-taupe-dark">
                {l.label}
              </Link>
            ))}
            <button
              onClick={() => setOpen(true)}
              className="tracked-sm text-[10px] hover:text-taupe-dark"
            >
              Bag ({count})
            </button>
          </nav>

          <button
            onClick={() => setOpen(true)}
            className="tracked-sm w-16 text-right text-[10px] lg:hidden"
          >
            Bag ({count})
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        onClick={() => setMenu(false)}
        className={`fixed inset-0 z-[85] bg-charcoal/30 transition-opacity duration-500 lg:hidden ${
          menu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed left-0 top-0 z-[90] h-[100dvh] w-[86%] max-w-[360px] overflow-y-auto bg-ivory transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b hairline px-6 py-5">
          <span className="font-display text-xl">ScentWorthy</span>
          <button onClick={() => setMenu(false)} className="text-2xl leading-none text-taupe-dark">
            ×
          </button>
        </div>
        <nav className="px-6 py-6">
          <button
            onClick={() => setMobileShop((v) => !v)}
            className="flex w-full items-center justify-between py-4 text-left"
          >
            <span className="font-display text-2xl">Shop</span>
            <span className={`text-taupe-dark transition-transform duration-300 ${mobileShop ? "rotate-45" : ""}`}>
              +
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ${
              mobileShop ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-l hairline pl-4">
              {SHOP_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="block py-2 text-sm text-taupe-dark">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="block border-t hairline py-4 font-display text-2xl">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pb-12">
          <p className="font-display text-lg italic text-taupe-dark">A Scent You Deserve.</p>
        </div>
      </aside>
    </>
  );
}
