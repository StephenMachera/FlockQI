"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { media } from "@/lib/media";
import { NAV } from "@/lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const mobileMenu =
    open && mounted
      ? createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <button
              type="button"
              className="absolute inset-0 bg-deep-forest/40"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />
            <nav
              id="mobile-nav"
              className="absolute inset-x-0 top-0 flex max-h-[100dvh] flex-col bg-off-white pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] shadow-lg"
              aria-label="Mobile"
            >
              <div className="container-page flex h-14 shrink-0 items-center justify-between gap-2 border-b border-deep-forest/10 sm:h-16">
                <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
                  <Image src={media.flockiqIcon} alt="" width={32} height={32} className="rounded-lg sm:h-9 sm:w-9" />
                  <span className="truncate text-lg font-bold tracking-tight text-deep-forest sm:text-xl">
                    Flock<span className="text-brand">IQ</span>
                  </span>
                </Link>
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-xl text-deep-forest hover:bg-mint-soft"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="container-page flex flex-1 flex-col gap-1 overflow-y-auto py-4">
                {NAV.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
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
          </div>,
          document.body,
        )
      : null;

  return (
    <>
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
      </header>
      {mobileMenu}
    </>
  );
}
