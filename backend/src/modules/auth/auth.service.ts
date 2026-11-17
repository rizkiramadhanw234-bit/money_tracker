import { Repository } from "typeorm";
import { Users } from "../users/user.entity.js";
import { RefreshToken } from "./token.entity.js";
import { Session } from "./session.entity.js";
import { OtpCode } from "./otp.entity.js";
import { sendOtp } from "../../configs/nodemailer.js";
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
    private readonly otpRepo: Repository<OtpCode>,
  ) {}

  loginUser = async (email: string, password: string) => {
    const user = await this.userRepo.findOneBy({ email: email });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new AppError("Invalid Credentials", HTTP_STATUS.BAD_REQUEST);
    }

    const randomOtp = crypto.randomInt(100000, 1000000).toString();
    const hashedOtp = crypto
      .createHash("sha256")
      .update(randomOtp)
      .digest("hex");

    const generateOtp = this.otpRepo.create({
      userId: user.id,
      email: email,
      otpHashed: hashedOtp,
      expiredAt: new Date(Date.now() + 1000 * 60 * 5),
    });
    await this.otpRepo.save(generateOtp);

    try {
      await sendOtp(email, randomOtp);
    } catch (error) {
      await this.otpRepo.delete(generateOtp.id);
      throw new AppError("failed send OTP", HTTP_STATUS.BAD_REQUEST);
    }

    return;
  };

  findOtpEmail = async (email: string) => {
    const otp = email
      ? await this.otpRepo.findOne({
          where: { email: email },
          order: { createdAt: "DESC" },
        })
      : null;

    if (!otp) {
      throw new AppError("Otp not found", HTTP_STATUS.NOT_FOUND);
    }

    if (otp?.expiredAt < new Date()) {
      throw new AppError("Otp expired", HTTP_STATUS.NOT_FOUND);
    }

    return { data: otp.email };
  };

  verifyOtp = async (
    email: string,
    otp: string,
    ipAddress: string,
    userAgent: string,
  ) => {
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    const [otpCode, user] = await Promise.all([
      this.otpRepo.findOne({
        where: { email, otpHashed: hashedOtp },
      }),
      this.userRepo.findOne({ where: { email } }),
    ]);

    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    if (!otpCode) {
      throw new AppError("Invalid OTP", HTTP_STATUS.BAD_REQUEST);
    }

    if (otpCode?.expiredAt < new Date()) {
      await this.otpRepo.delete(otpCode.id);
      throw new AppError("OTP expired", HTTP_STATUS.BAD_REQUEST);
    }
    await this.otpRepo.delete(otpCode.id);

    await this.userRepo.save({
      ...user,
      lastLogin: new Date(),
      isVerified: true,
      emailVerified: true,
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

    const newToken = this.tokenRepo.create({
      userId: user.id,
      refreshToken: hashedToken,
      expiredAt: expiredAt,
    });
    await this.tokenRepo.save(newToken);

    const newSession = this.sessionRepo.create({
      userId: user.id,
      refreshTokenId: newToken.id,
      userAgent: userAgent,
      ipAddress: ipAddress,
    });
    await this.sessionRepo.save(newSession);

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

    if (!token) {
      throw new AppError("Unauthorized", HTTP_STATUS.UNAUTHORIZED);
    }

    const user = token.user;
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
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

  sendOtp = async (email: string) => {
    const user = await this.userRepo.findOneBy({ email });
    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const randomOtp = crypto.randomInt(100000, 1000000).toString();
    const hashedOtp = crypto
      .createHash("sha256")
      .update(randomOtp)
      .digest("hex");

    const generateOtp = this.otpRepo.create({
      userId: user.id,
      email: email,
      otpHashed: hashedOtp,
      expiredAt: new Date(Date.now() + 1000 * 60 * 5),
    });
    await this.otpRepo.save(generateOtp);

    try {
      await sendOtp(email, randomOtp);
    } catch (error) {
      await this.otpRepo.delete(generateOtp.id);
      throw new AppError("Failed send code OTP", HTTP_STATUS.BAD_REQUEST);
    }

    return;
  };

  newPassword = async (userId: string, password: string) => {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const oldPassword = await bcrypt.compare(password, user.password);
    if (oldPassword) {
      throw new AppError(
        "Password cannot be the same as previous one",
        HTTP_STATUS.BAD_REQUEST,
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await this.userRepo.save({
      ...user,
      password: hashedPassword,
    });

    return;
  };
}
