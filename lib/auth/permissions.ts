export const Permissions = {
  ADMIN: [
    "manage_users",
    "manage_courses",
    "manage_exams",
    "manage_payments",
    "manage_reports",
  ],

  INSTRUCTOR: [
    "manage_own_courses",
    "manage_assignments",
    "manage_exams",
  ],

  STUDENT: [
    "view_courses",
    "take_exam",
    "submit_assignment",
  ],
};