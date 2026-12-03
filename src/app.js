import express from "express";
import cors from "cors";
import morgan from "morgan";
import recetaRouthes from "./routes/receta.routes.js";

const app = express();
app.use(cors());
app.use(morgan("dev")); 
app.use(express.json()); 

app.use("/recetas",recetaRouthes);

export default app;
