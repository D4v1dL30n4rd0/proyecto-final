import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";

import {
    obtenerVacunas,
    obtenerVacuna,
    crearVacuna,
    actualizarVacuna,
    eliminarVacuna
} from "../controllers/vacunaController.js";

const router = Router();

router.get("/", authMiddleware, isAdmin, obtenerVacunas);
router.get("/:id", authMiddleware, isAdmin, obtenerVacuna);
router.post("/", authMiddleware, isAdmin, crearVacuna);
router.put("/:id", authMiddleware, isAdmin, actualizarVacuna);
router.delete("/:id", authMiddleware, isAdmin, eliminarVacuna);

export default router;
