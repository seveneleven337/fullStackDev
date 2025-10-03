import { DataTypes } from "sequelize";
import sequelize from "../config/db";

const Supplier = sequelize.define(
  "Supplier",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "suppliers",
    timestamps: false,
  }
);

export default Supplier;
