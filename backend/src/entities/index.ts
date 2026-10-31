import { Users } from "../modules/users/user.entity.js";
import { RefreshToken } from "../modules/users/token.entity.js";
import { Session } from "../modules/users/session.entity.js";
import { Month } from "../modules/months/month.entity.js";
import { Year } from "../modules/years/year.entity.js";
import { Expense } from "../modules/expenses/expense.entity.js";

export const entities = [Users, RefreshToken, Session, Month, Year, Expense];
