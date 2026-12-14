export const ROUTE_PATHS = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  COURSES: "/courses",
  ROADMAPS: "/roadmaps",
  RESOURCES: "/resources",
  ABOUT: "/about",
  CONTACT: "/contact",
  UNAUTHORIZED: "/unauthorized",

  STUDENT: {
    ROOT: "/student",
    DASHBOARD: "/student/dashboard",
    ROADMAPS: "/student/roadmaps",
    GENERATE_ROADMAP: "/student/roadmap/generate",
    TUTOR: "/student/tutor",
    COURSES: "/student/courses",
    LIBRARY: "/student/library",
    QUIZZES: "/student/quizzes",
    ASSIGNMENTS: "/student/assignments",
    PROGRESS: "/student/progress",
    ACHIEVEMENTS: "/student/achievements",
    PLANNER: "/student/planner",
    PROFILE: "/student/profile",
    REMINDERS: "/student/reminders",
    SETTINGS: "/student/settings",
  },

  ADMIN: {
    ROOT: "/admin",
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    CONTENT: "/admin/content",
    ASSESSMENTS: "/admin/assessments",
    ANALYTICS: "/admin/analytics",
    AI_MONITORING: "/admin/ai-monitoring",
    MODERATION: "/admin/moderation",
  },
};

export default ROUTE_PATHS;
