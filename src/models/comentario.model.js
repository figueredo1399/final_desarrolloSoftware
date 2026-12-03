import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Comentario = sequelize.define(
  "comentario",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    texto: { type: DataTypes.TEXT, allowNull: false },
    fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  },
  { tableName: "comentarios", timestamps: true },
);

export default Comentario;
