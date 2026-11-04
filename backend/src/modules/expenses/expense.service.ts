import { Like, Repository, DataSource } from "typeorm";
import { Expense } from "./expense.entity.js";
import { Year } from "../years/year.entity.js";
import { Month } from "../months/month.entity.js";
import { Users } from "../users/user.entity.js";
import type { CreateExpenseInput, UpdateExpenseInput } from "./validation.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";

export class ExpenseService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly expenseRepo: Repository<Expense>,
    private readonly userRepo: Repository<Users>,
  ) {}

  createExpense = async (userId: string, data: CreateExpenseInput) => {
    return this.dataSource.transaction(async (manager) => {
      const expenseRepo = manager.getRepository(Expense);
      const monthRepo = manager.getRepository(Month);
      const yearRepo = manager.getRepository(Year);
      const userRepo = manager.getRepository(Users);

      const [user, expense, month, year] = await Promise.all([
        userRepo.findOneBy({ id: userId }),
        expenseRepo.findOneBy({ expenseName: data.expenseName }),
        monthRepo.findOneBy({ id: data.monthId }),
        yearRepo.findOneBy({ id: data.yearId }),
      ]);

      if (!user) {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
      }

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

      await userRepo.decrement({ id: userId }, "balance", Number(data.amount));
      const balanceUser = await userRepo.findOneByOrFail({ id: userId });

      if (Number(balanceUser.balance) < 0) {
        throw new AppError("Not enough balance", HTTP_STATUS.BAD_REQUEST);
      }

      const newExpense = expenseRepo.create({
        ...data,
        userId: userId,
      });
      await expenseRepo.save(newExpense);

      return { data: newExpense };
    });
  };

  updateExpense = async (
    id: string,
    userId: string,
    data: UpdateExpenseInput,
  ) => {
    return this.dataSource.transaction(async (manager) => {
      const expenseRepo = manager.getRepository(Expense);
      const monthRepo = manager.getRepository(Month);
      const yearRepo = manager.getRepository(Year);
      const userRepo = manager.getRepository(Users);

      const [user, expense, expenseExist, month, year] = await Promise.all([
        userRepo.findOneBy({ id: userId }),
        expenseRepo.findOne({ where: { id, userId: userId } }),
        data.expenseName
          ? expenseRepo.findOneBy({ expenseName: data.expenseName })
          : undefined,
        data.monthId ? monthRepo.findOneBy({ id: data.monthId }) : undefined,
        data.yearId ? yearRepo.findOneBy({ id: data.yearId }) : undefined,
      ]);

      if (!user) {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
      }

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

      if (data.amount !== undefined) {
        const ammount = Number(data.amount) - Number(expense.amount);

        if (ammount > 0) {
          await userRepo.decrement({ id: userId }, "balance", ammount);
          const balanceUser = await userRepo.findOneByOrFail({ id: userId });

          if (balanceUser.balance < 0) {
            throw new AppError("Not enough balance", HTTP_STATUS.BAD_REQUEST);
          }
        } else if (ammount < 0) {
          await userRepo.increment(
            { id: userId },
            "balance",
            Math.abs(ammount),
          );
        }
      }

      const updated = await expenseRepo.save({
        ...expense,
        ...data,
      });

      return { data: updated };
    });
  };

  deleteExpense = async (id: string, userId: string) => {
    const expense = await this.expenseRepo.findOne({
      where: { id, userId: userId },
    });
    if (!expense) {
      throw new AppError("Data not found", HTTP_STATUS.NOT_FOUND);
    }
    await this.expenseRepo.delete(id);
    await this.userRepo.increment({ id: userId }, "balance", expense.amount);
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

    const totalAmount = expenses.reduce(
      (sum, data) => sum + Number(data.amount),
      0,
    );

    const dataExpense = expenses.map((data) => ({
      ...data,
      amount: Number(data.amount),
    }));
    return {
      data: dataExpense,
      totalAmount,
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
    const amount = Number(expense.amount);

    return { data: { ...expense, amount } };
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

    const data = expenses.map((e) => ({ ...e, amount: Number(e.amount) }));
    const ammountTotal = data.reduce((sum, e) => sum + e.amount, 0);

    return { data, ammountTotal };
  };
}
