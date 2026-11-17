import type { TeamMember } from "@/types";

/**
 * RESKILLL — OFFICIAL LEADERSHIP STRUCTURE
 * Updated to the confirmed eight-member team.
 * Photo paths are placeholders until verified photographs are supplied.
 * Do not add social handles, bios, or achievements that have not been confirmed.
 */
export const team: TeamMember[] = [
  {
    name: "Saumya Singh",
    role: "Lead",
    featured: true,
    responsibilities: [
      "Overall community direction and vision",
      "Institutional coordination and partnerships",
      "Major event oversight and planning",
      "Long-term strategy and growth",
    ],
    photo: { src: "/media/images/team/saumya.jpg", alt: "Portrait of Saumya Singh, Lead" },
    className: "lg:col-span-7",
    ratio: "aspect-[16/10]",
  },
  {
    name: "Harsh Singh",
    role: "Campus Ambassador",
    responsibilities: [
      "Campus outreach and representation",
      "Student community engagement",
      "On-ground event support",
      "Volunteer coordination",
    ],
    photo: { src: "/media/images/team/harsh.jpg", alt: "Portrait of Harsh Singh, Campus Ambassador" },
    className: "lg:col-span-4 lg:col-start-9 lg:mt-36",
    ratio: "aspect-[4/5]",
  },
  {
    name: "Arpit Upadhyay",
    role: "Tech Lead",
    responsibilities: [
      "Platform engineering and architecture",
      "Technical infrastructure and operations",
      "CTF and challenge platform setup",
      "Platform security and reliability",
    ],
    photo: { src: "/media/images/team/arpit.jpg", alt: "Portrait of Arpit Upadhyay, Tech Lead" },
    className: "lg:col-span-5 lg:col-start-3",
    ratio: "aspect-[3/4]",
  },
  {
    name: "Chitransh Singh Rathaur",
    role: "Creative Lead",
    responsibilities: [
      "Visual identity and design direction",
      "Event posters and creative collateral",
      "Design system consistency",
      "Digital communication design",
    ],
    photo: { src: "/media/images/team/chitransh.jpg", alt: "Portrait of Chitransh Singh Rathaur, Creative Lead" },
    className: "lg:col-span-5 lg:col-start-8 lg:mt-20",
    ratio: "aspect-[4/5]",
  },
  {
    name: "Aryan Rai",
    role: "Event Management Lead",
    responsibilities: [
      "End-to-end event planning and logistics",
      "Participant communication",
      "Speaker and mentor coordination",
      "Event promotion and outreach",
    ],
    photo: { src: "/media/images/team/aryan.jpg", alt: "Portrait of Aryan Rai, Event Management Lead" },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
  {
    name: "Somya Rai",
    role: "Social Media Lead",
    responsibilities: [
      "Social media strategy and content",
      "Community engagement and growth",
      "Platform-specific campaigns",
      "Content calendar management",
    ],
    photo: { src: "/media/images/team/somya.jpg", alt: "Portrait of Somya Rai, Social Media Lead" },
    className: "lg:col-span-4 lg:col-start-5",
    ratio: "aspect-[4/5]",
  },
  {
    name: "Shreya Srivastav",
    role: "Social Media Co-Lead",
    responsibilities: [
      "Social media content creation",
      "Community interaction and moderation",
      "Event coverage and documentation",
      "Cross-platform coordination",
    ],
    photo: { src: "/media/images/team/shreya.jpg", alt: "Portrait of Shreya Srivastav, Social Media Co-Lead" },
    className: "lg:col-span-4 lg:col-start-9",
    ratio: "aspect-[4/5]",
  },
  {
    name: "Gaurav Kumar",
    role: "Marketing & PR Lead",
    responsibilities: [
      "Marketing strategy and campaigns",
      "Public relations and communications",
      "Brand awareness initiatives",
      "Outreach and stakeholder engagement",
    ],
    photo: { src: "/media/images/team/gaurav.jpg", alt: "Portrait of Gaurav Kumar, Marketing & PR Lead" },
    className: "lg:col-span-5 lg:col-start-4",
    ratio: "aspect-[4/5]",
  },
];
