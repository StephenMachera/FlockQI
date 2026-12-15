import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "How it works" };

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

      <section className="container-page py-16">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="card">
              <span className="text-3xl font-bold text-brand">{s.n}</span>
              <h2 className="mt-3 text-lg font-semibold text-deep-forest">{s.title}</h2>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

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

      <section className="container-page py-16">
        <div className="card border-l-4 border-l-brand">
          <h2 className="text-lg font-semibold text-deep-forest">A note on disease suggestions</h2>
          <p className="mt-2 text-sm text-muted">
            FlockIQ suggests <strong>possible</strong> conditions based on what it sees. It is not a final diagnosis. A wrong answer
            about a flock can be costly, so we always ask you to confirm with a vet before treating.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
