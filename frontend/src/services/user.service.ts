import type { UserReq, UserRes } from "@/types/user.type";
import { api } from "./axios";

export async function createUser(data: UserReq) {
  const res = await api.post<UserRes>("/user", data);
  return res.data.data;
}

export async function getUser() {
  const res = await api.get<UserRes>("/user/me");
  return res.data.data;
}

export async function addBalance(balance: number) {
  const res = await api.patch("/user/balance", { balance });
  return res.data;
}

export async function resetBalance(balance: number) {
  const res = await api.patch("/user/balance-reset", { balance });
  return res.data;
}

export async function updateName(name: string) {
  const res = await api.patch("/user/update-name", { name });
  return res.data;
}

export async function updatePassword(password: string) {
  const res = await api.patch("/user/update-password", { password });
  return res.data;
}

export async function deleteUser() {
  const res = await api.delete("/user/me");
  return res.data;
}
