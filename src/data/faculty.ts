import type { FacultyCoordinator } from "@/types";

/**
 * RESKILLL — FACULTY COORDINATOR
 * Only confirmed identity and role are populated.
 * All content fields (designation, department, introduction, etc.)
 * must be filled with verified information before publication.
 * Never publish fabricated content in these fields.
 */
export const facultyCoordinator: FacultyCoordinator = {
  name: "Dr. Shiv Charan",
  title: "Faculty Coordinator",
  // The following fields are intentionally empty until verified content is provided:
  designation: undefined,
  department: undefined,
  introduction: undefined,
  expertiseAreas: undefined,
  messageToStudents: undefined,
  portrait: {
    src: "/media/images/faculty/dr-shiv-charan.jpg",
    alt: "Portrait of Dr. Shiv Charan, Faculty Coordinator of Reskilll",
  },
  gallery: [], // Populate with verified photographs only
};
