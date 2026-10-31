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
    });
    await this.userRepo.save(newUser);

    const { password: _, ...dataUser } = newUser;
    return { data: dataUser };
  };

  updateNameUser = async (id: string, name: string) => {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const updated = await this.userRepo.save({
      ...user,
      name: name,
    });

    return { data: updated.name };
  };

  updateEmail = async (id: string, email: string) => {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const updated = await this.userRepo.save({
      ...user,
      email: email,
    });

    return { data: updated.email };
  };

  updatePassword = async (id: string, password: string) => {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const sameAsOldPassword = await bcrypt.compare(user.password, password);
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

  findUserById = async (id: string) => {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const { password: _, ...dataUser } = user;
    return { data: dataUser };
  };

  deleteUser = async (id: string) => {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    await this.userRepo.delete(id);

    return;
  };
}
