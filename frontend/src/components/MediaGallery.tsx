import MediaFrame from "@/components/MediaFrame";
import type { StaticImageData } from "next/image";

type Item = {
  src: StaticImageData;
  alt: string;
  label?: string;
};

export default function MediaGallery({
  eyebrow,
  title,
  text,
  items,
  tone = "plain",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: readonly Item[];
  tone?: "plain" | "mint" | "white";
}) {
  const sectionBg = tone === "mint" ? "bg-mint-soft/50" : tone === "white" ? "bg-white" : "";

  return (
    <section className={`${sectionBg} section-pad`}>
      <div className="container-page">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="mt-3 max-w-2xl text-2xl font-bold text-deep-forest sm:text-3xl">{title}</h2>
        {text ? <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{text}</p> : null}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-4">
          {items.map((item) => (
            <MediaFrame
              key={item.label || item.alt}
              src={item.src}
              alt={item.alt}
              label={item.label}
              aspect="photo"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
