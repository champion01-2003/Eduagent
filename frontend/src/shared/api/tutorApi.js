import apiClient from "./apiClient";
import API_ENDPOINTS from "../../config/apiEndpoints";

export const tutorApi = {
  chat: async (message, history = [], context = {}) => {
    const res = await apiClient.post(API_ENDPOINTS.AI.TUTOR_CHAT, {
      message,
      history,
      context,
    });
    return res.data;
  },
};

export default tutorApi;
