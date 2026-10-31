import { Router } from "express";
import { AppDataSource } from "../../configs/db.js";
import { Month } from "./month.entity.js";
import { Year } from "../years/year.entity.js";
import { MonthController } from "./month.controller.js";
import { MonthService } from "./month.service.js";

const service = new MonthService(
  AppDataSource.getRepository(Month),
  AppDataSource.getRepository(Year),
);
const controller = new MonthController(service);

const router = Router();

router.get("/", controller.findAll);
router.get("/:id", controller.findMonthById);
router.post("/", controller.createMonth);

export default router;
