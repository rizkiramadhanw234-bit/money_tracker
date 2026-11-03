import type { Request, Response } from "express";
import { MonthService } from "./month.service.js";
import { BaseController } from "../../utils/base.controller.js";

export class MonthController extends BaseController {
  constructor(private readonly service: MonthService) {
    super();
  }

  createMonth = async (req: Request, res: Response): Promise<void> => {
    try {
      const { month } = req.body as { month: string };
      const { data } = await this.service.createMonth(month);
      res.status(201).json({ message: "Month created", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const { data } = await this.service.findAll();
      res.status(201).json({ message: "find all months", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findMonthById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params as { id: string };
      const { data } = await this.service.findMonthById(id);
      res.status(201).json({ message: "find month by id", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
