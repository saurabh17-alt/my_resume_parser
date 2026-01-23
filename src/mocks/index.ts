export * from "./authMock";
export * from "./resumeMock";
export * from "./jobMock";
export * from "./analysisMock";

// Utility function to simulate API delay
export const mockDelay = (ms: number = 800) =>
  new Promise((resolve) => setTimeout(resolve, ms));
