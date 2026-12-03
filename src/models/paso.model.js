import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Paso = sequelize.define(
  "paso",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    numero: { type: DataTypes.INTEGER, allowNull: false },
    instruccion: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "pasos", timestamps: true },
);

export default Paso;
