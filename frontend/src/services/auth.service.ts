import { api } from "./axios";
import type {
  AuthLoginReq,
  AuthVerifyOtpReq,
  AuthJwtRes,
  OtpRes,
} from "@/types/auth.type";

export async function loginService(data: AuthLoginReq) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

export async function findOtpEmail() {
  const res = await api.get<OtpRes>("/auth/otp");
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

export async function resetPasswordOtp(email: string) {
  const res = await api.post("/auth/reset-password", { email });
  return res.data;
}

export async function newPassword(password: string) {
  const res = await api.patch("/auth/new-password", { password });
  return res.data;
}
