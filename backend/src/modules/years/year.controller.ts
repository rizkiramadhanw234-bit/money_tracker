import type { Request, Response } from "express";
import { YearService } from "./year.service.js";
import { BaseController } from "../../utils/base.controller.js";

export class YearController extends BaseController {
  constructor(private readonly service: YearService) {
    super();
  }

  createYear = async (req: Request, res: Response): Promise<void> => {
    try {
      const { year } = req.body as { year: number };
      const { data } = await this.service.createYear(year);
      res.status(201).json({ message: "year created", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findAll = async (_req: Request, res: Response): Promise<void> => {
    try {
      const { data } = await this.service.findAll();
      res.status(200).json({ message: "find all years", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
