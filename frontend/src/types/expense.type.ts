import type { BaseType } from "./base.type";
import { MonthType } from "./month.type";
import { YearType } from "./year.type";

export interface ExpenseType extends BaseType {
  userId: string;
  date: Date | string;
  expenseName: string;
  description: string;
  amount: number;
  monthId: string;
  yearId: string;
  month: MonthType;
  year: YearType;
}

export interface ExpenseReq {
  date: Date | string;
  expenseName: string;
  description: string;
  amount: number;
  monthId: string;
  yearId: string;
}

export type UpdateExpense = Partial<ExpenseReq>;

export interface Meta {
  total: number;
  limit: number;
  offset: number;
}

export interface ExpensesAllRes {
  data: ExpenseType[];
  totalAmount: number;
  meta: Meta;
}
