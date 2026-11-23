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
      style={{ textDecoration: "none" }}
    >
      {/* Official Logo Image */}
      <img
        src="/media/images/logo-srmcem-reskilll.jpg"
        alt="Reskilll Student Chapter · SRMCEM Lucknow"
        loading="eager"
        draggable={false}
        className="select-none object-contain"
        style={{
          height: compact ? "30px" : "34px",
          width: "auto",
          maxWidth: compact ? "170px" : "210px",
          filter: isDark && !light
            ? "brightness(1.15) contrast(1.1)"
            : "none",
          borderRadius: "2px",
        }}
      />
    </Link>
  );
};
