import Category from "../models/category-models";

export const getAllCategories = async () => {
  return await Category.findAll();
};

export const getCategoryById = async (id: number) => {
  return await Category.findByPk(id);
};

export const createCategory = async (data: any) => {
  return await Category.create(data);
};

export const updateCategory = async (id: number, data: any) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");
  return await category.update(data);
};

export const deleteCategory = async (id: number) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");
  await category.destroy();
  return true;
};
