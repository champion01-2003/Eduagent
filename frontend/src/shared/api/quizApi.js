import apiClient from "./apiClient";
import API_ENDPOINTS from "../../config/apiEndpoints";

export const quizApi = {
  getQuizzes: async (category) => {
    const res = await apiClient.get(API_ENDPOINTS.QUIZZES.BASE, {
      params: category ? { category } : {},
    });
    return res.data;
  },

  getQuizById: async (id) => {
    const res = await apiClient.get(API_ENDPOINTS.QUIZZES.DETAIL(id));
    return res.data;
  },

  submitQuiz: async (id, answers) => {
    const res = await apiClient.post(API_ENDPOINTS.QUIZZES.SUBMIT(id), { answers });
    return res.data;
  },
};

export default quizApi;
