import { BaseEntity } from "../../entities/base.entity.js";
import { Users } from "../users/user.entity.js";
import { RefreshToken } from "./token.entity.js";
import { Entity, Column, ManyToOne, JoinColumn, Relation } from "typeorm";

@Entity("session")
export class Session extends BaseEntity {
  @ManyToOne(() => Users, (user) => user.session, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user: Relation<Users>;

  @Column({ name: "user_id", type: "varchar", length: 36 })
  userId: string;

  @ManyToOne(() => RefreshToken, (token) => token.session, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "refresh_token_id" })
  refreshToken: Relation<RefreshToken>;

  @Column({ name: "refresh_token_id", type: "varchar", length: 36 })
  refreshTokenId: string;

  @Column({ name: "user_agent", type: "varchar", length: 255, nullable: true })
  userAgent: string;

  @Column({ name: "ip_address", type: "varchar", length: 255, nullable: true })
  ipAddress: string;
}
