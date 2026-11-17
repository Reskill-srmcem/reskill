import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { VideoLightbox } from "./video-lightbox";
import { cn } from "@/lib/utils";

interface InteractiveVideoCardProps {
  src: string;
  poster?: string;
  title?: string;
  description?: string;
  aspectRatio?: string;
  className?: string;
}

export function InteractiveVideoCard({
  src,
  poster,
  title,
  description,
  aspectRatio = "aspect-video",
  className,
}: InteractiveVideoCardProps) {
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <>
      <div
        ref={cardRef}
        className={cn("group relative cursor-pointer overflow-hidden", aspectRatio, className)}
        style={{ background: "var(--surface-muted)" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } }}
        role="button"
        tabIndex={0}
        aria-label={title ? `Play video: ${title}` : "Play video"}
      >
        {/* Poster / placeholder */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotateX: tilt.y, rotateY: tilt.x }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {poster ? (
            <img
              src={poster}
              alt={title ?? "Video thumbnail"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background: "var(--surface-muted)",
                backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
              }}
            />
          )}

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}
          />
        </motion.div>

        {/* Play indicator */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          whileHover={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="flex size-16 items-center justify-center rounded-full backdrop-blur-sm"
            style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.4)" }}
          >
            <svg viewBox="0 0 24 24" className="size-7 translate-x-0.5 fill-white" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </motion.div>

        {/* Title / description */}
        {(title || description) && (
          <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {title && (
              <p className="font-semibold leading-tight text-white" style={{ fontSize: "15px" }}>{title}</p>
            )}
            {description && (
              <p className="mt-1 text-xs text-white/70">{description}</p>
            )}
          </div>
        )}
      </div>

      <VideoLightbox src={src} poster={poster} title={title} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
