import express from "express";
import inventoryRoutes from "./routes/inventary-routes";

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/inventory", inventoryRoutes);

export default app;
