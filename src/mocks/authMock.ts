import type { User, AuthResponse } from "../types";

export const mockUser: User = {
  id: "user-123",
  email: "student@example.com",
  name: "John Doe",
  createdAt: "2024-01-15T10:30:00Z",
};

export const mockAuthResponse: AuthResponse = {
  user: mockUser,
  accessToken: "mock-access-token-xyz123",
};
