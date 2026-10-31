import { BaseEntity } from "../../entities/base.entity.js";
import { Entity, Column, Relation, OneToMany } from "typeorm";
import { Month } from "../months/month.entity.js";
import { Expense } from "../expenses/expense.entity.js";

@Entity("year")
export class Year extends BaseEntity {
  @Column({ type: "smallint", unique: true })
  year: number;

  @OneToMany(() => Month, (month) => month.year)
  month: Relation<Month[]>;

  @OneToMany(() => Expense, (ex) => ex.year)
  expense: Relation<Expense[]>;
}
