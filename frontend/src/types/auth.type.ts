import type { UserType } from "./user.type";

export interface AuthLoginReq {
  email: string;
  password: string;
}

export interface AuthLoginRes {
  message: string;
  data: string;
}

export interface AuthVerifyOtpReq {
  email: string;
  otp: string;
}

export interface AuthJwtRes {
  message: string;
  accessToken: string;
  data: UserType;
}

export interface OtpRes {
  message: string;
  data: string;
}
