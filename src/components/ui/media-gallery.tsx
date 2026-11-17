import { useState } from "react";
import { motion } from "framer-motion";
import { ImageLightbox } from "./image-lightbox";
import { cn } from "@/lib/utils";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface MediaGalleryProps {
  images: GalleryImage[];
  layout?: "editorial" | "grid";
  className?: string;
}

function GalleryItem({
  image,
  onClick,
  className,
  aspectClass,
}: {
  image: GalleryImage;
  onClick: () => void;
  className?: string;
  aspectClass: string;
}) {
  const [bad, setBad] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn("group relative cursor-pointer overflow-hidden", aspectClass, className)}
      style={{ background: "var(--surface-muted)" }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
      aria-label={image.caption ? `View: ${image.caption}` : image.alt}
    >
      {!bad ? (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setBad(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div
          className="h-full w-full"
          style={{
            backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
          }}
        />
      )}
      {image.caption && (
        <div
          className="absolute inset-x-0 bottom-0 p-3 opacity-0 transition-opacity duration-250 group-hover:opacity-100"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)" }}
        >
          <p className="text-xs font-medium text-white/90">{image.caption}</p>
        </div>
      )}
    </motion.button>
  );
}

/**
 * MediaGallery — editorial or uniform-grid image gallery with lightbox support.
 * Editorial layout features a large lead image, with smaller supporting images.
 */
export function MediaGallery({ images, layout = "editorial", className }: MediaGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const open = (i: number) => { setLightboxIndex(i); setLightboxOpen(true); };

  if (images.length === 0) return null;

  if (layout === "grid") {
    return (
      <>
        <div className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-3", className)}>
          {images.map((img, i) => (
            <GalleryItem key={img.src + i} image={img} onClick={() => open(i)} aspectClass="aspect-[4/3]" />
          ))}
        </div>
        <ImageLightbox images={images} initialIndex={lightboxIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} />
      </>
    );
  }

  // Editorial layout
  const [lead, ...rest] = images;
  return (
    <>
      <div className={cn("grid gap-3", className)}>
        {/* Lead image — full width */}
        <GalleryItem image={lead} onClick={() => open(0)} aspectClass="aspect-[16/9] sm:aspect-[21/9]" />

        {/* Supporting images */}
        {rest.length > 0 && (
          <div className={cn(
            "grid gap-3",
            rest.length === 1 && "grid-cols-1",
            rest.length === 2 && "grid-cols-2",
            rest.length >= 3 && "grid-cols-2 sm:grid-cols-3",
          )}>
            {rest.map((img, i) => (
              <GalleryItem
                key={img.src + i}
                image={img}
                onClick={() => open(i + 1)}
                aspectClass={i === 0 && rest.length >= 3 ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/3]"}
              />
            ))}
          </div>
        )}
      </div>
      <ImageLightbox images={images} initialIndex={lightboxIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} />
    </>
  );
}
