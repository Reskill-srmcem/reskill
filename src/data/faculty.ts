import type { FacultyCoordinator } from "@/types";

/**
 * RESKILLL — FACULTY COORDINATOR
 * Only confirmed identity and role are populated.
 * No fabricated credentials, awards, or unverified image paths.
 */
export const facultyCoordinator: FacultyCoordinator = {
  name: "Dr. Shiv Charan",
  title: "Faculty Coordinator",
  designation: undefined,
  department: undefined,
  introduction: undefined,
  expertiseAreas: undefined,
  messageToStudents: undefined,
  portrait: {
    src: "/media/images/faculty/dr-shiv-charan.jpeg",
    alt: "Portrait of Dr. Shiv Charan, Faculty Coordinator",
  },
  gallery: [],
};
