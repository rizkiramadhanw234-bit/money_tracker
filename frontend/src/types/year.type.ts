import { BaseType } from "./base.type";

export interface YearType extends BaseType {
  year: number;
}

export interface YearRes {
  data: YearType[];
}
