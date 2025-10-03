import express from "express";
import inventoryRoutes from "./routes/inventary-routes";
import supplierRoutes from "./routes/supplier-routes";

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/inventory", inventoryRoutes);
app.use("/supplier", supplierRoutes);

export default app;
