import { BaseEntity } from "../../entities/base.entity.js";
import { Users } from "../users/user.entity.js";
import { Session } from "./session.entity.js";
import {
  Entity,
  Column,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Relation,
} from "typeorm";

@Entity("refresh_token")
export class RefreshToken extends BaseEntity {
  @ManyToOne(() => Users, (user) => user.refreshToken, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user: Relation<Users>;

  @Column({ name: "user_id", type: "varchar", length: 36 })
  userId: string;

  @Column({ name: "refresh_token", type: "varchar", length: 255, unique: true })
  refreshToken: string;

  @Column({ name: "expired_at", type: "timestamp" })
  expiredAt: Date;

  //relation
  @OneToMany(() => Session, (ses) => ses.refreshToken)
  session: Relation<Session[]>;
}
