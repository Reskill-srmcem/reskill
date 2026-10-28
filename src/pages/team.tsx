import { CTA, PageHead } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { ResponsiveImage } from "@/components/ui/image";
import { CrayonFlag, CrayonShield } from "@/components/ui/handdrawn";
import { team } from "@/data/team";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function TeamPage() {
  usePageMeta(
    "Core Team — Reskilll",
    "Meet the five-person leadership team behind Reskilll."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      <PageHead
        label="The people behind the community"
        a="Five roles."
        b="One community."
        text="Meet the team building the spaces, experiences, and opportunities that help students learn by doing."
      />

      {/* ── TEAM GRID ───────────────────────────────────────────── */}
      <div
        className="grid gap-x-6 gap-y-16 px-[var(--gutter)] pb-24 lg:grid-cols-12"
        style={{ background: "var(--bg)" }}
      >
        {team.map((m, i) => (
          <Reveal
            key={m.role}
            className={cn("group", m.className, i % 2 && "max-lg:ml-[10vw]")}
          >
            <article>
              {/* Image */}
              <ResponsiveImage
                src={m.photo?.src}
                alt={m.photo?.alt ?? `Portrait of ${m.name ?? m.role}`}
                ratio={m.ratio}
                label={m.name?.[0] ?? "?"}
              />

              {/* Meta */}
              <div
                className="mt-4 pt-4"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                {/* Small dark-mode annotation */}
                {isDark && (
                  <div
                    className="pointer-events-none mb-2 opacity-40"
                    aria-hidden="true"
                  >
                    {i === 0 ? (
                      <CrayonShield className="h-8 w-7" />
                    ) : i === 5 ? (
                      <CrayonFlag className="h-8 w-6" />
                    ) : null}
                  </div>
                )}

                <p className="label">{m.role}</p>

                <h2
                  className="mt-1.5"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(32px, 4vw, 58px)",
                    lineHeight: 1.0,
                    letterSpacing: "-0.015em",
                    color: "var(--fg)",
                  }}
                >
                  {m.name ?? (
                    <span
                      style={{
                        color: "var(--muted-fg)",
                        fontStyle: "italic",
                      }}
                    >
                      Name awaiting confirmation
                    </span>
                  )}
                </h2>

                <ul
                  className="mt-3 space-y-1"
                  style={{
                    listStyle: "disc",
                    paddingLeft: "18px",
                    color: "var(--muted-fg)",
                    fontSize: "14px",
                  }}
                >
                  {m.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <CTA title="Join in." />
    </>
  );
}
