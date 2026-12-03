import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Ingrediente = sequelize.define(
  "ingrediente",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false }, 
  },
  { tableName: "ingredientes", timestamps: true },
);

export default Ingrediente;
