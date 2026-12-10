export type EventCategory = "workshop" | "hackathon" | "ctf" | "webinar" | "aptitude" | "community";
export type EventStatus = "upcoming" | "open" | "closed" | "live" | "done" | "cancelled";
export interface Speaker { name: string; role?: string }
export interface ScheduleItem { time: string; title: string }
export interface Resource { label: string; url: string }
export interface EventLifecycleStage {
  id: string;
  label: string;
  detail: string;
  shortDate: string;
  startDate: string; // ISO 8601 with explicit timezone offset
  endDate: string;   // ISO 8601 with explicit timezone offset
  status: EventStatus;
  isRegistrationOpen?: boolean;
}
export interface ResolvedEventLifecycle {
  status: EventStatus;
  isOngoing: boolean;
  isRegistrationOpen: boolean;
  stageId?: string;
  stageLabel: string;
  stageDetail?: string;
}
export interface EventItem {
  id: string; slug: string; title: string; summary: string; description?: string;
  category: EventCategory; categoryLabel?: string; status: EventStatus;
  statusOverride?: EventStatus;
  lifecycleStages?: EventLifecycleStage[];
  resolvedLifecycle?: ResolvedEventLifecycle;
  startDate?: string; endDate?: string; timezone: string; // ISO 8601 with offset
  expectedMonth?: string; displayDate?: string; displayDateSub?: string;
  displayTime?: string; displayMode?: string;
  location?: string; format: "in-person" | "online" | "hybrid" | "tbd";
  coverImage?: { src: string; alt: string };
  registrationDeadline?: string; registrationUrl?: string; capacity?: number;
  externalUrl?: string; externalCtaLabel?: string;
  announcementTagline?: string;
  registrationPeriod?: string; finaleDates?: string; teamSize?: string; prizePool?: string;
  tracks?: string[];
  eligibility?: string[]; learn?: string[]; schedule?: ScheduleItem[]; speakers?: Speaker[]; resources?: Resource[];
  featured?: boolean; publicationStatus: "draft" | "published";
  demo?: boolean; // seed content, not a confirmed event
}
export interface Program {
  slug: string;
  n: number;
  name: string;
  description: string;
  topics: string[];
  activities: string;
  availability: "planned" | "available";
  eventCategory?: EventCategory;
  // Extended content fields
  intro?: string;
  whyItMatters?: string;
  whatYouExplore?: string[];
  approach?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department?: string;
  responsibilities: string[];
  photo: {
    src: string;
    alt: string;
    webp?: string;
    webpSm?: string;
    objectPosition?: string;
    isScene?: boolean;
  };
  className?: string;
  ratio?: string;
  featured?: boolean;
}

export interface FacultyCoordinator {
  name: string;
  title: string;
  designation?: string;
  department?: string;
  introduction?: string;
  expertiseAreas?: string[];
  messageToStudents?: string;
  portrait?: { src: string; alt: string };
  gallery?: Array<{ src: string; alt: string; caption?: string }>;
}
