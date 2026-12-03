import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Listacompra = sequelize.define(
  "listacompra",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "listacompras", timestamps: true },
);

export default Listacompra;
