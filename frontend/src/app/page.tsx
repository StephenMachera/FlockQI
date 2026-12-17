import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import SplitMedia from "@/components/SplitMedia";
import {
  BellIcon,
  BrainIcon,
  CameraIcon,
  ChartIcon,
  HandshakeIcon,
  LeafIcon,
  PhotoIcon,
  ShieldIcon,
  StethoscopeIcon,
  StoreIcon,
} from "@/components/Icons";
import { media, poultryGallery, systemGallery, trackingGallery } from "@/lib/media";

const pillars = [
  { icon: CameraIcon, title: "Monitor", text: "Cameras watch the poultry house day and night, so you don't have to." },
  { icon: ChartIcon, title: "Detect", text: "AI flags unusual behaviour, posture, feathers and droppings early." },
  { icon: ShieldIcon, title: "Protect", text: "Clear next steps for every alert, so it's never just an alarm." },
  { icon: HandshakeIcon, title: "Support", text: "Reach a vet or a nearby agrovet straight from the app." },
];

const steps = [
  { title: "Watch", text: "Cameras and droppings photos feed the cloud, day and night." },
  { title: "Alert", text: "Unusual behaviour or images trigger a warning on your phone." },
  { title: "Act", text: "Possible conditions, next steps, and a path to vets or agrovets." },
];

