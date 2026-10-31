import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Year } from "./year.entity.js";
import { YearService } from "./year.service.js";
import { YearController } from "./year.controller.js";

const service = new YearService(AppDataSource.getRepository(Year));
const controller = new YearController(service);

const router = Router();

router.post("/", controller.createYear);
router.get("/", controller.findAll);

export default router;
