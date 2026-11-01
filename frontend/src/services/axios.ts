import axios from "axios";
import { useAuthStore } from "@/stores/auth.store";
import type { AuthJwtRes } from "@/types/auth.type";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const isRefreshRequest = originalRequest.url?.includes(
      "/auth/refresh-token",
    );

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshRequest
    ) {
      originalRequest._retry = true;
      try {
        const response = await api.post<AuthJwtRes>("/auth/refresh-token");
        const token = response.data.accessToken;
        useAuthStore.getState().setUser(response.data);
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      } catch {
        useAuthStore.getState().setUser(null);
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
