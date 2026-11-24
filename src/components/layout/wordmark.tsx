import { Link } from "react-router-dom";
import { useTheme } from "@/lib/theme";

/** Official SRMCEM × Reskilll Student Chapter logo */
export const Wordmark = ({ light, compact }: { light?: boolean; compact?: boolean }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link
      to="/"
      aria-label="Reskilll Student Chapter — Home"
      className="flex items-center no-underline shrink-0"
      style={{ textDecoration: "none", gap: compact ? "10px" : "12px" }}
    >
      {/* Official Logo Image */}
      <img
        src="/media/images/logo-srmcem-reskilll.jpg"
        alt="Reskilll Student Chapter · SRMCEM Lucknow"
        loading="eager"
        draggable={false}
        className="select-none object-contain"
        style={{
          height: compact ? "36px" : "44px",
          width: "auto",
          maxWidth: compact ? "180px" : "260px",
          filter: isDark && !light
            ? "brightness(1.2) contrast(1.05)"
            : "none",
          borderRadius: "2px",
        }}
      />
    </Link>
  );
};

/** Hero variant — large prominent logo for hero sections */
export const WordmarkHero = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link
      to="/"
      aria-label="Reskilll Student Chapter — Home"
      className="flex items-center no-underline shrink-0"
      style={{ textDecoration: "none" }}
    >
      <img
        src="/media/images/logo-srmcem-reskilll.jpg"
        alt="Reskilll Student Chapter · SRMCEM Lucknow"
        loading="eager"
        draggable={false}
        className="select-none object-contain"
        style={{
          height: "clamp(48px, 6vw, 80px)",
          width: "auto",
          maxWidth: "360px",
          filter: isDark
            ? "brightness(1.25) contrast(1.08)"
            : "none",
          borderRadius: "2px",
        }}
      />
    </Link>
  );
};

/** Footer variant — editorial large brand identity */
export const WordmarkFooter = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link
      to="/"
      aria-label="Reskilll Student Chapter — Home"
      className="flex items-center no-underline shrink-0"
      style={{ textDecoration: "none" }}
    >
      <img
        src="/media/images/logo-srmcem-reskilll.jpg"
        alt="Reskilll Student Chapter · SRMCEM Lucknow"
        loading="lazy"
        draggable={false}
        className="select-none object-contain"
        style={{
          height: "clamp(44px, 5.5vw, 72px)",
          width: "auto",
          maxWidth: "320px",
          filter: isDark
            ? "brightness(1.2) contrast(1.05)"
            : "none",
          borderRadius: "2px",
        }}
      />
    </Link>
  );
};
