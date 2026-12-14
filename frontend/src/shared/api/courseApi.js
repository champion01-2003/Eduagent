import apiClient from "./apiClient";
import API_ENDPOINTS from "../../config/apiEndpoints";

export const courseApi = {
  getCourses: async (category) => {
    const res = await apiClient.get(API_ENDPOINTS.COURSES.BASE, {
      params: category ? { category } : {},
    });
    return res.data;
  },

  getCourseById: async (id) => {
    const res = await apiClient.get(API_ENDPOINTS.COURSES.DETAIL(id));
    return res.data;
  },

  enroll: async (id) => {
    const res = await apiClient.post(API_ENDPOINTS.COURSES.ENROLL(id));
    return res.data;
  },
};

export default courseApi;
