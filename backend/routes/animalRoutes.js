import express from "express";
import {
  crearAnimal,
  listarAnimales,
  obtenerAnimal,
  editarAnimal,
  eliminarAnimal
} from "../controllers/animalController.js";

const router = express.Router();

router.post("/", crearAnimal);
router.get("/", listarAnimales);
router.get("/:id", obtenerAnimal);
router.put("/:id", editarAnimal);
router.delete("/:id", eliminarAnimal);

export default router;
