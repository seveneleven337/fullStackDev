import sequelize from "../config/db";
import Category from "../models/category-models";
import Inventory from "../models/inventary-models";
import Supplier from "../models/supplier-models";
import Warehouse from "../models/warehouse-models";

export async function seedInventory() {
  try {
    await sequelize.sync({ force: true });

    const inventoryItems = [
      {
        sku: "102345",
        name: "MacBook Pro 14",
        description: "Laptop with M1 Pro chip",
        quantity: 150,
        price: 1999.99,
        category: 1,
        location: "Warehouse 1",
        supplier_id: 1,
        status: true,
      },
      {
        sku: "204876",
        name: "Surface Laptop 4",
        description: "Ultrathin laptop with Windows 11",
        quantity: 220,
        price: 1599.99,
        category: 1,
        location: "Warehouse 2",
        supplier_id: 2,
        status: true,
      },
      {
        sku: "309876",
        name: "Galaxy S23",
        description: "Latest generation Android smartphone",
        quantity: 180,
        price: 899.99,
        category: 2,
        location: "Warehouse 3",
        supplier_id: 3,
        status: true,
      },
      {
        sku: "408765",
        name: "PlayStation 5",
        description: "Next-gen gaming console",
        quantity: 140,
        price: 499.99,
        category: 3,
        location: "Warehouse 1",
        supplier_id: 4,
        status: true,
      },
      {
        sku: "501234",
        name: "ThinkPad X1 Carbon",
        description: "Ultralight business laptop",
        quantity: 170,
        price: 1799.99,
        category: 1,
        location: "Warehouse 2",
        supplier_id: 5,
        status: true,
      },
      {
        sku: "602345",
        name: "HP Spectre x360",
        description: "Premium convertible with touchscreen",
        quantity: 130,
        price: 1399.99,
        category: 1,
        location: "Warehouse 3",
        supplier_id: 6,
        status: true,
      },
      {
        sku: "703210",
        name: "Dell XPS 13",
        description: "Compact and powerful laptop",
        quantity: 190,
        price: 1499.99,
        category: 1,
        location: "Warehouse 1",
        supplier_id: 7,
        status: true,
      },
      {
        sku: "804567",
        name: "Asus ROG Zephyrus G14",
        description: "Gaming laptop with Ryzen and RTX",
        quantity: 210,
        price: 1699.99,
        category: 4,
        location: "Warehouse 2",
        supplier_id: 8,
        status: true,
      },
      {
        sku: "905432",
        name: "Acer Predator Helios 300",
        description: "High performance gaming laptop",
        quantity: 175,
        price: 1499.99,
        category: 4,
        location: "Warehouse 3",
        supplier_id: 9,
        status: true,
      },
      {
        sku: "106789",
        name: "Logitech MX Master 3",
        description: "Ergonomic wireless mouse",
        quantity: 300,
        price: 99.99,
        category: 5,
        location: "Warehouse 1",
        supplier_id: 10,
        status: true,
      },
      {
        sku: "207654",
        name: "iPad Pro",
        description: "Tablet with Liquid Retina XDR display",
        quantity: 250,
        price: 1099.99,
        category: 6,
        location: "Warehouse 2",
        supplier_id: 1,
        status: true,
      },
      {
        sku: "308765",
        name: "Surface Pro 8",
        description: "Convertible tablet with detachable keyboard",
        quantity: 190,
        price: 1299.99,
        category: 6,
        location: "Warehouse 3",
        supplier_id: 2,
        status: true,
      },
      {
        sku: "409876",
        name: "Galaxy Tab S8",
        description: "High performance Android tablet",
        quantity: 160,
        price: 899.99,
        category: 6,
        location: "Warehouse 1",
        supplier_id: 3,
        status: true,
      },
      {
        sku: "510987",
        name: "Sony WH-1000XM5",
        description: "Wireless headphones with noise cancellation",
        quantity: 220,
        price: 349.99,
        category: 7,
        location: "Warehouse 2",
        supplier_id: 4,
        status: true,
      },
      {
        sku: "611234",
        name: "Lenovo Legion 5",
        description: "Gaming laptop with RTX graphics",
        quantity: 180,
        price: 1299.99,
        category: 4,
        location: "Warehouse 3",
        supplier_id: 5,
        status: true,
      },
      {
        sku: "712345",
        name: "HP Omen 15",
        description: "Gaming laptop with 144Hz display",
        quantity: 195,
        price: 1399.99,
        category: 4,
        location: "Warehouse 1",
        supplier_id: 6,
        status: true,
      },
      {
        sku: "813456",
        name: "Alienware M15",
        description: "Premium gaming laptop",
        quantity: 130,
        price: 1999.99,
        category: 4,
        location: "Warehouse 2",
        supplier_id: 7,
        status: true,
      },
      {
        sku: "914567",
        name: "Asus ZenBook 14",
        description: "Lightweight ultrabook with solid performance",
        quantity: 175,
        price: 1099.99,
        category: 1,
        location: "Warehouse 3",
        supplier_id: 8,
        status: true,
      },
      {
        sku: "115678",
        name: "Acer Swift 3",
        description: "Affordable lightweight ultrabook",
        quantity: 200,
        price: 899.99,
        category: 1,
        location: "Warehouse 1",
        supplier_id: 9,
        status: true,
      },
      {
        sku: "216789",
        name: "Logitech G Pro X",
        description: "Gaming headset with detachable mic",
        quantity: 280,
        price: 129.99,
        category: 5,
        location: "Warehouse 2",
        supplier_id: 10,
        status: true,
      },
    ];

    const suppliers = [
      { id: 1, name: "Apple" },
      { id: 2, name: "Microsoft" },
      { id: 3, name: "Samsung" },
      { id: 4, name: "Sony" },
      { id: 5, name: "Lenovo" },
      { id: 6, name: "HP" },
      { id: 7, name: "Dell" },
      { id: 8, name: "Asus" },
      { id: 9, name: "Acer" },
      { id: 10, name: "Logitech" },
    ];

    const warehouses = [
      { id: 1, name: "Helsinki", location: "Finland" },
      { id: 2, name: "Vaasa", location: "Finland" },
      { id: 3, name: "Barcelona", location: "Spain" },
    ];

    const categories = [
      { id: 1, name: "Laptops" },
      { id: 2, name: "Smartphones" },
      { id: 3, name: "Consoles" },
      { id: 4, name: "Gaming" },
      { id: 5, name: "Peripherals" },
      { id: 6, name: "Tablets" },
      { id: 7, name: "Audio" },
    ];

    await Supplier.bulkCreate(suppliers);
    await Inventory.bulkCreate(inventoryItems);
    await Warehouse.bulkCreate(warehouses);
    await Category.bulkCreate(categories);

    console.log("Add dummy data to 'inventory'");
  } catch (error) {
    console.error("Error to create seed:", error);
  } finally {
    await sequelize.close();
  }
}
