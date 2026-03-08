import type { User } from "../types/auth";
import { apiRequest } from "./api";

interface MeResponse {
  user: User;
}

export function getMyProfile() {
  return apiRequest<MeResponse>("/auth/me");
}

export function updateMyProfile(name: string, email: string) {
  return apiRequest<MeResponse>("/auth/me", {
    method: "PATCH",
    body: { name, email },
  });
}
