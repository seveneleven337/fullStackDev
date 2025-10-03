import { Router } from "express";
import * as SupplierController from "../controllers/supplier-controllers";

const router = Router();

// GET all suppliers
router.get("/", SupplierController.getAllSuppliers);

// GET supplier by ID
router.get("/:id", SupplierController.getSupplierById);

// POST create new supplier
router.post("/", SupplierController.createSupplier);

// PUT update supplier by ID
router.put("/:id", SupplierController.updateSupplier);

// DELETE supplier by ID
router.delete("/:id", SupplierController.deleteSupplier);

export default router;
