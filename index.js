import app from "./src/app.js";
import { sequelize, testConnection } from "./src/config/database.js";

//Importo modelos...
import Usuario from "./src/models/usuario.model.js";
import Categoria from "./src/models/categoria.model.js";
import Ingrediente from "./src/models/ingrediente.model.js";
import Paso from "./src/models/paso.model.js";
import Calificacion from "./src/models/calificacion.model.js";
import Comentario from "./src/models/comentario.model.js";
import Listacompra from "./src/models/listacompra.model.js";
import Receta from "./src/models/receta.model.js";

const startServer = async () => {
  try {
    await testConnection();
    //Relaciones usuario-receta
    Usuario.hasMany(Receta, { foreignKey: "usuarioId" });
    Receta.belongsTo(Usuario, { foreignKey: "usuarioId" });
    //receta-cat
    Receta.hasMany(Paso, { foreignKey: "recetaId" });
    Paso.belongsTo(Receta, { foreignKey: "recetaId" });

    Usuario.hasMany(Calificacion, { foreignKey: "usuarioId" });
    Receta.hasMany(Calificacion, { foreignKey: "recetaId" });
    Calificacion.belongsTo(Receta, { foreignKey: "recetaId" });
    Comentario.belongsTo(Receta, { foreignKey: "recetaId" });

    //listacompra
    Usuario.hasMany(Listacompra, { foreignKey: "usuarioId" });
    Listacompra.belongsTo(Usuario, { foreignKey: "usuarioId" });

    // Crear todas las tablas en MySQL
    await sequelize.sync({ force: false });
    console.log("Tablas sincronizadas");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 App corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("💥 Error fatal:", error);
  }
};

startServer();
