import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { BellIcon, CameraIcon, ChartIcon, HandshakeIcon, ShieldIcon } from "@/components/Icons";

const pillars = [
  { icon: CameraIcon, title: "Monitor", text: "Cameras watch the poultry house day and night, so you don't have to." },
  { icon: ChartIcon, title: "Detect", text: "AI flags unusual behaviour, posture, feathers and droppings early." },
  { icon: ShieldIcon, title: "Protect", text: "Clear next steps for every alert, so it's never just an alarm." },
  { icon: HandshakeIcon, title: "Support", text: "Reach a vet or a nearby agrovet straight from the app." },
];

const stats = [
  { value: "105 of 125", label: "birds lost in the farm loss that started FlockIQ" },
  { value: "≈ KES 150k", label: "value of that flock at market" },
  { value: "≤ KES 30k", label: "estimated equipment cost per farm" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">AI poultry health monitoring</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-deep-forest sm:text-6xl">
              Smarter Flocks.
              <br />
              <span className="italic text-brand">Healthier Futures.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              FlockIQ watches your flock with cameras and AI. At the first sign that something is wrong, it warns you on your
              phone, suggests what the problem might be, what to do next, and who can help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Join the pilot
              </Link>
              <Link href="/how-it-works" className="btn-secondary">
                See how it works
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-mint/40 blur-2xl" aria-hidden />
            <div className="card relative">
              <Image
                src="/flockiq-logo.png"
                alt="FlockIQ logo: Smarter Flocks. Healthier Futures."
                width={865}
                height={260}
                className="h-auto w-full"
                priority
              />
              <div className="mt-6 rounded-2xl bg-deep-forest p-5 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-mint">
                    <BellIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Alert · House A · 06:42</p>
                    <p className="text-xs text-white/70">Unusual huddling and reduced movement in 12 birds</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl bg-white/5 p-4 text-sm">
                  <p className="text-mint">Possible condition: early respiratory infection</p>
                  <p className="mt-1 text-white/70">Isolate affected birds, check water intake, and confirm with a vet.</p>
                  <p className="mt-3 text-xs text-white/50">Example alert. Suggestions are possible conditions, confirm with a vet.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint-soft text-forest">
                <Icon />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-deep-forest">{title}</h2>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 className="mt-3 text-3xl font-bold text-deep-forest">Sickness is noticed too late, often only at the first death.</h2>
            <p className="mt-4 text-muted">
              A farmer with 200 or more birds and other work cannot watch every bird all day. Even when a problem is spotted,
              it&apos;s hard to know what it is, which vet or agrovet to call, or which drug to buy.
            </p>
            <p className="mt-4 text-muted">
              FlockIQ started from a real loss: 105 of 125 chickens died. A cure existed, but the signs were noticed too late.
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-off-white p-6">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="mt-1 text-3xl font-bold text-forest">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { who: "Poultry farmers", get: "Early warning, a likely cause and a clear next step.", href: "/features" },
            { who: "Vets", get: "Easier access to farmers who need advice, and cases to confirm.", href: "/marketplace" },
            { who: "Local agrovets", get: "New customers who need drugs quickly, close by.", href: "/marketplace" },
          ].map((c) => (
            <Link key={c.who} href={c.href} className="card group transition hover:border-brand">
              <p className="eyebrow">For</p>
              <h3 className="mt-2 text-xl font-semibold text-deep-forest">{c.who}</h3>
              <p className="mt-2 text-sm text-muted">{c.get}</p>
              <p className="mt-4 text-sm font-semibold text-brand group-hover:underline">Learn more →</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
