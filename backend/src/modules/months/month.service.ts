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
      relations: { year: true },
      select: { year: { year: true } },
    });

    return { data: months };
  };

  findMonthById = async (id: string) => {
    const month = await this.monthRepo.findOne({
      where: { id },
      relations: { year: true },
      select: { year: { year: true } },
    });
    return { data: month };
  };

  createMonth = async (month: string, yearId: string) => {
    const [monthField, year] = await Promise.all([
      this.monthRepo.findOneBy({ month: month }),
      this.yearRepo.findOneBy({ id: yearId }),
    ]);
    if (!monthField) {
      throw new AppError("this field is required", HTTP_STATUS.CONFLICT);
    }
    if (!year) {
      throw new AppError("Year not found", HTTP_STATUS.NOT_FOUND);
    }
    const newMonth = this.monthRepo.create({ month: month, yearId: yearId });
    await this.monthRepo.save(newMonth);
    return { data: newMonth };
  };
}
