import { api } from "../lib/axios";
import type { LoginRequest, RegisterRequest, AuthResponse } from "../types";
import { USE_MOCK_API } from "../config/api.config";
import { mockAuthResponse, mockUser, mockDelay } from "../mocks";

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    if (USE_MOCK_API) {
      await mockDelay();
      // Simulate validation
      if (
        credentials.email === "student@example.com" &&
        credentials.password === "password"
      ) {
        return mockAuthResponse;
      }
      throw new Error("Invalid credentials");
    }
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return {
        ...mockAuthResponse,
        user: { ...mockUser, name: userData.name, email: userData.email },
      };
    }
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  logout: async (): Promise<void> => {
    if (USE_MOCK_API) {
      await mockDelay(300);
      return;
    }
    await api.post("/auth/logout");
  },

  refreshToken: async (): Promise<{ accessToken: string }> => {
    if (USE_MOCK_API) {
      await mockDelay(300);
      return { accessToken: "refreshed-mock-token-abc456" };
    }
    const response = await api.post("/auth/refresh");
    return response.data;
  },

  getCurrentUser: async () => {
    if (USE_MOCK_API) {
      await mockDelay(300);
      return mockUser;
    }
    const response = await api.get("/auth/me");
    return response.data;
  },
};
