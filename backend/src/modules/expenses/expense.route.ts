import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Expense } from "./expense.entity.js";
import { Year } from "../years/year.entity.js";
import { Month } from "../months/month.entity.js";
import { ExpenseService } from "./expense.service.js";
import { ExpenseController } from "./expense.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validateBody } from "../../middlewares/zod.middleware.js";
import { createExpenseSchema, updateExpenseSchema } from "./validation.js";

const service = new ExpenseService(
  AppDataSource.getRepository(Expense),
  AppDataSource.getRepository(Month),
  AppDataSource.getRepository(Year),
);
const controller = new ExpenseController(service);

const router = Router();

router.get("/", authMiddleware, controller.findAllExpense);
router.get("/export", authMiddleware, controller.exportFileToPdf);

router.get("/:id", authMiddleware, controller.findExpensesById);
router.post(
  "/",
  authMiddleware,
  validateBody(createExpenseSchema),
  controller.createExpense,
);
router.put(
  "/:id",
  authMiddleware,
  validateBody(updateExpenseSchema),
  controller.updateExpense,
);
router.delete("/:id", authMiddleware, controller.deleteExpense);

export default router;
