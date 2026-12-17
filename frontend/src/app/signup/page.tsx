import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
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
      <section className="container-page grid gap-8 py-10 sm:gap-10 sm:py-16 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4 text-sm text-muted">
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
        <SignupForm />
      </section>
    </>
  );
}
