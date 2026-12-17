import type { Metadata } from "next";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import { media, systemGallery } from "@/lib/media";
import DemoForm from "./DemoForm";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Request a short FlockIQ demo. We reply within two working days.",
};

export default function BookDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a demo"
        title="See FlockIQ in a short call."
        text="Tell us a bit about your farm or organisation. We reply within two working days."
      />

      <section className="container-page grid gap-6 py-8 sm:gap-8 sm:py-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <MediaFrame
            src={media.flockTrackingBoxes}
            alt="Camera feed with tracking boxes on poultry"
            label="We walk through tracking, alerts and support"
            aspect="photo"
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div className="card space-y-3 text-sm text-muted">
            <h2 className="text-lg font-semibold text-deep-forest">What happens next</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>You send this form.</li>
              <li>We email you within two working days.</li>
              <li>We walk through monitoring, alerts and vet/agrovet support.</li>
            </ol>
          </div>
          <MediaFrame
            src={media.vetFarmVisit}
            alt="Vet visiting a poultry farm"
            label="Including how vets fit in"
            aspect="photo"
            className="hidden sm:block"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
        <DemoForm />
      </section>

      <MediaGallery
        tone="mint"
        eyebrow="What we show"
        title="Cameras, AI scan, phone alerts and vet support."
        items={systemGallery}
      />
    </>
  );
}
