/**
 * Reskilll — Hand-drawn SVG primitives
 * Original crayon-style illustrations for both themes.
 * All decorative SVGs are aria-hidden and pointer-events:none.
 */

const defaults = {
  stroke: "var(--hd-stroke)",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

/* ---------- LIGHT MODE: EDITORIAL ANNOTATIONS ---------- */

/** A loose hand-drawn underline beneath a phrase */
export function HandUnderline({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 12" className={className} style={{ pointerEvents: "none", overflow: "visible" }}>
      <path
        d="M2 8 Q30 4 60 8 Q90 12 120 7 Q150 3 180 8 Q192 10 198 7"
        {...defaults}
        strokeWidth={2.5}
        className="draw-on"
      />
    </svg>
  );
}

/** A loose hand-drawn circle */
export function HandCircle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className={className} style={{ pointerEvents: "none", overflow: "visible" }}>
      <ellipse
        cx="40" cy="40" rx="36" ry="34"
        {...defaults}
        strokeWidth={2.8}
        transform="rotate(-8 40 40)"
        className="draw-on"
      />
    </svg>
  );
}

/** An arrow pointing right */
export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 32" className={className} style={{ pointerEvents: "none" }}>
      <path d="M4 16 Q28 14 52 16" {...defaults} className="draw-on" />
      <path d="M44 8 L52 16 L44 24" {...defaults} className="draw-on-delay" />
    </svg>
  );
}

/** A loose bracket on the left side */
export function HandBracket({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 80" className={className} style={{ pointerEvents: "none" }}>
      <path d="M16 4 Q4 8 6 40 Q4 72 16 76" {...defaults} className="draw-on" />
    </svg>
  );
}

/** Small star/asterisk mark */
export function HandStar({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} style={{ pointerEvents: "none" }}>
      <path d="M12 4 L12 20 M4 12 L20 12 M6 6 L18 18 M18 6 L6 18" {...defaults} strokeWidth={1.8} />
    </svg>
  );
}

/* ---------- DARK MODE: CYBERSECURITY ILLUSTRATIONS ---------- */

/** A loosely sketched shield — cybersecurity symbol */
export function CrayonShield({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 90" className={className} style={{ pointerEvents: "none" }}>
      <path
        d="M40 6 Q62 12 66 16 L66 44 Q66 68 40 82 Q14 68 14 44 L14 16 Q18 12 40 6 Z"
        {...defaults}
        strokeWidth={2.4}
        className="draw-on"
      />
      <path d="M30 44 L38 52 L52 34" {...defaults} strokeWidth={2.2} className="draw-on-delay" />
    </svg>
  );
}

/** A hand-drawn lock */
export function CrayonLock({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" className={className} style={{ pointerEvents: "none" }}>
      <path
        d="M16 34 Q16 14 30 12 Q44 10 44 30 L44 34"
        {...defaults}
        strokeWidth={2.4}
        className="draw-on"
      />
      <rect x="8" y="34" width="44" height="36" rx="3"
        {...defaults}
        strokeWidth={2.4}
        className="draw-on"
      />
      <circle cx="30" cy="52" r="5" {...defaults} strokeWidth={2} className="draw-on-delay" />
    </svg>
  );
}

/** A network of connected nodes */
export function CrayonNetwork({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 80" className={className} style={{ pointerEvents: "none" }}>
      {/* Nodes */}
      <circle cx="20" cy="40" r="6" {...defaults} strokeWidth={2} className="draw-on" />
      <circle cx="60" cy="14" r="6" {...defaults} strokeWidth={2} className="draw-on" />
      <circle cx="60" cy="66" r="6" {...defaults} strokeWidth={2} className="draw-on" />
      <circle cx="100" cy="40" r="6" {...defaults} strokeWidth={2} className="draw-on" />
      <circle cx="60" cy="40" r="4" {...defaults} strokeWidth={2} className="draw-on" />
      {/* Edges */}
      <path d="M26 40 L56 40 M60 20 L60 60 M64 38 L94 41 M26 37 L56 18 M26 43 L56 62 M64 18 L94 38 M64 62 L94 42" {...defaults} strokeWidth={1.6} className="draw-on-delay" />
    </svg>
  );
}

/** A magnifying glass */
export function CrayonMagnify({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 70" className={className} style={{ pointerEvents: "none" }}>
      <circle cx="28" cy="28" r="20" {...defaults} strokeWidth={2.4} className="draw-on" />
      <path d="M44 44 L62 62" {...defaults} strokeWidth={3.2} className="draw-on-delay" />
    </svg>
  );
}

/** Terminal prompt mark */
export function CrayonTerminal({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 50" className={className} style={{ pointerEvents: "none" }}>
      <rect x="4" y="4" width="72" height="42" rx="4" {...defaults} strokeWidth={2} className="draw-on" />
      <path d="M14 26 L22 20 L14 14" {...defaults} strokeWidth={2.2} className="draw-on-delay" />
      <path d="M28 26 L48 26" {...defaults} strokeWidth={2.2} className="draw-on-delay" />
    </svg>
  );
}

/** A sketchy flag — CTF symbol */
export function CrayonFlag({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" className={className} style={{ pointerEvents: "none" }}>
      <path d="M14 6 L14 74" {...defaults} strokeWidth={2.4} className="draw-on" />
      <path d="M14 8 Q30 2 46 10 Q38 22 14 30 Z" {...defaults} strokeWidth={2.2} className="draw-on-delay" />
    </svg>
  );
}

/** Rough circle highlight (for hover/focus) */
export function CrayonCircleHighlight({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 36" className={className} style={{ pointerEvents: "none", position: "absolute", inset: "-4px -8px", width: "calc(100% + 16px)", height: "calc(100% + 8px)" }}>
      <ellipse
        cx="50" cy="18" rx="48" ry="16"
        {...defaults}
        strokeWidth={2}
        transform="rotate(-2 50 18)"
        className="draw-on"
      />
    </svg>
  );
}

/** Attack path diagram arrow — dark mode section decoration */
export function CrayonAttackPath({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 60" className={className} style={{ pointerEvents: "none" }}>
      <circle cx="16" cy="30" r="12" {...defaults} strokeWidth={1.8} className="draw-on" />
      <path d="M28 30 Q60 10 80 30" {...defaults} strokeWidth={1.8} className="draw-on" />
      <circle cx="90" cy="30" r="10" {...defaults} strokeWidth={1.8} className="draw-on" />
      <path d="M100 30 Q130 50 150 30" {...defaults} strokeWidth={1.8} className="draw-on-delay" />
      <circle cx="160" cy="30" r="10" {...defaults} strokeWidth={1.8} className="draw-on-delay" />
      <path d="M168 28 L176 30 L168 32" {...defaults} strokeWidth={1.8} className="draw-on-delay" />
    </svg>
  );
}
