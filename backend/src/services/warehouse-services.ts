import Warehouse from "../models/warehouse-models";

export const getAllWarehouses = async () => {
  return await Warehouse.findAll();
};

export const getWarehouseById = async (id: number) => {
  return await Warehouse.findByPk(id);
};

export const createWarehouse = async (data: any) => {
  return await Warehouse.create(data);
};

export const updateWarehouse = async (id: number, data: any) => {
  const warehouse = await Warehouse.findByPk(id);
  if (!warehouse) throw new Error("Warehouse not found");
  return await warehouse.update(data);
};

export const deleteWarehouse = async (id: number) => {
  const warehouse = await Warehouse.findByPk(id);
  if (!warehouse) throw new Error("Warehouse not found");
  await warehouse.destroy();
  return true;
};
