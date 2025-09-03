import { Router } from "express";
import * as InventoryController from "../controllers/inventary-controller";

const router = Router();

// GET all inventory items
router.get("/", InventoryController.getAllInventory);

// GET inventory item by ID
router.get("/:id", InventoryController.getInventoryById);

// POST create new inventory item
router.post("/", InventoryController.createInventory);

// PUT update inventory item by ID
router.put("/:id", InventoryController.updateInventory);

// DELETE inventory item by ID
router.delete("/:id", InventoryController.deleteInventory);

export default router;
