import { DataSource } from "typeorm";
import { entities } from "../entities/index.js";
import { betterAuth } from "better-auth";
import { createPool } from "mysql2/promise";

import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  port: Number(process.env.DB_PORT),
  host: process.env.DB_HOST,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  logging: true,
  entities,
  migrations: ["src/configs/migrations/*.ts"],
});

// db connection
export async function dbConnection() {
  try {
    const conn = await AppDataSource.initialize();
    console.log("Database is connected", conn.options.database);
  } catch (error) {
    console.log("Failed connected to database", error);
  }
}

// oauth
export const auth = betterAuth({
  database: createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    timezone: "Z",
  }),
  baseURL: process.env.BASE_URL,
  basePath: "/api/oauth",
  secret: process.env.BETTER_AUTH_SECRET,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  trustedOrigins: [process.env.BASE_URL, process.env.FRONTEND],
  advanced: { useSecureCookies: true },
  user: {
    modelName: "users",
    fields: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  session: { modelName: "auth_session" },
  account: { modelName: "auth_account" },
  verification: { modelName: "auth_verification" },
});

export default auth;
