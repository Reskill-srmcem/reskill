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
      <span
        className="inline-flex items-center overflow-hidden rounded-[3px] bg-white px-1.5 py-0.5 shadow-sm"
        style={{
          border: isDark && !light ? "1px solid rgba(255,255,255,0.16)" : "1px solid var(--border)",
        }}
      >
        <img
          src="/media/images/logo-srmcem-reskilll.jpg"
          alt="Reskilll Student Chapter · SRMCEM Lucknow"
          loading="eager"
          draggable={false}
          className="select-none object-cover object-center"
          style={{
            height: compact ? "32px" : "38px",
            width: compact ? "104px" : "126px",
          }}
        />
      </span>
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
      <span
        className="inline-flex items-center overflow-hidden rounded-[4px] bg-white px-2.5 py-1 shadow-md"
        style={{
          border: isDark ? "1px solid rgba(255,255,255,0.16)" : "1px solid var(--border)",
        }}
      >
        <img
          src="/media/images/logo-srmcem-reskilll.jpg"
          alt="Reskilll Student Chapter · SRMCEM Lucknow"
          loading="lazy"
          draggable={false}
          className="select-none object-cover object-center"
          style={{
            height: "clamp(42px, 5vw, 60px)",
            width: "clamp(132px, 16vw, 190px)",
          }}
        />
      </span>
    </Link>
  );
};
