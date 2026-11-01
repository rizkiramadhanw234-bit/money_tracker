import { api } from "./axios";
import type {
  AuthLoginReq,
  AuthLoginRes,
  AuthVerifyOtpReq,
  AuthJwtRes,
} from "@/types/auth.type";

export async function loginService(data: AuthLoginReq) {
  const res = await api.post<AuthLoginRes>("/auth/login", data);
  return res.data.data;
}

export async function verifyOtpService(data: AuthVerifyOtpReq) {
  const res = await api.post<AuthJwtRes>("/auth/verify", data);
  return res.data;
}

export async function logoutService() {
  const res = await api.post("/auth/logout");
  return res.data;
}
