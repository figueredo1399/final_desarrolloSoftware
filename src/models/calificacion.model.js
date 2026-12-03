import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Calificacion = sequelize.define(
  "calificacion",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    puntaje: { type: DataTypes.INTEGER, allowNull: false },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  { tableName: "calificaciones", timestamps: true },
);

export default Calificacion;
