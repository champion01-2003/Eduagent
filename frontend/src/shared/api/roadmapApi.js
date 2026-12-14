import apiClient from "./apiClient";
import API_ENDPOINTS from "../../config/apiEndpoints";

export const roadmapApi = {
  getMyRoadmaps: async () => {
    const res = await apiClient.get(API_ENDPOINTS.ROADMAPS.BASE);
    return res.data;
  },

  getRoadmapDetails: async (id) => {
    const res = await apiClient.get(API_ENDPOINTS.ROADMAPS.DETAIL(id));
    return res.data;
  },

  generateRoadmap: async (formData) => {
    const res = await apiClient.post(API_ENDPOINTS.ROADMAPS.GENERATE, formData);
    return res.data;
  },

  toggleLesson: async (roadmapId, lessonId) => {
    const res = await apiClient.patch(API_ENDPOINTS.ROADMAPS.TOGGLE_LESSON(roadmapId, lessonId));
    return res.data;
  },
};

export default roadmapApi;
