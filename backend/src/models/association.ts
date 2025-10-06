import Inventory from "./inventary-models";
import Supplier from "./supplier-models";
import Warehouse from "./warehouse-models";
import Category from "./category-models";

export default function initAssociations() {
  Supplier.hasMany(Inventory, { foreignKey: "supplier_id", as: "inventories" });
  Inventory.belongsTo(Supplier, { foreignKey: "supplier_id", as: "supplier" });

  Category.hasMany(Inventory, { foreignKey: "category_id", as: "inventories" });
  Inventory.belongsTo(Category, { foreignKey: "category_id", as: "category" });

  Warehouse.hasMany(Inventory, {
    foreignKey: "location_id",
    as: "inventories",
  });
  Inventory.belongsTo(Warehouse, {
    foreignKey: "location_id",
    as: "warehouse",
  });

  console.log("All model associations initialized");
}
