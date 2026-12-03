import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Receta = sequelize.define(
  "receta",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    titulo: { type: DataTypes.STRING, allowNull: false },
    descripcion: { type: DataTypes.STRING, allowNull: false },
    tiempoPreparacion: { type: DataTypes.INTEGER, allowNull: false },
    tiempoCoccion: { type: DataTypes.INTEGER, allowNull: false },
    dificultad: {
      type: DataTypes.ENUM("fácil, medio, difícil"),
      allowNull: false,
      defaultValue: "facil",
    },
    usuarioId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "receta", timestamps: true },
);

export default Receta;
