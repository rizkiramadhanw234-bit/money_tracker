import type { Request, Response } from "express";
import { UserService } from "./user.service.js";
import type { CreateUserDto } from "./user.validation.js";
import { BaseController } from "../../utils/base.controller.js";

export class UserController extends BaseController {
  constructor(private readonly userService: UserService) {
    super();
  }

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const formBody = req.body as CreateUserDto;
      const { data } = await this.userService.createUser(formBody);
      res.status(201).json({ message: "User created", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateNameUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { name } = req.body as { name: string };
      const { data } = await this.userService.updateNameUser(userId, name);
      res.status(200).json({ message: "User name updated", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { email } = req.body as { email: string };
      const { data } = await this.userService.updateEmail(userId, email);
      res.status(200).json({ message: "User email updated", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updatePassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { password } = req.body as { password: string };
      await this.userService.updatePassword(userId, password);
      res.status(200).json({ message: "User password updated" });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  addBalance = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { balance } = req.body as { balance: number };
      const { data } = await this.userService.addBalance(userId, balance);
      res.status(200).json({ message: "Balance added", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  findUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      const { data } = await this.userService.findUserById(userId);
      res.status(200).json({ message: "Find user by id", data });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.user as { userId: string };
      await this.userService.deleteUser(userId);
      res.status(200).json({ message: "user deleted" });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
