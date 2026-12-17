export default function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="border-b border-deep-forest/10 bg-mint-soft/60">
      <div className="container-page py-10 sm:py-16 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[1.85rem] font-bold leading-tight tracking-tight text-deep-forest sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}
