import apiClient from "./apiClient";
import { API_ENDPOINTS } from "../../config/apiEndpoints";

export const authApi = {
  login: async ({ email, password }) => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    return response.data;
  },

  register: async ({ name, email, password }) => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, {
      name,
      email,
      password,
    });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get(API_ENDPOINTS.USERS.ME);
    return response.data;
  },
};

export default authApi;

