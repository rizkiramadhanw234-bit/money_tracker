import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Users } from "../users/user.entity.js";
import { RefreshToken } from "../users/token.entity.js";
import { Session } from "../users/session.entity.js";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";

const service = new AuthService(
  AppDataSource.getRepository(Users),
  AppDataSource.getRepository(RefreshToken),
  AppDataSource.getRepository(Session),
);
const controller = new AuthController(service);

const router = Router();

router.post("/login", controller.loginUser);
router.post("/logout", controller.logoutUser);
router.post("/refresh-token", controller.refreshToken);

export default router;
