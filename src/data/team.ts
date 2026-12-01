import type { TeamMember } from "@/types";

/**
 * RESKILLL — OFFICIAL LEADERSHIP STRUCTURE
 * Updated to the confirmed nine-member leadership team.
 * Includes official roles, high-resolution photographs, and authentic responsibilities.
 */
export const team: TeamMember[] = [
  {
    id: "saumya-singh",
    name: "Saumya Singh",
    role: "Chapter Lead",
    department: "Executive Leadership",
    featured: true,
    responsibilities: [
      "Overall community direction and vision",
      "Institutional coordination and partnerships",
      "Major event oversight and planning",
      "Long-term strategy and chapter growth",
    ],
    photo: {
      src: "/media/images/team/saumya.png",
      webp: "/media/images/team/saumya.webp",
      alt: "Portrait of Saumya Singh, Chapter Lead",
    },
    className: "lg:col-span-7",
    ratio: "aspect-[4/5]",
  },
  {
    id: "harsh-singh",
    name: "Harsh Singh",
    role: "Campus Ambassador",
    department: "Campus Relations",
    responsibilities: [
      "Campus outreach and representation",
      "Student community engagement",
      "On-ground event support",
      "Volunteer coordination and mobilization",
    ],
    photo: {
      src: "/media/images/team/harsh.png",
      webp: "/media/images/team/harsh.webp",
      alt: "Portrait of Harsh Singh, Campus Ambassador",
    },
    className: "lg:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    id: "arpit-upadhyaya",
    name: "Arpit Upadhyay",
    role: "Tech Lead",
    department: "Engineering & Tech",
    responsibilities: [
      "Platform engineering and architecture",
      "Technical infrastructure and operations",
      "CTF and challenge platform setup",
      "Platform security and technical reliability",
    ],
    photo: {
      src: "/media/images/team/arpit.png",
      webp: "/media/images/team/arpit.webp",
      alt: "Portrait of Arpit Upadhyay, Tech Lead",
    },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
  {
    id: "aryan-rai",
    name: "Aryan Rai",
    role: "Event Management Lead",
    department: "Operations & Events",
    responsibilities: [
      "End-to-end event planning and logistics",
      "Participant communication and experience",
      "Speaker and mentor coordination",
      "Event promotion and operational outreach",
    ],
    photo: {
      src: "/media/images/team/aryan.png",
      webp: "/media/images/team/aryan.webp",
      alt: "Portrait of Aryan Rai, Event Management Lead",
    },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
  {
    id: "chitransh-singh-rathaur",
    name: "Chitransh Singh Rathaur",
    role: "Creative Lead",
    department: "Creative Direction",
    responsibilities: [
      "Visual identity and design direction",
      "Event posters and creative collateral",
      "Design system consistency",
      "Digital communication and motion design",
    ],
    photo: {
      src: "/media/images/team/chitransh.jpg",
      webp: "/media/images/team/chitransh.webp",
      webpSm: "/media/images/team/chitransh-sm.webp",
      alt: "Portrait of Chitransh Singh Rathaur, Creative Lead, at SRMCEM campus",
      objectPosition: "50% 42%",
      isScene: true,
    },
    className: "lg:col-span-6",
    ratio: "aspect-[4/5]",
  },
  {
    id: "anushka-yadav",
    name: "Anushka Yadav",
    role: "Creative Co-Lead",
    department: "Creative Direction",
    responsibilities: [
      "Creative design and visual storytelling",
      "Event branding and digital collateral",
      "Creative workshop asset direction",
      "Design consistency across touchpoints",
    ],
    photo: {
      src: "/media/images/team/anushka.png",
      webp: "/media/images/team/anushka.webp",
      alt: "Portrait of Anushka Yadav, Creative Co-Lead",
    },
    className: "lg:col-span-6",
    ratio: "aspect-[4/5]",
  },
  {
    id: "somya-rai",
    name: "Somya Rai",
    role: "Social Media Lead",
    department: "Media & Comms",
    responsibilities: [
      "Social media strategy and distribution",
      "Digital community engagement and growth",
      "Platform-specific campaigns and narrative",
      "Content calendar management",
    ],
    photo: {
      src: "/media/images/team/somya.png",
      webp: "/media/images/team/somya.webp",
      alt: "Portrait of Somya Rai, Social Media Lead",
    },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
  {
    id: "shreya-srivastav",
    name: "Shreya Srivastava",
    role: "Social Media Co-Lead",
    department: "Media & Comms",
    responsibilities: [
      "Social media content creation",
      "Community interaction and moderation",
      "Event coverage and documentation",
      "Cross-platform visual communication",
    ],
    photo: {
      src: "/media/images/team/shreya.png",
      webp: "/media/images/team/shreya.webp",
      alt: "Portrait of Shreya Srivastava, Social Media Co-Lead",
    },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
  {
    id: "gaurav-kumar",
    name: "Gaurav Kumar",
    role: "Outreach and PR Lead",
    department: "Growth & Outreach",
    responsibilities: [
      "Outreach strategy and campaigns",
      "Public relations and communications",
      "Brand awareness initiatives",
      "Outreach and stakeholder engagement",
    ],
    photo: {
      src: "/media/images/team/gaurav.png",
      webp: "/media/images/team/gaurav.webp",
      alt: "Portrait of Gaurav Kumar, Outreach and PR Lead",
    },
    className: "lg:col-span-4",
    ratio: "aspect-[4/5]",
  },
];
