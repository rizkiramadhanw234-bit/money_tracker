import type { Request, Response } from "express";
import { UserService } from "./user.service.js";
import type { CreateUserDto } from "./user.validation.js";
import { AppError } from "../../utils/app.error.js";

export class UserController {
  constructor(private readonly userService: UserService) {}

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const formBody = req.body as CreateUserDto;
      const { data } = await this.userService.createUser(formBody);
      res.status(201).json({ message: "User created", data });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };

  updateNameUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.user as { id: string };
      const { name } = req.body as { name: string };
      const { data } = await this.userService.updateNameUser(id, name);
      res.status(200).json({ message: "User name updated", data });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };

  updateEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.user as { id: string };
      const { email } = req.body as { email: string };
      const { data } = await this.userService.updateEmail(id, email);
      res.status(200).json({ message: "User email updated", data });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };

  updatePassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.user as { id: string };
      const { password } = req.body as { password: string };
      await this.userService.updatePassword(id, password);
      res.status(200).json({ message: "User password updated" });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };

  findUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.user as { id: string };
      const { data } = await this.userService.findUserById(id);
      res.status(200).json({ message: "Find user by id", data });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };

  deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.user as { id: string };
      await this.userService.deleteUser(id);
      res.status(200).json({ message: "user deleted" });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ message: error.message });
      } else {
        console.error(error);
        res.status(500).json({ message: "Interval server error" });
      }
    }
  };
}
