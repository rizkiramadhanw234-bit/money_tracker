import "reflect-metadata";
import express, { Request, Response } from "express";
import compression from "compression";
import cors from "cors";
import cookeParser from "cookie-parser";
import path from "node:path";
import helmet from "helmet";

import { dbConnection } from "./configs/db.js";
// routes
import userRouter from "./modules/users/user.route.js";
import authRouter from "./modules/auth/auth.route.js";

dbConnection();
const app = express();

app.use(compression());
app.use(cookeParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({ origin: process.env.FRONTEND, credentials: true }));
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

//api server
app.get("/", (_req: Request, res: Response) => {
  res.send("Welcome!");
});

// routes
app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);

// not found
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
