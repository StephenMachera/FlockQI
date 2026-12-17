import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import SplitMedia from "@/components/SplitMedia";
import {
  BellIcon,
  BrainIcon,
  CameraIcon,
  ChartIcon,
  LeafIcon,
  PhotoIcon,
  StethoscopeIcon,
  StoreIcon,
} from "@/components/Icons";
import { media, poultryGallery, systemGallery, trackingGallery } from "@/lib/media";

export const metadata: Metadata = { title: "Features" };

const features = [
  {
    icon: CameraIcon,
    title: "Behaviour tracking",
    text: "Watches how the birds move and act, and flags what is unusual for this flock: huddling, reduced movement, changes in feeding.",
    status: "In development",
  },
  {
    icon: ChartIcon,
    title: "Bird classification",
    text: "Analyses camera images of the birds (posture, feather condition, movement) and classifies them as normal or unusual.",
    status: "In development",
  },
  {
    icon: PhotoIcon,
    title: "Droppings photos",
    text: "Photos of droppings are taken, or sent in by the farmer, and checked for signs of illness.",
    status: "In development",
  },
  {
    icon: BrainIcon,
    title: "Disease suggestions",
    text: "Suggests possible conditions from what the system sees. Always worded as “possible, confirm with a vet”, never a final diagnosis.",
    status: "Coming soon",
  },
  {
    icon: BellIcon,
    title: "Insights for the farmer",
    text: "Tells you what to do next, so an alert is never just an alarm. Delivered in the app and by SMS or WhatsApp.",
    status: "Coming soon",
  },
  {
    icon: StethoscopeIcon,
    title: "Vets",
    text: "Vets join the platform so farmers can reach them easily, and confirm or correct the system's suggestions.",
    status: "MVP preview",
  },
  {
    icon: StoreIcon,
    title: "Agrovets",
    text: "Local agrovets register and list the drugs they provide, so help is close by when you need it.",
    status: "MVP preview",
  },
  {
    icon: LeafIcon,
    title: "Learning over time",
    text: "Cases confirmed by farmers and vets help the system improve with every flock it watches.",
    status: "Coming soon",
  },
];

const principles = [
  { title: "Always on, in parallel", text: "Behaviour monitoring and image-based detection run at the same time, all the time. Image analysis never waits for a change in behaviour." },
  { title: "Cloud processing", text: "No complex equipment to maintain on the farm. Processing happens in the cloud for reliability." },
  { title: "Mobile first", text: "A dedicated app for live video, camera controls and settings, plus SMS and WhatsApp for extra reach." },
  { title: "No technical knowledge needed", text: "Built for busy farmers. Zero-grazing farms first: poultry housed under one roof." },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything you need to keep your flock healthy."
        text="FlockIQ combines round-the-clock monitoring, AI image analysis and a network of vets and agrovets into one simple app."
      />

      <section className="container-page section-pad">
        <div className="mb-6 grid gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-4">
          <MediaFrame
            src={media.poultryTrackingHud}
            alt="CCTV-style tracking boxes around chickens in a house"
            label="Bird tracking overlay"
            aspect="photo"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <MediaFrame
            src={media.birdIdTracking}
            alt="Close camera view with Bird ID tracking boxes"
            label="Bird IDs on camera"
            aspect="photo"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, status }) => (
            <article key={title} className="card">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-deep-forest text-mint">
                  <Icon />
                </span>
                <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-semibold text-forest">
                  {status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-deep-forest">{title}</h2>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <MediaGallery
        tone="mint"
        eyebrow="Built for real houses"
        title="Cameras and alerts that fit farm life."
        text="From wall cameras to phone guidance and vet follow-up — each piece is designed for busy poultry farms."
        items={systemGallery}
      />

      <SplitMedia
        tone="white"
        eyebrow="Image analysis"
        title="Birds and behaviour, watched together."
        text="Behaviour tracking and image-based detection run at the same time. You get earlier signals without standing in the house all day."
        src={media.flockTrackingBoxes}
        alt="Camera feed with AI bounding boxes on poultry"
        label="Detection boxes on the live feed"
      />

      <MediaGallery
        tone="mint"
        eyebrow="Tracking view"
        title="Bounding boxes on every bird the camera sees."
        text="Same idea as vehicle tracking on a highway camera — boxes and labels on poultry so the system can follow movement and flag change."
        items={trackingGallery}
      />

      <MediaGallery
        eyebrow="Species"
        title="Chickens, ducks, turkeys and guinea fowl."
        text="Many farms keep more than one poultry type. FlockIQ is framed for poultry houses, not chickens alone."
        items={poultryGallery}
      />

      <section className="bg-white section-pad">
        <div className="container-page">
          <p className="eyebrow">Design principles</p>
          <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">How we built it</h2>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="flex gap-4 rounded-2xl bg-off-white p-4 sm:p-6">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-brand" aria-hidden />
                <div>
                  <h3 className="font-semibold text-deep-forest">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
