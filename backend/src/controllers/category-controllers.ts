import { Request, Response } from "express";
import * as CategoryService from "../services/category-services";

// GET all categories
export const getAllCategories = async (req: Request, res: Response) => {
  const categories = await CategoryService.getAllCategories();
  res.json(categories);
};

// GET category by ID
export const getCategoryById = async (req: Request, res: Response) => {
  const category = await CategoryService.getCategoryById(Number(req.params.id));
  if (!category) return res.status(404).json({ message: "Not found" });
  res.json(category);
};

// POST create new category
export const createCategory = async (req: Request, res: Response) => {
  const category = await CategoryService.createCategory(req.body);
  res.status(201).json(category);
};

// PUT update category by ID
export const updateCategory = async (req: Request, res: Response) => {
  try {
    const category = await CategoryService.updateCategory(
      Number(req.params.id),
      req.body
    );
    res.json(category);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};

// DELETE category by ID
export const deleteCategory = async (req: Request, res: Response) => {
  try {
    await CategoryService.deleteCategory(Number(req.params.id));
    res.json({ message: "Deleted successfully" });
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};
