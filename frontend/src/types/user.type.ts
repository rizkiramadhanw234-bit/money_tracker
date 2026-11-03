import type { BaseType } from "./base.type";

export interface UserType extends BaseType {
  name: string;
  email: string;
  balance: number;
  lastLogin: string;
  isVerified: boolean;
}

export interface UserReq {
  name: string;
  email: string;
  password: string;
}

export interface UserRes {
  message: string;
  data: UserType;
}
