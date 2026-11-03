import { BaseEntity } from "../../entities/base.entity.js";
import { Entity, Column, Relation, OneToMany } from "typeorm";
import { Expense } from "../expenses/expense.entity.js";

@Entity("year")
export class Year extends BaseEntity {
  @Column({ type: "smallint", unique: true })
  year: number;

  @OneToMany(() => Expense, (ex) => ex.year)
  expense: Relation<Expense[]>;
}
