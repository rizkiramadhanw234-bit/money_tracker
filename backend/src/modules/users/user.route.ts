import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Users } from "./user.entity.js";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validateBody } from "../../middlewares/zod.middleware.js";
import {
  createUserSchema,
  updateNameSchema,
  updateEmailSchema,
  updatePasswordSchema,
} from "./user.validation.js";

const service = new UserService(AppDataSource.getRepository(Users));
const controller = new UserController(service);

const router = Router();

router.get("/me", authMiddleware, controller.findUserById);
router.patch("/balance", authMiddleware, controller.addBalance);
router.post("/", validateBody(createUserSchema), controller.createUser);
router.patch(
  "/update-name",
  validateBody(updateNameSchema),
  authMiddleware,
  controller.updateNameUser,
);
router.patch(
  "/update-email",
  authMiddleware,
  validateBody(updateEmailSchema),
  controller.updateEmail,
);
router.patch(
  "/update-password",
  authMiddleware,
  validateBody(updatePasswordSchema),
  controller.updatePassword,
);
router.delete("/me", authMiddleware, controller.deleteUser);

export default router;
