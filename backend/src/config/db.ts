import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { seedInventory } from "../seeds/seed";

dotenv.config();

const DB_NAME = process.env.MYSQL_DATABASE || "mydb";
const DB_USER = process.env.MYSQL_USER || "root";
const DB_PASSWORD = process.env.MYSQL_PASSWORD || "";
const DB_HOST = process.env.MYSQL_HOST || "localhost";
const DB_PORT = Number(process.env.MYSQL_PORT) || 3306;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "mysql",
  logging: false,
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("Tables synchronized");
    console.log("Database connected successfully");
    seedInventory();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

export default sequelize;
