import { axiosInterceptor } from "@/lib/axiosInterceptor";

export const authService = {
  async register(data: Record<string, unknown>) {
    const response = await axiosInterceptor.post("/v1/auth/register", data);
    return response.data;
  },

  async login(data: Record<string, unknown>) {
    const response = await axiosInterceptor.post("/v1/auth/login", data);
    return response.data;
  },

  async logout() {
    const response = await axiosInterceptor.post("/v1/auth/logout");
    return response.data;
  },

  async getMe() {
    const response = await axiosInterceptor.get("/v1/auth/me");
    return response.data;
  },
};
