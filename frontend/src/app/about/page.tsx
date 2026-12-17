import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import SplitMedia from "@/components/SplitMedia";
import { media, poultryGallery, systemGallery, trackingGallery } from "@/lib/media";

export const metadata: Metadata = { title: "About us" };

const roadmap = [
  { stage: "1. Monitoring", text: "Behaviour tracking, bird classification, droppings photos, alerts to the farmer's phone.", status: "Building now" },
  { stage: "2. Advice", text: "Possible conditions and what the farmer should do next.", status: "Next" },
  { stage: "3. Vet and agrovet access", text: "A way to contact a vet and a directory of nearby agrovets.", status: "MVP preview live" },
  { stage: "4. Drug listing", text: "Agrovets list drugs and farmers order, once regulations are confirmed.", status: "Later" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Born from a real loss on a real farm."
        text="We are building FlockIQ so no farmer has to find out about sickness at the first death."
      />

      <section className="container-page grid items-center gap-8 py-10 sm:gap-10 sm:py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">125 chickens. 105 lost. A cure that came too late.</h2>
          <div className="mt-4 space-y-4 text-sm text-muted sm:text-base">
            <p>
              Our founder, Stephen, kept 125 chickens and lost about 105 of them. A cure existed, but he realised too late. He checked
              the flock once or twice a day and still only noticed at the first death. That flock would have sold for about KES 150,000.
            </p>
            <p>
              The project began under the working name <em>Jicho</em>, Swahili for &ldquo;eye&rdquo;. Today it&apos;s FlockIQ: an
              AI-powered eye on your flock, day and night, connected to the vets and agrovets who can help.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-deep-forest/10 bg-white shadow-sm sm:rounded-[2rem]">
          <Image
            src={media.unsplashChickens}
            alt="Chickens on a farm"
            width={1600}
            height={1067}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 560px"
            priority
          />
          <div className="p-4 sm:p-5">
            <Image
              src={media.flockiqLogo}
              alt="FlockIQ: Smarter Flocks. Healthier Futures."
              width={865}
              height={260}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <SplitMedia
        tone="white"
        reverse
        eyebrow="What we build"
        title="An eye on the house — for every common poultry type."
        text="Cameras watch the flock while farmers keep working. We start with zero-grazing poultry houses and expand carefully."
        src={media.farmerCameraMonitor}
        alt="Farmer monitoring birds with phone and cameras"
        label="Monitoring on the farm"
      />

      <MediaGallery
        tone="mint"
        eyebrow="Poultry"
        title="Chickens, ducks, turkeys, guinea fowl."
        text="FlockIQ is a poultry platform. Species visuals remind us the product is wider than broilers alone."
        items={poultryGallery}
      />

      <section className="bg-white section-pad">
        <div className="container-page grid gap-4 sm:gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-off-white p-5 sm:p-6">
            <h3 className="eyebrow">Mission</h3>
            <p className="mt-3 text-sm text-deep-forest sm:text-base">
              Help farmers detect early signs of illness, understand flock health and access expert support.
            </p>
          </div>
          <div className="rounded-2xl bg-off-white p-5 sm:p-6">
            <h3 className="eyebrow">Where we start</h3>
            <p className="mt-3 text-sm text-deep-forest sm:text-base">
              Zero-grazing poultry farms in Kenya, with similar conditions in Uganda, Tanzania, Nigeria and Ethiopia.
            </p>
          </div>
          <div className="rounded-2xl bg-off-white p-5 sm:p-6">
            <h3 className="eyebrow">Long-term vision</h3>
            <p className="mt-3 text-sm text-deep-forest sm:text-base">Livestock health in general, built in phases, with poultry as phase one.</p>
          </div>
        </div>
      </section>

      <MediaGallery
        tone="white"
        eyebrow="Tracking"
        title="Camera feeds with detection boxes on every bird."
        text="The product vision is CCTV-style tracking — boxes and labels on poultry, not only still photos of the flock."
        items={trackingGallery}
      />

      <MediaGallery
        eyebrow="The stack"
        title="From cameras to vet visits."
        items={systemGallery}
      />

      <section className="container-page section-pad">
        <p className="eyebrow">Roadmap</p>
        <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">Built in stages</h2>
        <p className="mt-2 text-sm text-muted sm:text-base">Each stage works before the next begins.</p>
        <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
          {roadmap.map((r) => (
            <li key={r.stage} className="card flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold text-deep-forest">{r.stage}</h3>
                <p className="text-sm text-muted">{r.text}</p>
              </div>
              <span className="w-fit shrink-0 rounded-full bg-mint-soft px-3 py-1 text-xs font-semibold text-forest">{r.status}</span>
            </li>
          ))}
        </ol>
      </section>

      <SplitMedia
        tone="white"
        eyebrow="Support network"
        title="Vets close to the farm when you need confirmation."
        text="Suggestions stay possible conditions only. A vet confirms before treatment."
        src={media.vetFarmVisit}
        alt="Veterinarian visiting a poultry farm"
        label="Vet on the farm"
      />

      <section className="section-pad">
        <div className="container-page">
          <p className="eyebrow">Our values</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Honest advice", "Possible conditions, never a false diagnosis. A vet confirms."],
              ["Farmer first", "Mobile first, no technical knowledge needed."],
              ["Local network", "Vets and agrovets close to the farm."],
              ["Always learning", "Every confirmed case makes FlockIQ smarter."],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="font-semibold text-deep-forest">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want to pilot FlockIQ on your farm?" />
    </>
  );
}
