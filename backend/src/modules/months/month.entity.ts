import { BaseEntity } from "../../entities/base.entity.js";
import { Column, Entity, Relation, OneToMany } from "typeorm";
import { MonthName } from "./month.enum.js";
import { Expense } from "../expenses/expense.entity.js";

@Entity("month")
export class Month extends BaseEntity {
  @Column({ type: "enum", enum: MonthName })
  month: MonthName | string;

  //   relations
  @OneToMany(() => Expense, (ex) => ex.month)
  expense: Relation<Expense[]>;
}
