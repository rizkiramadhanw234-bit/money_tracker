import type { Request, Response } from "express";
import { AuthService } from "./auth.service.js";
import { BaseController } from "../../utils/base.controller.js";

export class AuthController extends BaseController {
  constructor(private readonly authService: AuthService) {
    super();
  }

  userLogin = async (req: Request, res: Response): Promise<void> => {
    try {
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
