import { DataSource } from "typeorm";
import { entities } from "../entities/index.js";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  port: Number(process.env.DB_PORT),
  host: process.env.DB_HOST,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  entities,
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
