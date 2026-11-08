import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 1000 * 60 * 15,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Try again later.",
  },
});
