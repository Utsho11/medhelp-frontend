export const authKey = "medhelp_accessToken";

export const USER_ROLES = {
  PATIENT: "patient",
  VOLUNTEER: "volunteer",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const BASE_API_URL =
  process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api";

export const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";
