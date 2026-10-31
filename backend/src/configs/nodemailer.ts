import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export const sendOtp = (to: string, otp: string) =>
  transporter.sendMail({
    from: `"Your application" <${process.env.SMTP_USER}>`,
    to,
    subject: "Login Code Verification",
    text: `Your OTP Code: ${otp}. It will expired within 5 minutes, don't share it to anyone.`,
    html: `<p>Your OTP Code:</p><h2>${otp}</h2><p>Will expired within 5 minutes.</p>`,
  });
