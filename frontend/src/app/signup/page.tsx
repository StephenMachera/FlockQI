import type { Metadata } from "next";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import { media, poultryGallery } from "@/lib/media";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Join the list",
  description: "Sign up for FlockIQ updates as a farmer, agrovet, veterinarian, or partner.",
};

export default function SignupPage() {
  return (
    <>
      <PageHero
        eyebrow="Join the list"
        title="Get FlockIQ updates as we build."
        text="Tell us who you are. Farmers can share flock size so we can plan the pilot."
      />

      <section className="container-page grid gap-6 py-8 sm:gap-8 sm:py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <MediaFrame
            src={media.poultryTrackingHud}
            alt="AI tracking boxes around chickens in a camera feed"
            label="AI tracks each bird in view"
            aspect="photo"
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div className="space-y-3 text-sm text-muted">
            <p>
              We collect your name, email and (if you choose) phone so we can send pilot news and product updates.
              We do not sell your details.
            </p>
            <p>
              Prefer a live walkthrough?{" "}
              <a href="/book-demo" className="font-semibold text-brand underline">
                Book a demo
              </a>
              .
            </p>
          </div>
          <MediaFrame
            src={media.turkeysFlock}
            alt="Turkeys in a farm enclosure"
            label="For mixed poultry farms too"
            aspect="photo"
            className="hidden sm:block"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
        <SignupForm />
      </section>

      <MediaGallery
        tone="white"
        eyebrow="Flocks we care about"
        title="Chickens, ducks, turkeys and guinea fowl."
        items={poultryGallery}
      />
    </>
  );
}
