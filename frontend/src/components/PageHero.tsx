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
      <div className="container-page py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-deep-forest sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>
      </div>
    </section>
  );
}
