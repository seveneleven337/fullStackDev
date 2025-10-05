import { Router } from "express";
import * as WarehouseController from "../controllers/warehouse-controllers";

const router = Router();

// GET all warehouses
router.get("/", WarehouseController.getAllWarehouses);

// GET warehouse by ID
router.get("/:id", WarehouseController.getWarehouseById);

// POST create new warehouse
router.post("/", WarehouseController.createWarehouse);

// PUT update warehouse by ID
router.put("/:id", WarehouseController.updateWarehouse);

// DELETE warehouse by ID
router.delete("/:id", WarehouseController.deleteWarehouse);

export default router;
