import { Request, Response } from "express";
import * as InventoryService from "../services/inventary-services";

export const getAllInventory = async (req: Request, res: Response) => {
  const items = await InventoryService.getAllInventory();
  res.json(items);
};

export const getInventoryById = async (req: Request, res: Response) => {
  const item = await InventoryService.getInventoryById(Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
};

export const createInventory = async (req: Request, res: Response) => {
  const item = await InventoryService.createInventory(req.body);
  res.status(201).json(item);
};

export const updateInventory = async (req: Request, res: Response) => {
  try {
    const item = await InventoryService.updateInventory(
      Number(req.params.id),
      req.body
    );
    res.json(item);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};

export const deleteInventory = async (req: Request, res: Response) => {
  try {
    await InventoryService.deleteInventory(Number(req.params.id));
    res.json({ message: "Deleted successfully" });
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};
