import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  label?: string;
  aspect?: "video" | "photo" | "portrait";
};

const aspectClass = {
  video: "aspect-[16/10] sm:aspect-[16/9]",
  photo: "aspect-[4/3]",
  portrait: "aspect-[3/4] sm:aspect-[4/5]",
} as const;

export default function MediaFrame({
  src,
  alt,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  imageClassName = "",
  label,
  aspect = "photo",
}: Props) {
  return (
    <figure className={`overflow-hidden rounded-2xl bg-mint-soft/40 sm:rounded-[1.75rem] ${className}`}>
      <div className={`relative w-full ${aspectClass[aspect]}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${imageClassName}`}
          sizes={sizes}
          priority={priority}
        />
      </div>
      {label ? (
        <figcaption className="border-t border-deep-forest/5 bg-white/80 px-3 py-2 text-xs font-medium text-forest sm:px-4 sm:text-sm">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
