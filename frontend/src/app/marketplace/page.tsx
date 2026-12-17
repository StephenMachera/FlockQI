import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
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
      <Marketplace />
      <section id="join" className="bg-white section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="eyebrow">For vets and agrovets</p>
            <h2 className="mt-3 text-3xl font-bold text-deep-forest">List your practice or shop on FlockIQ</h2>
            <p className="mt-4 text-muted">
              Reach poultry farmers who need help quickly. Vets confirm or correct suggestions and get easier access to farmers.
              Agrovets list the products they provide and get new customers close by.
            </p>
            <p className="mt-4 text-sm text-muted">
              Applications are reviewed by the FlockIQ team before listings go live.
            </p>
          </div>
          <ProviderForm />
        </div>
      </section>
    </>
  );
}
