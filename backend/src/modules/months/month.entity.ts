import { BaseEntity } from "../../entities/base.entity.js";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  Relation,
  OneToMany,
} from "typeorm";
import { MonthName } from "./month.enum.js";
import { Year } from "../years/year.entity.js";
import { Expense } from "../expenses/expense.entity.js";

@Entity("month")
export class Month extends BaseEntity {
  @Column({ type: "enum", enum: MonthName })
  month: MonthName | string;

  @ManyToOne(() => Year, (year) => year.month)
  @JoinColumn({ name: "year_id" })
  year: Relation<Year>;

  @Column({ name: "year_id", type: "varchar", length: 36 })
  yearId: string;

  //   relations
  @OneToMany(() => Expense, (ex) => ex.month)
  expense: Relation<Expense[]>;
}
