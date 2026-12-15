import Link from "next/link";

export default function CtaBand({
  title = "Catch sickness before the first loss.",
  text = "Join the FlockIQ pilot and get early warnings, clear next steps and quick access to vets and agrovets near you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-page py-16">
      <div className="flex flex-col items-start gap-6 rounded-3xl bg-deep-forest p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold italic text-mint sm:text-3xl">{title}</h2>
          <p className="mt-3 text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-mint">
            Join the pilot
          </Link>
          <Link
            href="/marketplace"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Find a vet
          </Link>
        </div>
      </div>
    </section>
  );
}
