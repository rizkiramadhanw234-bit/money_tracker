import type { Request, Response } from "express";
import { ExpenseService } from "./expense.service.js";
import { BaseController } from "../../utils/base.controller.js";
import type { CreateExpenseInput, UpdateExpenseInput } from "./validation.js";
import { generateExpensePdf } from "../../utils/generate.pdf.js";

export class ExpenseController extends BaseController {
  constructor(private readonly service: ExpenseService) {
    super();
  }

  createExpense = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const formBody = req.body as CreateExpenseInput;
      const { data } = await this.service.createExpense(userId, formBody);
      res.status(201).json({ message: "Expense created", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateExpense = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params as { id: string };
      const { userId } = req.user as { userId: string };
      const formBody = req.body as UpdateExpenseInput;
      const { data } = await this.service.updateExpense(id, userId, {
        ...formBody,
      });
      res.status(200).json({ message: "Expense updated", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  deleteExpense = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params as { id: string };
      const { userId } = req.user as { userId: string };
      await this.service.deleteExpense(id, userId);
      res.status(200).json({ message: "Expense deleted" });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findAllExpense = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const limit = Number(req.query.limit) || 12;
      const offset = Number(req.query.offset) || 0;
      const { expenseName, month } = req.query as {
        expenseName: string;
        month: string;
      };
      const year = Number(req.query.year);
      const { data, ammountTotal, meta } = await this.service.findAllExpense(
        userId,
        limit,
        offset,
        expenseName,
        month,
        year,
      );
      res
        .status(200)
        .json({ message: "Find all expenses", data, ammountTotal, meta });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findExpensesById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params as { id: string };
      const { userId } = req.user as { userId: string };
      const { data } = await this.service.findExpensesById(id, userId);
      res.status(200).json({ message: "Find expense by id", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  exportFileToPdf = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { month } = req.query as {
        month: string;
      };
      const year = Number(req.query.year);
      const { data, ammountTotal } = await this.service.findAllForExport(
        userId,
        month,
        year,
      );
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="expense.pdf"',
      );
      generateExpensePdf(data, ammountTotal, month, year, res);
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
