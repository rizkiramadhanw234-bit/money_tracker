import { BaseEntity } from "../../entities/base.entity.js";
import { Entity, Column, ManyToOne, Relation, JoinColumn } from "typeorm";
import { Month } from "../months/month.entity.js";
import { Year } from "../years/year.entity.js";
import { Users } from "../users/user.entity.js";

@Entity("expense")
export class Expense extends BaseEntity {
  @ManyToOne(() => Users)
  @JoinColumn({ name: "user_id" })
  user: Relation<Users>;

  @Column({ name: "user_id", type: "varchar", length: 36 })
  userId: string;

  @Column({ type: "timestamp" })
  date: Date;

  @Column({ name: "expense_name", type: "varchar", length: 255 })
  expenseName: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  description: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => Month, (month) => month.expense)
  @JoinColumn({ name: "month_id" })
  month: Relation<Month>;

  @Column({ name: "month_id", type: "varchar", length: 36 })
  monthId: string;

  @ManyToOne(() => Year, (year) => year.expense)
  @JoinColumn({ name: "year_id" })
  year: Relation<Year>;

  @Column({ name: "year_id", type: "varchar", length: 36 })
  yearId: string;
}
