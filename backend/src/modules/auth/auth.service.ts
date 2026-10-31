import { Repository } from "typeorm";
import { Users } from "../users/user.entity.js";
import { RefreshToken } from "../users/token.entity.js";
import { Session } from "../users/session.entity.js";
import { AppError, HTTP_STATUS } from "../../utils/app.error.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { StringValue } from "ms";

export class AuthService {
  constructor(
    private readonly userRepo: Repository<Users>,
    private readonly tokenRepo: Repository<RefreshToken>,
    private readonly sessionRepo: Repository<Session>,
  ) {}

  loginUser = async (
    email: string,
    password: string,
    userAgent: string,
    ipAddress: string,
  ) => {
    const user = await this.userRepo.findOneBy({ email: email });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new AppError("Invalid Credentials", HTTP_STATUS.BAD_REQUEST);
    }

    await this.userRepo.save({
      ...user,
      lastLogin: new Date(),
    });

    const accessToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES as StringValue },
    );

    const tokenRandomString = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(tokenRandomString)
      .digest("hex");
    const expiredAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

    const token = this.tokenRepo.create({
      userId: user.id,
      refreshToken: hashedToken,
      expiredAt: expiredAt,
    });
    await this.tokenRepo.save(token);

    const session = this.sessionRepo.create({
      userId: user.id,
      refreshTokenId: token.id,
      userAgent: userAgent,
      ipAddress: ipAddress,
    });
    await this.sessionRepo.save(session);

    const { password: _, ...dataUser } = user;
    return { accessToken, tokenRandomString, data: dataUser };
  };

  refreshToken = async (refreshToken: string) => {
    if (!refreshToken) {
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const token = await this.tokenRepo.findOne({
      where: { refreshToken: hashedToken },
      relations: { user: true },
    });

    const user = token.user;
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    if (!token) {
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }

    if (token.expiredAt < new Date()) {
      await this.tokenRepo.delete(token.id);
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }

    const accessToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES as StringValue },
    );

    const tokenRandomString = crypto.randomBytes(32).toString("hex");
    const newHashedToken = crypto
      .createHash("sha256")
      .update(tokenRandomString)
      .digest("hex");
    const expiredAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

    await this.tokenRepo.save({
      ...token,
      refreshToken: newHashedToken,
      expiredAt: expiredAt,
    });

    const { password: _, ...dataUser } = user;
    return { accessToken, tokenRandomString, data: dataUser };
  };

  logoutUser = async (refreshToken: string) => {
    if (!refreshToken) {
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }
    const hashedToken = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const token = await this.tokenRepo.findOne({
      where: { refreshToken: hashedToken },
    });
    if (!token) {
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }

    await this.tokenRepo.delete(token.id);
    return;
  };
}
