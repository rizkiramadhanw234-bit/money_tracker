import { Repository } from "typeorm";
import { Users } from "./user.entity.js";
import type { CreateUserDto } from "./user.validation.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";
import bcrypt from "bcrypt";

export class UserService {
  constructor(private readonly userRepo: Repository<Users>) {}

  createUser = async (data: CreateUserDto) => {
    const userExist = await this.userRepo.findOneBy({ email: data.email });
    if (userExist) {
      throw new AppError("this email has been taken", HTTP_STATUS.CONFLICT);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = this.userRepo.create({
      ...data,
      password: hashedPassword,
      isVerified: false,
    });
    await this.userRepo.save(newUser);

    const { password: _, ...dataUser } = newUser;
    return { data: dataUser };
  };

  updateNameUser = async (userId: string, name: string) => {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const updated = await this.userRepo.save({
      ...user,
      name: name,
    });

    return { data: updated.name };
  };

  updatePassword = async (userId: string, password: string) => {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const sameAsOldPassword = await bcrypt.compare(password, user.password);
    if (sameAsOldPassword) {
      throw new AppError(
        "Password cannot be the same as previous one",
        HTTP_STATUS.CONFLICT,
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await this.userRepo.save({
      ...user,
      password: hashedPassword,
    });

    return;
  };

  addBalance = async (userId: string, balance: number) => {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const updated = await this.userRepo.save({
      ...user,
      balance: Number(user.balance) + balance,
    });

    return { data: updated.balance };
  };

  resetBalance = async (userId: string, balance = 0) => {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    await this.userRepo.save({
      ...user,
      balance: balance,
    });
    return;
  };

  findUserById = async (userId: string) => {
    const user = userId
      ? await this.userRepo.findOneBy({ id: userId })
      : undefined;
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const balance = Number(user.balance);

    const { password: _, ...dataUser } = user;
    return { data: { ...dataUser, balance } };
  };

  deleteUser = async (userId: string) => {
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    await this.userRepo.delete(userId);

    return;
  };
}
