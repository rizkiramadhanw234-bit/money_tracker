import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Users } from "./user.entity.js";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const service = new UserService(AppDataSource.getRepository(Users));
const controller = new UserController(service);

const router = Router();

router.get("/me", authMiddleware, controller.findUserById);
router.post("/", controller.createUser);
router.patch("/update-name", authMiddleware, controller.updateNameUser);
router.patch("/update-email", authMiddleware, controller.updateEmail);
router.patch("/update-password", authMiddleware, controller.updatePassword);
router.delete("/me", authMiddleware, controller.deleteUser);

export default router;
