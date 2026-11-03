import { api } from "./axios";
import type { YearRes } from "@/types/year.type";

export async function findAllYears() {
  const res = await api.get<YearRes>("/year");
  return res.data.data;
}
