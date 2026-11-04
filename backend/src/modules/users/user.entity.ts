import { BaseEntity } from "../../entities/base.entity.js";
import { Entity, Column, OneToMany, Relation } from "typeorm";
import { RefreshToken } from "../auth/token.entity.js";
import { Session } from "../auth/session.entity.js";

@Entity("users")
export class Users extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  name: string;

  @Column({ type: "varchar", length: 100 })
  email: string;

  @Column({ type: "varchar", length: 255 })
  password: string;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  balance: number;

  @Column({ name: "last_login", type: "timestamp", nullable: true })
  lastLogin: Date;

  @Column({ name: "is_verified", type: "boolean", nullable: true })
  isVerified: boolean;

  //   relation
  @OneToMany(() => RefreshToken, (token) => token.user)
  refreshToken: Relation<RefreshToken[]>;

  @OneToMany(() => Session, (ses) => ses.user)
  session: Relation<Session[]>;
}
