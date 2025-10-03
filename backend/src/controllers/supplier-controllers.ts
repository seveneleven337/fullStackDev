import { Request, Response } from "express";
import * as SupplierService from "../services/supplier-services";

export const getAllSuppliers = async (req: Request, res: Response) => {
  try {
    const suppliers = await SupplierService.getAllSuppliers();
    res.json(suppliers);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getSupplierById = async (req: Request, res: Response) => {
  try {
    const supplier = await SupplierService.getSupplierById(
      Number(req.params.id)
    );
    if (!supplier)
      return res.status(404).json({ message: "Supplier not found" });
    res.json(supplier);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createSupplier = async (req: Request, res: Response) => {
  try {
    const newSupplier = await SupplierService.createSupplier(req.body);
    res.status(201).json(newSupplier);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateSupplier = async (req: Request, res: Response) => {
  try {
    const updatedSupplier = await SupplierService.updateSupplier(
      Number(req.params.id),
      req.body
    );
    res.json(updatedSupplier);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

export const deleteSupplier = async (req: Request, res: Response) => {
  try {
    await SupplierService.deleteSupplier(Number(req.params.id));
    res.json({ message: "Supplier deleted successfully" });
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};
