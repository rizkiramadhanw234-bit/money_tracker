import { api } from "./axios";
import type {
  ExpenseReq,
  UpdateExpense,
  ExpenseType,
  ExpensesAllRes,
} from "@/types/expense.type";

export async function createExpense(data: ExpenseReq) {
  const res = await api.post<{ data: ExpenseType }>("/expense", data);
  return res.data.data;
}

export async function updateExpense(id: string, data: UpdateExpense) {
  const res = await api.put<{ data: ExpenseType }>(`expense/${id}`, data);
  return res.data.data;
}

export async function deleteExpense(id: string) {
  const res = await api.delete(`expense/${id}`);
  return res.data;
}

export async function findAllExpenses(
  limit: number,
  offset: number,
  expenseName: string,
  month: string,
  year: number,
) {
  const res = await api.get<ExpensesAllRes>("/expense", {
    params: { limit, offset, expenseName, month, year },
  });
  return res.data;
}

export async function findExpenseById(id: string) {
  const res = await api.get<{ data: ExpenseType }>(`/expense/${id}`);
  return res.data.data;
}

export async function exportPdf(month: string, year: number): Promise<Blob> {
  const res = await api.get<Blob>("/expense/export", {
    params: { month, year },
    responseType: "blob",
  });
  return res.data;
}
