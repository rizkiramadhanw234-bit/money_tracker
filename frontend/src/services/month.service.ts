import { api } from "./axios";
import type { MonthRes } from "@/types/month.type";

export async function findAllMonths() {
  const res = await api.get<MonthRes>("/month");
  return res.data.data;
}
