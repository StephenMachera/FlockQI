import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import MediaFrame from "@/components/MediaFrame";

export default function SplitMedia({
  eyebrow,
  title,
  text,
  src,
  alt,
  label,
  reverse = false,
  children,
  tone = "plain",
  priority = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  src: StaticImageData;
  alt: string;
  label?: string;
  reverse?: boolean;
  children?: ReactNode;
  tone?: "plain" | "white" | "mint";
  priority?: boolean;
}) {
  const sectionBg = tone === "white" ? "bg-white" : tone === "mint" ? "bg-mint-soft/40" : "";

  return (
    <section className={`${sectionBg} section-pad`}>
      <div
        className={`container-page grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="mt-3 text-2xl font-bold leading-snug text-deep-forest sm:text-3xl">{title}</h2>
          {text ? <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{text}</p> : null}
          {children}
        </div>
        <MediaFrame
          src={src}
          alt={alt}
          label={label}
          aspect="photo"
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
