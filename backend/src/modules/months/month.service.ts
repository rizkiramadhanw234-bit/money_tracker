import { Repository } from "typeorm";
import { Month } from "./month.entity.js";
import { Year } from "../years/year.entity.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";

export class MonthService {
  constructor(
    private readonly monthRepo: Repository<Month>,
    private readonly yearRepo: Repository<Year>,
  ) {}

  findAll = async () => {
    const months = await this.monthRepo.find({
      order: { month: "ASC" },
    });

    return { data: months };
  };

  findMonthById = async (id: string) => {
    const month = await this.monthRepo.findOne({
      where: { id },
    });
    return { data: month };
  };

  createMonth = async (month: string) => {
    const monthField = await this.monthRepo.findOneBy({ month: month });
    if (monthField) {
      throw new AppError("Cannot duplicate month", HTTP_STATUS.CONFLICT);
    }

    const newMonth = this.monthRepo.create({ month: month });
    await this.monthRepo.save(newMonth);
    return { data: newMonth };
  };
}
