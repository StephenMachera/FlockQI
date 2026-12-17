"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { media } from "@/lib/media";
import { NAV } from "@/lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-deep-forest/10 bg-off-white/95 backdrop-blur supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <div className="container-page flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <Image src={media.flockiqIcon} alt="" width={32} height={32} className="rounded-lg sm:h-9 sm:w-9" priority />
          <span className="truncate text-lg font-bold tracking-tight text-deep-forest sm:text-xl">
            Flock<span className="text-brand">IQ</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                  active ? "bg-deep-forest text-white" : "text-forest hover:bg-mint-soft"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/book-demo" className="btn-primary hidden !min-h-10 !w-auto px-4 py-2 text-xs md:inline-flex">
            Book a demo
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl text-deep-forest hover:bg-mint-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto border-t border-deep-forest/10 bg-off-white pb-[env(safe-area-inset-bottom)] lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3.5 text-base font-medium ${
                    active ? "bg-deep-forest text-white" : "text-forest hover:bg-mint-soft"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 flex flex-col gap-3 border-t border-deep-forest/10 pt-4">
              <Link href="/book-demo" onClick={() => setOpen(false)} className="btn-primary">
                Book a demo
              </Link>
              <Link href="/signup" onClick={() => setOpen(false)} className="btn-secondary">
                Join the list
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
