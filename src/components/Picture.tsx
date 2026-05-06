import { srcSet, fallback } from "@/lib/images";

type PictureProps = {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  loading?: "lazy" | "eager";
  priority?: boolean;
  aspect?: string; // e.g. "aspect-[4/3]" tailwind utility
};

export function Picture({
  name,
  alt,
  className = "",
  imgClassName = "h-full w-full object-cover",
  sizes = "(min-width: 1280px) 1200px, (min-width: 768px) 90vw, 100vw",
  loading,
  priority = false,
  aspect,
}: PictureProps) {
  return (
    <div className={`relative overflow-hidden bg-cream-200 ${aspect ?? ""} ${className}`}>
      <img
        src={fallback(name)}
        srcSet={srcSet(name)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : loading ?? "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={imgClassName}
      />
    </div>
  );
}
