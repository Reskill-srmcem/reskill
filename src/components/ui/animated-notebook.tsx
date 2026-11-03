import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface NotebookPage {
  title: string;
  category: string;
  timestamp: string;
  lines: string[];
  notes: string[];
  tag: string;
}

const notebookPages: NotebookPage[] = [
  {
    title: "Lab 01: Environment Isolation",
    category: "Security Workshops",
    timestamp: "Session 01 · 14:00 UTC",
    lines: [
      "init_sandbox --isolate --net=tap0",
      "export AUDIT_LOG=/var/log/session.log",
      "verify_containment: STATUS_OK",
      "bind --protocol=local 127.0.0.1:8443",
    ],
    notes: [
      "Rule #1: Authorized scopes only",
      "Keep raw PCAP for peer review",
    ],
    tag: "HANDS-ON",
  },
  {
    title: "Lab 02: Network Packet Dissection",
    category: "Network Inspection",
    timestamp: "Session 02 · 16:30 UTC",
    lines: [
      "tcpdump -i tap0 -nnvv -s 1500",
      "SYN/ACK handshake inspection verified",
      "payload entropy: 7.82 bits/byte",
      "alert: non-standard TLS extension",
    ],
    notes: [
      "Notice asymmetric flow on port 443",
      "Flag candidate identified in packet #42",
    ],
    tag: "PACKET ANALYSIS",
  },
  {
    title: "Lab 03: Exploit Containment & Defense",
    category: "Defensive Engineering",
    timestamp: "Session 03 · 19:00 UTC",
    lines: [
      "apply_patch --cve=2026-X114 --verify",
      "stack_canary: ENABLED [ASLR Active]",
      "seccomp_filter: STRICT_MODE",
      "containment confirmation: PASS",
    ],
    notes: [
      "Defense-in-depth beats perimeter gates",
      "Document lessons in team sprint repo",
    ],
    tag: "DEFENSE",
  },
];

export function AnimatedNotebook({ className }: { className?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [currentPage, setCurrentPage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Subtle automatic page progression if not hovered and motion allowed
  useEffect(() => {
    if (reducedMotion || isHovered) return;
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % notebookPages.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [reducedMotion, isHovered]);

  const page = notebookPages[currentPage];

  return (
    <div
      className={cn("group/notebook relative select-none", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer Notebook Casing */}
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border p-6 transition-colors duration-300 md:p-8",
          isDark
            ? "border-[#353842] bg-[#16181D] shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
            : "border-[#D8D4CA] bg-[#FAF8F5] shadow-[0_12px_36px_rgba(23,23,23,0.06)]"
        )}
      >
        {/* Subtle grid paper pattern background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(${isDark ? "#FFFFFF" : "#171717"} 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />

        {/* Notebook Wire Spine / Binding on the left */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-3 flex flex-col justify-around py-4 opacity-50"
          aria-hidden="true"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-2 w-4 rounded-full border",
                isDark ? "border-[#4A4D57] bg-[#22252B]" : "border-[#C5C0B3] bg-[#E9E6DE]"
              )}
            />
          ))}
        </div>

        {/* Notebook Header */}
        <div className="ml-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
             style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 rounded-full animate-pulse"
              style={{ background: "var(--accent)" }}
            />
            <span className="mono text-xs font-semibold tracking-wider text-[var(--muted-fg)] uppercase">
              {page.category}
            </span>
          </div>
          <span className="mono text-[11px] text-[var(--muted-fg)] opacity-80">
            {page.timestamp}
          </span>
        </div>

        {/* Page Content Animation */}
        <div className="ml-5 min-h-[200px] pt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="flex items-baseline justify-between">
                <h4
                  className="font-serif text-2xl font-normal md:text-3xl"
                  style={{ color: "var(--fg)" }}
                >
                  {page.title}
                </h4>
                <span
                  className="rounded border px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase"
                  style={{
                    borderColor: "var(--accent)",
                    color: "var(--accent)",
                    background: "transparent",
                  }}
                >
                  {page.tag}
                </span>
              </div>

              {/* Terminal / Code Log Lines */}
              <div
                className={cn(
                  "mt-4 rounded border p-3.5 font-mono text-xs leading-relaxed transition-colors",
                  isDark
                    ? "border-[#2A2D35] bg-[#0E1013] text-[#A5A7B0]"
                    : "border-[#E5E1D8] bg-[#F1EFEA] text-[#47453F]"
                )}
              >
                {page.lines.map((line, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="select-none opacity-40">$</span>
                    <span
                      style={{
                        color: idx === page.lines.length - 1 ? "var(--accent)" : undefined,
                      }}
                    >
                      {line}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hand-drawn Note Annotations */}
              <div className="mt-4 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-6">
                {page.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs italic"
                    style={{ color: isDark ? "#D6FF65" : "var(--accent)" }}
                  >
                    <span className="font-mono text-xs opacity-70">✎</span>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Notebook Page Navigation Tabs */}
        <div
          className="ml-5 mt-6 flex items-center justify-between border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-2">
            {notebookPages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentPage(idx)}
                aria-label={`Go to page ${idx + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  currentPage === idx
                    ? "w-8 bg-[var(--accent)]"
                    : "w-2 bg-[var(--border)] hover:bg-[var(--muted-fg)]"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => (prev - 1 + notebookPages.length) % notebookPages.length)}
              aria-label="Previous notebook page"
              className="rounded p-1 text-xs mono text-[var(--muted-fg)] hover:text-[var(--fg)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              ← PREV
            </button>
            <span className="mono text-xs text-[var(--muted-fg)] opacity-50">/</span>
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => (prev + 1) % notebookPages.length)}
              aria-label="Next notebook page"
              className="rounded p-1 text-xs mono text-[var(--muted-fg)] hover:text-[var(--fg)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

