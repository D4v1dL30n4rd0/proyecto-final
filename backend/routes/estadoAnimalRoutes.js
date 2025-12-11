import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";

import {
    obtenerEstados,
    obtenerEstado,
    crearEstado,
    actualizarEstado,
    eliminarEstado
} from "../controllers/estadoAnimalController.js";

const router = Router();

router.get("/", authMiddleware, isAdmin, obtenerEstados);
router.get("/:id", authMiddleware, isAdmin, obtenerEstado);
router.post("/", authMiddleware, isAdmin, crearEstado);
router.put("/:id", authMiddleware, isAdmin, actualizarEstado);
router.delete("/:id", authMiddleware, isAdmin, eliminarEstado);

export default router;
