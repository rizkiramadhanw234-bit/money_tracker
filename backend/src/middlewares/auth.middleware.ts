import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { fromNodeHeaders } from "better-auth/node";
import { authConfig } from "../configs/db.js";

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const bearerToken = req.headers.authorization?.split(" ")[1];
    if (bearerToken) {
      const decoded = jwt.verify(bearerToken, process.env.JWT_SECRET_KEY) as {
        userId: string;
      };
      req.user = decoded;
      return next();
    }

    // better auth
    const session = await authConfig.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (session?.user?.id) {
      req.user = { userId: session.user.id };
      return next();
    }

    res.status(401).json({ message: "Unauthorized" });
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
}