const featureCards = [
  { icon: CameraIcon, title: "Behaviour tracking" },
  { icon: ChartIcon, title: "Bird classification" },
  { icon: PhotoIcon, title: "Droppings photos" },
  { icon: BrainIcon, title: "Disease suggestions" },
  { icon: StethoscopeIcon, title: "Vet access" },
  { icon: StoreIcon, title: "Agrovet network" },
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
        <div className="absolute inset-0 -z-10">
          <Image
            src={media.heroPoultryHouse}
            alt=""
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-off-white via-off-white/90 to-off-white" />
        </div>

        <div className="container-page grid items-center gap-8 py-10 sm:gap-12 sm:py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">AI poultry health monitoring</p>
            <h1 className="mt-3 text-[2rem] font-bold leading-[1.15] tracking-tight text-deep-forest sm:mt-4 sm:text-5xl md:text-6xl">
              Spot flock sickness
              <br />
              <span className="italic text-brand">before it spreads.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
              FlockIQ watches your poultry with cameras and AI, warns you on your phone, and connects you to vets and
              agrovets.
            </p>
            <div className="stack-cta">
              <Link href="/book-demo" className="btn-primary">
                Book a demo
              </Link>
              <Link href="/signup" className="btn-secondary">
                Join the list
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-mint/40 blur-2xl sm:-inset-6 sm:rounded-[2.5rem]" aria-hidden />
            <div className="overflow-hidden rounded-2xl border border-deep-forest/10 bg-white shadow-sm sm:rounded-[2rem]">
              <Image
                src={media.farmerPhoneAlert}
                alt="Farmer checking a flock health alert on a phone"
                width={1200}
                height={900}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
              />
              <div className="bg-deep-forest p-5 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-mint">
                    <BellIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Alert · House A · 06:42</p>
                    <p className="text-xs text-white/70">Unusual huddling and reduced movement in 12 birds</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-white/50">
                  Example alert. Suggestions are possible conditions — confirm with a vet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-8 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-soft text-forest sm:h-12 sm:w-12">
                <Icon />
              </span>
              <h2 className="mt-3 text-base font-semibold text-deep-forest sm:mt-4 sm:text-lg">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <MediaGallery
        tone="white"
        eyebrow="The system"
        title="Cameras, AI scan, alerts and vet support."
        text="FlockIQ is built around continuous house cameras and on-phone guidance — not guesswork once birds start dying."
        items={systemGallery}
      />

      <section className="section-pad">
        <div className="container-page">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">Watch. Alert. Act.</h2>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl bg-white p-4 sm:p-6">
                <p className="text-sm font-semibold text-brand">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-deep-forest sm:text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
            <MediaFrame
              src={media.poultryTrackingHud}
              alt="CCTV-style AI tracking boxes around chickens"
              label="Live bird tracking"
              aspect="video"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <MediaFrame
              src={media.flockTrackingBoxes}
              alt="Detection boxes on a mixed poultry flock camera feed"
              label="Multi-bird detection"
              aspect="video"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <MediaGallery
        tone="white"
        eyebrow="Computer vision"
        title="Tracking every bird in the camera feed."
        text="Like traffic cameras that box vehicles — FlockIQ draws detections on poultry so unusual movement and posture stand out."
        items={trackingGallery}
      />

      <MediaGallery
        tone="mint"
        eyebrow="Poultry types"
        title="Not only chickens — ducks, turkeys and more."
        text="Zero-grazing houses often mix species. FlockIQ is built for poultry health monitoring across common flock types."
        items={poultryGallery}
      />

      <section className="container-page section-pad">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <p className="eyebrow">Product</p>
            <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">What FlockIQ includes</h2>
          </div>
          <Link href="/features" className="text-sm font-semibold text-brand hover:underline">
            See all features →
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {featureCards.map(({ icon: Icon, title }) => (
            <div key={title} className="card flex items-center gap-3 sm:gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-deep-forest text-mint sm:h-11 sm:w-11">
                <Icon />
              </span>
              <p className="text-sm font-semibold text-deep-forest sm:text-base">{title}</p>
            </div>
          ))}
        </div>
      </section>

      <SplitMedia
        tone="white"
        eyebrow="The problem"
        title="Sickness is noticed too late, often only at the first death."
        text="A farmer with 200 or more birds and other work cannot watch every bird all day. FlockIQ started from a real loss: 105 of 125 chickens died. A cure existed, but the signs were noticed too late."
        src={media.flockCloseup}
        alt="Healthy chickens in a poultry house"
        label="Early signs are easy to miss by eye alone"
      >
        <dl className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-off-white p-4 sm:p-5">
              <dt className="text-xs leading-snug text-muted">{s.label}</dt>
              <dd className="mt-1 text-xl font-bold text-forest sm:text-2xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </SplitMedia>

      <SplitMedia
        reverse
        eyebrow="On the farm"
        title="Cameras in the house. Guidance on your phone."
        text="Install cameras once. FlockIQ watches behaviour and images in the cloud, then pushes a clear next step when something looks wrong."
        src={media.farmerCameraMonitor}
        alt="Farmer monitoring poultry with phone and house cameras"
        label="Farmer + camera monitoring"
      />

      <section className="container-page section-pad">
        <p className="eyebrow">Who it is for</p>
        <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">Farmers, vets and agrovets</h2>
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-3">
          {[
            { who: "Poultry farmers", get: "Early warning, a likely cause and a clear next step.", href: "/features" },
            { who: "Vets", get: "Easier access to farmers who need advice, and cases to confirm.", href: "/marketplace" },
            { who: "Local agrovets", get: "New customers who need drugs quickly, close by.", href: "/marketplace" },
          ].map((c) => (
            <Link key={c.who} href={c.href} className="card group transition hover:border-brand">
              <p className="eyebrow">For</p>
              <h3 className="mt-2 text-lg font-semibold text-deep-forest sm:text-xl">{c.who}</h3>
              <p className="mt-2 text-sm text-muted">{c.get}</p>
              <p className="mt-4 text-sm font-semibold text-brand group-hover:underline">Learn more →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-mint-soft/60 section-pad">
        <div className="container-page grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
          <div>
            <p className="eyebrow">Join the list</p>
            <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">Stay close as we build the pilot.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Sign up with your role — farmer, agrovet, veterinarian, partner — and we&apos;ll email updates.
            </p>
            <div className="stack-cta">
              <Link href="/signup" className="btn-primary">
                Join the list
              </Link>
              <Link href="/book-demo" className="btn-secondary">
                Book a demo
              </Link>
            </div>
          </div>
          <div className="card flex items-start gap-3">
            <LeafIcon />
            <p className="text-sm leading-relaxed text-muted">
              Honest status: FlockIQ is still being built. Features are tagged In development or Coming soon — we do not
              claim something is live unless it works.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
