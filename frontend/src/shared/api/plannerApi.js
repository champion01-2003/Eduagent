import apiClient from "./apiClient";
import API_ENDPOINTS from "../../config/apiEndpoints";

export const plannerApi = {
  getTasks: async () => {
    const res = await apiClient.get(API_ENDPOINTS.PLANNER.BASE);
    return res.data;
  },

  createTask: async (task) => {
    const res = await apiClient.post(API_ENDPOINTS.PLANNER.BASE, task);
    return res.data;
  },

  toggleTask: async (id) => {
    const res = await apiClient.patch(API_ENDPOINTS.PLANNER.TOGGLE(id));
    return res.data;
  },
};

export default plannerApi;
