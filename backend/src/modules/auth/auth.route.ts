import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Users } from "../users/user.entity.js";
import { RefreshToken } from "./token.entity.js";
import { Session } from "./session.entity.js";
import { OtpCode } from "./otp.entity.js";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";
import { validateBody } from "../../middlewares/zod.middleware.js";
import { updatePasswordSchema } from "../users/user.validation.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authLimiter } from "../../middlewares/auth.limiter.js";

const service = new AuthService(
  AppDataSource.getRepository(Users),
  AppDataSource.getRepository(RefreshToken),
  AppDataSource.getRepository(Session),
  AppDataSource.getRepository(OtpCode),
);
const controller = new AuthController(service);

const router = Router();

router.get("/otp", controller.findOtpEmail);

router.post("/login", authLimiter, controller.loginUser);
router.post("/verify", authLimiter, controller.verifyOtp);
router.post("/logout", controller.logoutUser);
router.post("/refresh-token", controller.refreshToken);

router.post("/reset-password", controller.resetPasswordOtp);
router.patch(
  "/new-password",
  authMiddleware,
  validateBody(updatePasswordSchema),
  controller.newPassword,
);

export default router;
