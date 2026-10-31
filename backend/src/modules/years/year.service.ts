import { Repository } from "typeorm";
import { Year } from "./year.entity.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";

export class YearService {
  constructor(private readonly yearRepo: Repository<Year>) {}

  createYear = async (year: number) => {
    const yearExist = await this.yearRepo.findOneBy({ year: year });
    if (yearExist) {
      throw new AppError("Data exist", HTTP_STATUS.CONFLICT);
    }

    const newData = await this.yearRepo.save({ year: year });
    return { data: newData };
  };

  findAll = async () => {
    const years = await this.yearRepo.find({
      order: { year: "ASC" },
    });

    return { data: years };
  };
}
