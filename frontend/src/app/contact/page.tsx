import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact us" };

const CONTACT_EMAIL = "peterkelvinkibiru1532@gmail.com";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your flock."
        text="Farmers, vets, agrovets and partners: tell us about yourself and we'll get back to you. We're looking for pilot farms now."
      />
      <section className="container-page grid gap-8 py-10 sm:gap-10 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Join the pilot</h2>
            <p className="mt-2 text-sm text-muted">
              We&apos;re starting with zero-grazing poultry farms of 200 or more birds. Tell us your flock size and location.
            </p>
            <Link href="/signup" className="mt-3 inline-block text-sm font-semibold text-brand underline">
              Or join the email list →
            </Link>
          </div>
          <div className="card space-y-2 text-sm">
            <h2 className="font-semibold text-deep-forest">Reach us directly</h2>
            <p className="text-muted">
              Email:{" "}
              <a className="font-semibold text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="text-muted">WhatsApp number coming soon — email us meanwhile.</p>
            <p className="text-muted">Location: Nairobi, Kenya</p>
          </div>
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Vets and agrovets</h2>
            <p className="mt-2 text-sm text-muted">
              Want to be listed in the marketplace? Use the{" "}
              <Link href="/marketplace#join" className="font-semibold text-brand underline">
                provider sign-up form
              </Link>
              .
            </p>
          </div>
          <div className="card">
            <h2 className="font-semibold text-deep-forest">Book a demo</h2>
            <p className="mt-2 text-sm text-muted">Prefer a short call? We reply within two working days.</p>
            <Link href="/book-demo" className="btn-primary mt-4 inline-flex">
              Book a demo
            </Link>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
