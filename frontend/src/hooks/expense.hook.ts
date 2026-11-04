import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ExpenseReq, UpdateExpense } from "@/types/expense.type";
import {
  createExpense,
  deleteExpense,
  findAllExpenses,
  updateExpense,
  findExpenseById,
  exportPdf,
} from "@/services/expense.service";
import { userKeys } from "./user.hook";

const expenseKeys = {
  expense: ["expense"] as const,
  all: (
    limit: number,
    offset: number,
    expenseName: string,
    month: string,
    year: number,
  ) =>
    [
      ...expenseKeys.expense,
      "all",
      { limit, offset, expenseName, month, year },
    ] as const,

  detail: (id: string) => [...expenseKeys.expense, "detail", { id }] as const,
  export: (month: string, year: number) =>
    [...expenseKeys.expense, "export", { month, year }] as const,
};

export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ExpenseReq) => {
      return await createExpense(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.expense });
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useUpdateExpense(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateExpense) => {
      return await updateExpense(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.expense });
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useDeleteExpense(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return await deleteExpense(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.expense });
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useFindAllExpenses(
  limit: number,
  offset: number,
  expenseName: string,
  month: string,
  year: number,
) {
  return useQuery({
    queryKey: expenseKeys.all(limit, offset, expenseName, month, year),
    queryFn: async () => {
      try {
        return await findAllExpenses(limit, offset, expenseName, month, year);
      } catch (error) {
        return null;
      }
    },
  });
}

export function useFindExpenseById(id: string) {
  return useQuery({
    queryKey: expenseKeys.detail(id),
    queryFn: async () => {
      return await findExpenseById(id);
    },
  });
}

export function useExportPdf() {
  return useMutation({
    mutationFn: ({ month, year }: { month: string; year: number }) =>
      exportPdf(month, year),
  });
}
