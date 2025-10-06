import Category from "../models/category-models";
import Inventory from "../models/inventary-models";
import Supplier from "../models/supplier-models";
import Warehouse from "../models/warehouse-models";

export const getAllInventory = async () => {
  return await Inventory.findAll({
    include: [
      { model: Supplier, as: "supplier" },
      { model: Category, as: "category" },
      { model: Warehouse, as: "warehouse" },
    ],
  });
};

export const getInventoryById = async (id: number) => {
  return await Inventory.findByPk(id, {
    include: [
      { model: Supplier, as: "supplier" },
      { model: Category, as: "category" },
      { model: Warehouse, as: "warehouse" },
    ],
  });
};

export const createInventory = async (data: any) => {
  return await Inventory.create(data);
};

export const updateInventory = async (id: number, data: any) => {
  const item = await Inventory.findByPk(id);
  if (!item) throw new Error("Inventory item not found");
  return await item.update(data);
};

export const deleteInventory = async (id: number) => {
  const item = await Inventory.findByPk(id);
  if (!item) throw new Error("Inventory item not found");
  await item.destroy();
  return true;
};
