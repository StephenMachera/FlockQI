import Link from "next/link";

export default function CtaBand({
  title = "Catch sickness before the first loss.",
  text = "Join the FlockIQ pilot and get early warnings, clear next steps and quick access to vets and agrovets near you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-page section-pad">
      <div className="flex flex-col gap-6 rounded-3xl bg-deep-forest p-6 text-white sm:p-10 md:flex-row md:items-center md:justify-between md:gap-8 md:p-12">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold italic leading-snug text-mint sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link href="/book-demo" className="btn-mint">
            Book a demo
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto sm:min-h-11"
          >
            Join the list
          </Link>
        </div>
      </div>
    </section>
  );
}
