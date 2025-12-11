import express from "express";
import {
  listarAnimalVacunas,
  obtenerAnimalVacuna,
  crearAnimalVacuna,
  actualizarAnimalVacuna,
  eliminarAnimalVacuna
} from "../controllers/animalVacunaController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Todos deben haber iniciado sesión y ser admin o refugio
router.get("/", authMiddleware, listarAnimalVacunas);
router.get("/:id_animal/:id_vacuna", authMiddleware, obtenerAnimalVacuna);
router.post("/", authMiddleware, roleMiddleware("admin", "refugio"), crearAnimalVacuna);
router.put("/:id_animal/:id_vacuna", authMiddleware, roleMiddleware("admin", "refugio"), actualizarAnimalVacuna);
router.delete("/:id_animal/:id_vacuna", authMiddleware, roleMiddleware("admin"), eliminarAnimalVacuna);

export default router;
