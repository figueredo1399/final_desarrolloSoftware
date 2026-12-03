import { Router } from "express";
import Receta from "../models/receta.model.js";

const router = Router();

//GET
router.get("/", async (req, res) => {
  try {
    const recetas = await Receta.findAll();
    res.status(200).json(recetas);
  } catch (error) {
    res.status(500).json({
      error: "Error al obtener recetas",
      detalle: error.message,
    });
  }
});
//Receta x ID
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const receta = await Receta.findByPk(id);

    if (receta) {
      res.status(200).json(receta);
    } else {
      res.status(404).json({ mensaje: "receta no encontrado" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error al buscar  receta", detalle: error.message });
  }
});

//POST
router.post("/", async (req, res) => {
  try {
    //creo el nuevo receta con datos que vienen del body
    const nuevaReceta = await Receta.create(req.body);
    res.status(201).json(nuevaReceta);
  } catch (error) {
    res.status(400).json({
      error: "Error al crear Receta",
      detalle: error.message,
    });
  }
});

//PUT
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const receta = await Receta.findByPk(id);

    if (receta) {
      await receta.update(req.body);
      res.status(200).json(receta);
    } else {
      res
        .status(404)
        .json({ mensaje: "receta no encontrado para actualizar" });
    }
  } catch (error) {
    res
      .status(400)
      .json({ error: "error al actualizar", detalle: error.message });
  }
});

//DELETE
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const receta = await Receta.findByPk(id);

    if (receta) {
      await receta.destroy();
      res.status(200).json({ mensaje: "Receta ELIMINADA" });
    } else {
      res.status(404).json({ mensaje: "Receta no encontrado para eliminar" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error al eliminar Receta", detalle: error.message });
  }
});

export default router;
