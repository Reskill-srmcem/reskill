import { Link } from "react-router-dom";
import { useTheme } from "@/lib/theme";

export const Wordmark = ({ light }: { light?: boolean }) => {
  const { theme } = useTheme();
  const isDark = light || theme === "dark";
  return (
    <Link
      to="/"
      aria-label="Reskilll home"
      className="flex items-center gap-2.5 no-underline"
      style={{ textDecoration: "none" }}
    >
      {/* Logomark: stylized R */}
      <svg
        viewBox="0 0 32 32"
        className="size-[30px] shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" fill="var(--accent)" />
        <path
          d="M9 24V8h9a5 5 0 010 10H9m8 0l7 6"
          stroke={isDark ? "#101114" : "#F4F2EC"}
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 800,
          fontSize: "15px",
          letterSpacing: "-0.01em",
          lineHeight: 1,
          color: isDark ? "var(--fg)" : "var(--fg)",
        }}
      >
        Reskilll
      </span>
    </Link>
  );
};
