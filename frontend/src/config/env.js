export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  AI_API_BASE_URL: import.meta.env.VITE_AI_API_BASE_URL || "http://localhost:8000/api",
};

export default ENV;
