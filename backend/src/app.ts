import express from "express";
import inventoryRoutes from "./routes/inventary-routes";
import supplierRoutes from "./routes/supplier-routes";
import warehouseRoutes from "./routes/warehouse-routes";
import categoryRoutes from "./routes/category-routes";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // si usas cookies o tokens
  })
);

app.use(express.json());

// Routes
app.use("/inventory", inventoryRoutes);
app.use("/supplier", supplierRoutes);
app.use("/warehouse", warehouseRoutes);
app.use("/category", categoryRoutes);

export default app;
