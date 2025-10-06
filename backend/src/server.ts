import app from "./app";
import { connectDB } from "./config/db";
import dotenv from "dotenv";
import { seedInventory } from "./seeds/seed";
import initAssociations from "./models/association";

dotenv.config();

const PORT = 4000;

const startServer = async () => {
  await connectDB();
  initAssociations();
  seedInventory();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
