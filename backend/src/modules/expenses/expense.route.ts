import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Expense } from "./expense.entity.js";
import { ExpenseService } from "./expense.service.js";
import { ExpenseController } from "./expense.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validateBody } from "../../middlewares/zod.middleware.js";
import { createExpenseSchema, updateExpenseSchema } from "./validation.js";
import { Users } from "../users/user.entity.js";

const service = new ExpenseService(
  AppDataSource,
  AppDataSource.getRepository(Expense),
  AppDataSource.getRepository(Users),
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
