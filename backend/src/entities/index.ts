import { Users } from "../modules/users/user.entity.js";
import { RefreshToken } from "../modules/users/token.entity.js";
import { Session } from "../modules/users/session.entity.js";

export const entities = [Users, RefreshToken, Session];
