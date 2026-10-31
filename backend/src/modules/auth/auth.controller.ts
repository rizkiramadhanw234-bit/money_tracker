import type { Request, Response } from "express";
import { AuthService } from "./auth.service.js";
import { BaseController } from "../../utils/base.controller.js";

export class AuthController extends BaseController {
  constructor(private readonly authService: AuthService) {
    super();
  }

  loginUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body as {
        email: string;
        password: string;
      };
      const { data } = await this.authService.loginUser(email, password);
      res.status(200).json({ message: "Code OTP sent", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  verifyOtp = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, otp } = req.body as { email: string; otp: string };
      const { accessToken, tokenRandomString, data } =
        await this.authService.verifyOtp(
          email,
          otp,
          req.ip as string,
          req.headers["user-agent"] as string,
        );

      res.cookie("refreshToken", tokenRandomString, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV === "production",
      });
      res.status(200).json({ message: "user logged in", accessToken, data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = req.cookies as { refreshToken: string };
      const { accessToken, tokenRandomString, data } =
        await this.authService.refreshToken(refreshToken);

      res.cookie("refreshToken", tokenRandomString, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV === "production",
      });
      res.status(200).json({ message: "new refresh token", accessToken, data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  logoutUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = req.cookies as { refreshToken: string };
      await this.authService.logoutUser(refreshToken);

      res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV === "production",
      });
      res.status(200).json({ message: "User logged out" });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
