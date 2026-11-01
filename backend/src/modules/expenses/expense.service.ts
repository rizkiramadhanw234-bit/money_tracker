import { Like, Repository } from "typeorm";
import { Expense } from "./expense.entity.js";
import { Year } from "../years/year.entity.js";
import { Month } from "../months/month.entity.js";
import type { CreateExpenseInput, UpdateExpenseInput } from "./validation.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";

export class ExpenseService {
  constructor(
    private readonly expenseRepo: Repository<Expense>,
    private readonly monthRepo: Repository<Month>,
    private readonly yearRepo: Repository<Year>,
  ) {}

  createExpense = async (userId: string, data: CreateExpenseInput) => {
    const [expense, month, year] = await Promise.all([
      this.expenseRepo.findOneBy({ expenseName: data.expenseName }),
      this.monthRepo.findOneBy({ id: data.monthId }),
      this.yearRepo.findOneBy({ id: data.yearId }),
    ]);
    if (expense) {
      throw new AppError(
        "Expense's name cannot be duplicate",
        HTTP_STATUS.CONFLICT,
      );
    }
    if (!month) {
      throw new AppError("Month not found", HTTP_STATUS.NOT_FOUND);
    }
    if (!year) {
      throw new AppError("year not found", HTTP_STATUS.NOT_FOUND);
    }

    const newExpense = this.expenseRepo.create({
      ...data,
      userId: userId,
    });
    await this.expenseRepo.save(newExpense);

    return { data: newExpense };
  };

  updateExpense = async (
    id: string,
    userId: string,
    data: UpdateExpenseInput,
  ) => {
    const [expense, expenseExist, month, year] = await Promise.all([
      this.expenseRepo.findOne({ where: { id, userId: userId } }),
      data.expenseName
        ? this.expenseRepo.findOneBy({ expenseName: data.expenseName })
        : undefined,
      data.monthId ? this.monthRepo.findOneBy({ id: data.monthId }) : undefined,
      data.yearId ? this.yearRepo.findOneBy({ id: data.yearId }) : undefined,
    ]);

    if (!expense) {
      throw new AppError("Data not found", HTTP_STATUS.NOT_FOUND);
    }
    if (expenseExist && expenseExist.id !== id) {
      throw new AppError(
        "Expense's name cannot be duplicate",
        HTTP_STATUS.CONFLICT,
      );
    }
    if (!month && data.monthId !== undefined) {
      throw new AppError("month not found", HTTP_STATUS.NOT_FOUND);
    }
    if (!year && data.yearId !== undefined) {
      throw new AppError("year not found", HTTP_STATUS.NOT_FOUND);
    }

    const updated = await this.expenseRepo.save({
      ...expense,
      ...data,
    });
    return { data: updated };
  };

  deleteExpense = async (id: string, userId: string) => {
    const expense = await this.expenseRepo.findOne({
      where: { id, userId: userId },
    });
    if (!expense) {
      throw new AppError("Data not found", HTTP_STATUS.NOT_FOUND);
    }
    await this.expenseRepo.delete(id);
    return;
  };

  findAllExpense = async (
    userId: string,
    limit: number,
    offset: number,
    expenseName?: string,
    month?: string,
    year?: number,
  ) => {
    const where = {
      userId,
      ...(expenseName && { expenseName: Like(`%${expenseName}%`) }),
      ...(month && { month: { month } }),
      ...(year && { year: { year } }),
    };
    const [expenses, total] = await this.expenseRepo.findAndCount({
      where,
      take: limit,
      skip: offset,
      order: { date: "ASC" },
      relations: { month: true, year: true },
      select: { month: { month: true }, year: { year: true } },
    });

    if (expenses.length === 0) {
      throw new AppError("Data is empty", HTTP_STATUS.NOT_FOUND);
    }

    const totalAmmount = expenses.reduce((sum, data) => sum + data.ammount, 0);
    const ammountTotal = Number(totalAmmount);
    const dataExpense = expenses.map((data) => ({
      ...data,
      ammount: Number(data.ammount),
    }));
    return {
      data: dataExpense,
      ammountTotal,
      meta: { total, limit, offset },
    };
  };

  findExpensesById = async (id: string, userId: string) => {
    const expense = await this.expenseRepo.findOne({
      where: { id, userId: userId },
      relations: { month: true, year: true },
      select: { month: { month: true }, year: { year: true } },
    });
    if (!expense) {
      throw new AppError("Data not found", HTTP_STATUS.NOT_FOUND);
    }
    const ammount = Number(expense.ammount);

    return { data: { ...expense, ammount } };
  };

  findAllForExport = async (userId: string, month?: string, year?: number) => {
    const where = {
      userId,
      ...(month && { month: { month } }),
      ...(year && { year: { year } }),
    };

    const expenses = await this.expenseRepo.find({
      where,
      order: { date: "ASC" },
      relations: { month: true, year: true },
    });

    if (expenses.length === 0) {
      throw new AppError("Data is empty", HTTP_STATUS.NOT_FOUND);
    }

    const data = expenses.map((e) => ({ ...e, ammount: Number(e.ammount) }));
    const ammountTotal = data.reduce((sum, e) => sum + e.ammount, 0);

    return { data, ammountTotal };
  };
}
