export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },
  USERS: {
    ME: "/users/me",
  },
  COURSES: {
    BASE: "/courses",
    DETAIL: (id) => `/courses/${id}`,
    ENROLL: (id) => `/courses/${id}/enroll`,
  },
  ROADMAPS: {
    BASE: "/roadmaps",
    GENERATE: "/roadmaps/generate",
    DETAIL: (id) => `/roadmaps/${id}`,
    TOGGLE_LESSON: (roadmapId, lessonId) => `/roadmaps/${roadmapId}/lessons/${lessonId}/toggle`,
  },
  QUIZZES: {
    BASE: "/quizzes",
    DETAIL: (id) => `/quizzes/${id}`,
    SUBMIT: (id) => `/quizzes/${id}/submit`,
  },
  PLANNER: {
    BASE: "/study-tasks",
    TOGGLE: (id) => `/study-tasks/${id}/toggle`,
  },
  AI: {
    TUTOR_CHAT: "/ai/tutor/chat",
  },
};

export default API_ENDPOINTS;
