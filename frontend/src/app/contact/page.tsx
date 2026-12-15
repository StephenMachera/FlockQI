import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your flock."
        text="Farmers, vets, agrovets and partners: tell us about yourself and we'll get back to you. We're looking for pilot farms now."
      />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Join the pilot</h2>
            <p className="mt-2 text-sm text-muted">
              We&apos;re starting with zero-grazing poultry farms of 200 or more birds. Tell us your flock size and location.
            </p>
          </div>
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Vets and agrovets</h2>
            <p className="mt-2 text-sm text-muted">
              Want to be listed in the marketplace? Use the{" "}
              <Link href="/marketplace#join" className="font-semibold text-brand underline">provider sign-up form</Link>.
            </p>
          </div>
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Where we are</h2>
            <p className="mt-2 text-sm text-muted">Nairobi, Kenya</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
