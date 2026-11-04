import { BaseEntity } from "../../entities/base.entity.js";
import { Users } from "../users/user.entity.js";
import { Entity, Column, ManyToOne, JoinColumn, Relation } from "typeorm";

@Entity("otp_code")
export class OtpCode extends BaseEntity {
  @ManyToOne(() => Users)
  @JoinColumn({ name: "user_id" })
  user: Relation<Users>;

  @Column({ name: "user_id", type: "varchar", length: 36 })
  userId: string;

  @Column({ type: "varchar", length: 100 })
  email: string;

  @Column({ name: "otp_hashed", type: "varchar", length: 255 })
  otpHashed: string;

  @Column({ name: "expired_at", type: "timestamp", nullable: true })
  expiredAt: Date;

  @Column({ name: "is_verified", type: "boolean", nullable: true })
  isVerified: boolean;

  @Column({ type: "int", nullable: true })
  attempt: number;
}
