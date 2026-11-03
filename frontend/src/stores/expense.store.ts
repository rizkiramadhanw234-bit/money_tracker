import { create } from "zustand";

interface ExpenseStoreType {
  page: number;
  expenseName: string;
  month: string;
  year: number;

  setPage: (page: number) => void;
  setExpenseName: (expenseName: string) => void;
  setMonth: (month: string) => void;
  setYear: (year: number) => void;
}

export const useExpenseStore = create<ExpenseStoreType>((set) => ({
  page: 1,
  expenseName: "",
  month: "",
  year: 0,

  setPage(page) {
    set({ page: page });
  },

  setExpenseName(expenseName) {
    set({ expenseName: expenseName });
  },

  setMonth(month) {
    set({ month: month });
  },

  setYear(year) {
    set({ year: year });
  },
}));
