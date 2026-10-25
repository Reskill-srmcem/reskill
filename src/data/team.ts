import type { TeamMember } from "@/types";
// Add `photo` once approved photographs are supplied. Chapter Lead name awaits confirmation.
export const team: TeamMember[] = [
  { role: "Chapter Lead", responsibilities: ["Community direction", "Institutional coordination", "Major event oversight", "Partnerships and long-term planning"], className: "lg:col-span-7", ratio: "aspect-[16/10]" },
  { name: "Harsh", role: "Co-Lead", responsibilities: ["Operational coordination", "Team collaboration", "Event preparation", "Volunteer coordination"], className: "lg:col-span-4 lg:col-start-9 lg:mt-36", ratio: "aspect-[4/5]" },
  { name: "Arpit", role: "Tech Lead", responsibilities: ["Platform engineering", "Frontend and backend architecture", "Technical operations", "Platform security and reliability", "Technical challenge infrastructure"], className: "lg:col-span-5 lg:col-start-3", ratio: "aspect-[3/4]" },
  { name: "Chitransh", role: "Event & Marketing Lead", responsibilities: ["Event planning", "Community outreach", "Event promotion", "Participant communication", "Speaker and mentor coordination"], className: "lg:col-span-5 lg:col-start-8 lg:mt-20", ratio: "aspect-[4/5]" },
  { name: "Gaurav", role: "Creative Lead", responsibilities: ["Visual identity", "Event posters", "Creative direction", "Digital communication", "Design consistency"], className: "lg:col-span-5", ratio: "aspect-[4/5]" },
];
