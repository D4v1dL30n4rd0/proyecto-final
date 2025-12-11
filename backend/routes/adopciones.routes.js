import { Router } from "express";
import {
  getAdopciones,
  getAdopcion,
  crearAdopcion,
  actualizarAdopcion,
  eliminarAdopcion
} from "../controllers/adopcionController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = Router();

// Solo admin puede gestionar adopciones
router.get("/", authMiddleware, roleMiddleware(["admin"]), getAdopciones);
router.get("/:id", authMiddleware, roleMiddleware(["admin"]), getAdopcion);
router.post("/", authMiddleware, roleMiddleware(["admin"]), crearAdopcion);
router.put("/:id", authMiddleware, roleMiddleware(["admin"]), actualizarAdopcion);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), eliminarAdopcion);

export default router;
