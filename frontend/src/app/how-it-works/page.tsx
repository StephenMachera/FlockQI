import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import SplitMedia from "@/components/SplitMedia";
import { media, poultryGallery, systemGallery, trackingGallery } from "@/lib/media";

export const metadata: Metadata = { title: "How it works" };

const faq = [
  {
    q: "Do I need technical knowledge?",
    a: "No. FlockIQ is mobile first. You install cameras, use the app, and can send droppings photos from your phone.",
  },
  {
    q: "Which farms first?",
    a: "Zero-grazing poultry farms — birds housed under one roof — starting in Kenya.",
  },
  {
    q: "Is a disease suggestion a diagnosis?",
    a: "No. Suggestions are possible conditions only. Always confirm with a vet before treating.",
  },
  {
    q: "How do I get alerts?",
    a: "In the farmer app as the main screen, plus SMS and WhatsApp for extra reach.",
  },
];

const steps = [
  {
    n: "01",
    title: "Install the cameras",
    text: "Cameras go up in the poultry house. Equipment for one farm is estimated at no more than KES 30,000.",
  },
  {
    n: "02",
    title: "FlockIQ watches, day and night",
    text: "Video streams to the cloud. Behaviour tracking and image analysis of birds run together, all the time.",
  },
  {
    n: "03",
    title: "Send droppings photos",
    text: "Take or send photos of droppings from your phone. They are checked for signs of illness.",
  },
  {
    n: "04",
    title: "Get an alert with advice",
    text: "When something looks wrong, you get an alert in the app and by SMS or WhatsApp, with possible conditions and what to do next.",
  },
  {
    n: "05",
    title: "Reach a vet or agrovet",
    text: "Contact a vet to confirm, and find a nearby agrovet that stocks what you need.",
  },
  {
    n: "06",
    title: "The system learns",
    text: "Cases confirmed by farmers and vets feed back into FlockIQ, so suggestions get better over time.",
  },
];

const flow = [
  { heading: "What FlockIQ sees", items: ["Cameras in the poultry house", "Droppings photos (taken or sent by farmer)"] },
  { heading: "What FlockIQ does", items: ["Behaviour tracking", "Image analysis (birds and droppings)", "Advice: possible conditions and next steps"], highlight: true },
  { heading: "Who gets the result", items: ["Farmer app (main screen)", "SMS and WhatsApp alerts", "Vets and local agrovets"] },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From camera to clear next step."
        text="Cameras and droppings photos feed the cloud. When something looks wrong, FlockIQ tells you what it might be, what to do, and who can help."
      />

      <section className="container-page section-pad">
        <MediaFrame
          src={media.poultryTrackingHud}
          alt="Poultry house camera feed with AI tracking boxes on birds"
          label="Cameras track birds day and night"
          aspect="video"
          priority
          sizes="100vw"
          className="mb-6 sm:mb-10"
        />
        <ol className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="card">
              <span className="text-3xl font-bold text-brand">{s.n}</span>
              <h2 className="mt-3 text-lg font-semibold text-deep-forest">{s.title}</h2>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <SplitMedia
        tone="white"
        eyebrow="Install once"
        title="What a farmer needs"
        text="Cameras in the poultry house (about ≤ KES 30,000 estimated per farm), a phone for the app and alerts, and optional droppings photos. No complex on-farm computers — processing runs in the cloud."
        src={media.cameraCloseup}
        alt="Close-up of a poultry house monitoring camera"
        label="Simple camera install"
      />

      <MediaGallery
        tone="mint"
        eyebrow="See the stack"
        title="Camera → AI scan → phone → vet."
        items={systemGallery}
      />

      <SplitMedia
        reverse
        eyebrow="AI view"
        title="Tracking boxes on the live camera feed."
        text="Unusual movement, posture and appearance are flagged early, then routed to a clear next step on your phone."
        src={media.birdIdTracking}
        alt="Close camera view with Bird ID tracking boxes"
        label="Bird ID tracking"
      />

      <MediaGallery
        tone="white"
        eyebrow="Tracking"
        title="See detections the way the model sees them."
        text="Neon boxes and labels on each bird — the same style as vehicle tracking cameras, applied to poultry."
        items={trackingGallery}
      />

      <MediaGallery
        tone="mint"
        eyebrow="Poultry"
        title="Works across common flock types."
        text="Chickens first in many houses — also ducks, turkeys and guinea fowl where farms keep mixed poultry."
        items={poultryGallery}
      />

      <section className="bg-white py-16">
        <div className="container-page">
          <p className="eyebrow">The system</p>
          <h2 className="mt-3 text-3xl font-bold text-deep-forest">Inputs, cloud processing, results</h2>
          <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            {flow.map((col, i) => (
              <div key={col.heading} className="contents">
                <div
                  className={`rounded-2xl p-6 ${
                    col.highlight ? "bg-deep-forest text-white" : "border border-deep-forest/10 bg-off-white"
                  }`}
                >
                  <h3 className={`text-xs font-semibold uppercase tracking-widest ${col.highlight ? "text-mint" : "text-muted"}`}>
                    {col.heading}
                  </h3>
                  {col.highlight && <p className="mt-1 text-sm text-white/70">Cloud processing: behaviour and images run together</p>}
                  <ul className="mt-4 space-y-3">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-xl px-4 py-3 text-sm ${
                          col.highlight ? "bg-white/10" : "bg-white text-deep-forest shadow-sm"
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < flow.length - 1 && (
                  <div className="flex items-center justify-center text-2xl text-brand" aria-hidden>
                    <span className="rotate-90 lg:rotate-0">→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl bg-mint-soft px-4 py-3 text-sm text-forest">
            Cases confirmed by farmers and vets flow back into the cloud, so the system keeps learning.
          </p>
        </div>
      </section>

      <section className="container-page section-pad">
        <div className="card border-l-4 border-l-brand">
          <h2 className="text-lg font-semibold text-deep-forest">A note on disease suggestions</h2>
          <p className="mt-2 text-sm text-muted">
            FlockIQ suggests <strong>possible</strong> conditions based on what it sees. It is not a final diagnosis. A wrong answer
            about a flock can be costly, so we always ask you to confirm with a vet before treating.
          </p>
        </div>
      </section>

      <SplitMedia
        tone="mint"
        eyebrow="After the alert"
        title="A vet can confirm before you treat."
        text="When something looks wrong, FlockIQ points you to possible conditions and local support — never a final diagnosis on its own."
        src={media.vetFarmVisit}
        alt="Veterinarian assessing poultry on a farm"
        label="Confirm with a vet"
      />

      <section className="bg-white section-pad">
        <div className="container-page">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">Common questions</h2>
          <div className="mt-6 space-y-3 sm:mt-8">
            {faq.map((item) => (
              <details key={item.q} className="rounded-2xl border border-deep-forest/10 bg-off-white px-4 py-3.5 sm:px-5 sm:py-4">
                <summary className="cursor-pointer font-semibold text-deep-forest">{item.q}</summary>
                <p className="mt-2 text-sm text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
