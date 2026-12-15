import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="mt-auto bg-deep-forest text-white/80">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/flockiq-icon.png" alt="" width={36} height={36} className="rounded-lg ring-1 ring-white/20" />
            <span className="text-xl font-bold text-white">
              Flock<span className="text-brand">IQ</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm">
            AI-powered poultry health monitoring. Smarter Flocks. Healthier Futures.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-mint">Pages</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-mint">Get in touch</h2>
          <p className="mt-4 text-sm">Nairobi, Kenya</p>
          <Link href="/contact" className="btn-mint mt-4">
            Contact us
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-white/60">
          © 2026 FlockIQ. Disease suggestions are possible conditions only. Always confirm with a vet.
        </p>
      </div>
    </footer>
  );
}
