import { apiRequest } from "./api";
import type { AuthResponse } from "../types/auth";

export function signupRequest(name: string, email: string, password: string) {
  return apiRequest<AuthResponse>("/auth/signup", {
    method: "POST",
    body: { name, email, password },
  });
}

export function loginRequest(email: string, password: string) {
  return apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function googleLoginRequest(name: string, email: string) {
  return apiRequest<AuthResponse>("/auth/google", {
    method: "POST",
    body: { name, email },
  });
}
