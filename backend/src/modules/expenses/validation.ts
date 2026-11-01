import { z } from "zod";

export const expenseSchema = z.object({
  date: z.coerce.date(),
  expenseName: z.string().min(1, "Expense cannot be empty"),
  description: z.string().min(1, "Expense cannot be empty"),
  ammount: z.coerce.number().min(1, "Ammount cannot be empty"),
  monthId: z.string().uuid(),
  yearId: z.string().uuid(),
});

export const createExpenseSchema = expenseSchema;
export const updateExpenseSchema = expenseSchema.partial();

// Types
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
export type UpdateExpenseInput = z.infer<typeof updateExpenseSchema>;
