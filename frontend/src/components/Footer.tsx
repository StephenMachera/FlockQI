import Image from "next/image";
import Link from "next/link";
import { media } from "@/lib/media";
import { NAV } from "@/lib/nav";

const CONTACT_EMAIL = "peterkelvinkibiru1532@gmail.com";

export default function Footer() {
  return (
    <footer className="mt-auto bg-deep-forest text-white/80 pb-[env(safe-area-inset-bottom)]">
      <div className="container-page grid gap-8 py-10 sm:gap-10 sm:py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Image src={media.flockiqIcon} alt="" width={36} height={36} className="rounded-lg ring-1 ring-white/20" />
            <span className="text-xl font-bold text-white">
              Flock<span className="text-brand">IQ</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            AI-powered poultry health monitoring. Smarter Flocks. Healthier Futures.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-mint">Pages</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/signup" className="inline-block py-1 hover:text-white">
                Join the list
              </Link>
            </li>
            <li>
              <Link href="/book-demo" className="inline-block py-1 hover:text-white">
                Book a demo
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-mint">Get in touch</h2>
          <p className="mt-4 text-sm">Nairobi, Kenya</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 block break-all text-sm text-mint hover:text-white"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="mt-4 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="btn-mint">
              Contact us
            </Link>
            <Link
              href="/book-demo"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto sm:min-h-11"
            >
              Book a demo
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs leading-relaxed text-white/60">
          © 2026 FlockIQ. Disease suggestions are possible conditions only. Always confirm with a vet.
        </p>
      </div>
    </footer>
  );
}
