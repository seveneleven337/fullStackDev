import { Router } from "express";
import * as CategoryController from "../controllers/category-controllers";

const router = Router();

// GET all categories
router.get("/", CategoryController.getAllCategories);

// GET category by ID
router.get("/:id", CategoryController.getCategoryById);

// POST create new category
router.post("/", CategoryController.createCategory);

// PUT update category by ID
router.put("/:id", CategoryController.updateCategory);

// DELETE category by ID
router.delete("/:id", CategoryController.deleteCategory);

export default router;
