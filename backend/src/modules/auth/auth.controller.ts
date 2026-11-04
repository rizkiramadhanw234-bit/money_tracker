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
      await this.authService.loginUser(email, password);

      res.cookie("email", email, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 5,
        secure: process.env.NODE_ENV === "production",
      });
      res.status(200).json({ message: "Code OTP sent" });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findOtpEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.cookies as { email: string };
      const { data } = await this.authService.findOtpEmail(email);
      res.status(200).json({ message: "Find otp email", data });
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

      res.clearCookie("email", {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 5,
        secure: process.env.NODE_ENV === "production",
      });

      res.cookie("refreshToken", tokenRandomString, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV === "production",
      });

      res.status(200).json({ message: "Code OTP verified", accessToken, data });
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

  resetPasswordOtp = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body as { email: string };
      await this.authService.resetPasswordOtp(email);

      console.log(email);
      res.cookie("email", email, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 5,
        secure: process.env.NODE_ENV === "production",
      });
      res.status(200).json({ message: "Code OTP sent" });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  newPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { password } = req.body as { password: string };
      await this.authService.newPassword(userId, password);
      res.status(200).json({ message: "Password updated" });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
