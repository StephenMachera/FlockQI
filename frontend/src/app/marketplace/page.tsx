import type { Metadata } from "next";
import MediaFrame from "@/components/MediaFrame";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import SplitMedia from "@/components/SplitMedia";
import { media, poultryGallery } from "@/lib/media";
import Marketplace from "./Marketplace";
import ProviderForm from "./ProviderForm";

export const metadata: Metadata = { title: "Vet marketplace" };

export default function MarketplacePage() {
  return (
    <>
      <PageHero
        eyebrow="Vet marketplace"
        title="Find a vet or agrovet near your farm."
        text="Contact poultry vets to confirm a suggestion, and find local agrovets that stock vaccines, treatments and supplements."
      />

      <SplitMedia
        tone="white"
        eyebrow="When an alert fires"
        title="Confirm with a vet. Restock nearby."
        text="FlockIQ suggestions stay possible conditions only. Use the marketplace to reach a poultry vet and a local agrovet quickly."
        src={media.vetFarmVisit}
        alt="Veterinarian visiting a poultry farm"
        label="Vet support near the farm"
        priority
      />

      <Marketplace />

      <MediaGallery
        tone="mint"
        eyebrow="Farms we serve"
        title="Poultry houses with chickens, ducks and more."
        text="Listings help farmers who keep common poultry types under one roof."
        items={poultryGallery}
      />

      <section id="join" className="bg-white section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-5">
            <div>
              <p className="eyebrow">For vets and agrovets</p>
              <h2 className="mt-3 text-2xl font-bold text-deep-forest sm:text-3xl">List your practice or shop on FlockIQ</h2>
              <p className="mt-4 text-sm text-muted sm:text-base">
                Reach poultry farmers who need help quickly. Vets confirm or correct suggestions and get easier access to farmers.
                Agrovets list the products they provide and get new customers close by.
              </p>
              <p className="mt-4 text-sm text-muted">
                Applications are reviewed by the FlockIQ team before listings go live.
              </p>
            </div>
            <MediaFrame
              src={media.farmerPhoneAlert}
              alt="Farmer receiving a flock health alert on a phone"
              label="Farmers reach you from an alert"
              aspect="photo"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <ProviderForm />
        </div>
      </section>
    </>
  );
}
