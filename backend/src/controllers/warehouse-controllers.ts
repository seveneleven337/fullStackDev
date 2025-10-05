import { Request, Response } from "express";
import * as WarehouseService from "../services/warehouse-services";

export const getAllWarehouses = async (req: Request, res: Response) => {
  try {
    const warehouses = await WarehouseService.getAllWarehouses();
    res.json(warehouses);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getWarehouseById = async (req: Request, res: Response) => {
  try {
    const warehouse = await WarehouseService.getWarehouseById(
      Number(req.params.id)
    );
    if (!warehouse)
      return res.status(404).json({ message: "Warehouse not found" });
    res.json(warehouse);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createWarehouse = async (req: Request, res: Response) => {
  try {
    const newWarehouse = await WarehouseService.createWarehouse(req.body);
    res.status(201).json(newWarehouse);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateWarehouse = async (req: Request, res: Response) => {
  try {
    const updatedWarehouse = await WarehouseService.updateWarehouse(
      Number(req.params.id),
      req.body
    );
    res.json(updatedWarehouse);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

export const deleteWarehouse = async (req: Request, res: Response) => {
  try {
    await WarehouseService.deleteWarehouse(Number(req.params.id));
    res.json({ message: "Warehouse deleted successfully" });
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};
