import express from "express";
import inventoryRoutes from "./routes/inventary-routes";
import supplierRoutes from "./routes/supplier-routes";
import warehouseRoutes from "./routes/warehouse-routes";
import categoryRoutes from "./routes/category-routes";

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/inventory", inventoryRoutes);
app.use("/supplier", supplierRoutes);
app.use("/warehouse", warehouseRoutes);
app.use("/category", categoryRoutes);

export default app;
