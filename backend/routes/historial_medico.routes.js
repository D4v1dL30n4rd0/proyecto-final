import { Router } from "express";
import {
  getHistorial,
  getHistorialById,
  crearHistorial,
  actualizarHistorial,
  eliminarHistorial
} from "../controllers/historialMedicoController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = Router();

// Solo admin maneja historial médico
router.get("/", authMiddleware, roleMiddleware(["admin"]), getHistorial);
router.get("/:id", authMiddleware, roleMiddleware(["admin"]), getHistorialById);
router.post("/", authMiddleware, roleMiddleware(["admin"]), crearHistorial);
router.put("/:id", authMiddleware, roleMiddleware(["admin"]), actualizarHistorial);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), eliminarHistorial);

export default router;
