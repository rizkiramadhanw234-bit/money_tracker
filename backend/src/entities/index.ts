import { Users } from "../modules/users/user.entity.js";
import { RefreshToken } from "../modules/auth/token.entity.js";
import { Session } from "../modules/auth/session.entity.js";
import { Month } from "../modules/months/month.entity.js";
import { Year } from "../modules/years/year.entity.js";
import { Expense } from "../modules/expenses/expense.entity.js";
import { OtpCode } from "../modules/auth/otp.entity.js";

export const entities = [
  Users,
  RefreshToken,
  Session,
  Month,
  Year,
  Expense,
  OtpCode,
];
