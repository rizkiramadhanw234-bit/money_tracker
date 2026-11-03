import type { BaseType } from "./base.type";
import type { YearType } from "./year.type";

export interface MonthType extends BaseType {
  month: string;
  yearId: string;
  year: YearType;
}

export interface MonthRes {
  data: MonthType[];
}
