import type { CommunityPlatformId } from "@/data/community";

interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.56 7.46L3.5 20.5l1.56-4.29A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M9.4 8.9c.2-.45.42-.46.63-.47h.54c.17 0 .41.06.62.49.23.46.77 1.66.84 1.78.07.12.11.27.02.43-.09.16-.14.26-.27.4-.13.14-.28.31-.4.42-.13.12-.27.25-.12.5.15.25.67 1.1 1.44 1.78.99.88 1.82 1.15 2.07 1.28.25.13.4.11.55-.06.15-.17.64-.74.81-1 .17-.25.34-.21.57-.12.23.09 1.47.69 1.72.82.25.13.42.19.48.3.06.11.06.63-.15 1.23-.21.6-1.25 1.15-1.72 1.22-.43.06-.98.09-1.58-.1-.37-.12-.84-.27-1.45-.53-2.55-1.1-4.21-3.68-4.34-3.85-.13-.17-1.04-1.38-1.04-2.63 0-1.25.65-1.86.88-2.12Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function PlatformIcon({
  id,
  className = "size-5",
}: {
  id: CommunityPlatformId;
  className?: string;
}) {
  switch (id) {
    case "whatsapp":
      return <WhatsAppIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
  }
}
