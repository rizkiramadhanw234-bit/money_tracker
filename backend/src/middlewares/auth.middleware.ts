import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const headers = req.headers.authorization;
    if (!headers) {
      return res.status(404).json({ message: "Unauthorized" });
    }
    const token = headers.split(" ")[1];
    if (!token) {
      return res.status(404).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(404).json({ message: "Unauthorized" });
  }
}
