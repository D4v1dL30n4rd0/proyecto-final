import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";

import {
    obtenerEspecies,
    obtenerEspecie,
    crearEspecie,
    actualizarEspecie,
    eliminarEspecie
} from "../controllers/especieController.js";

const router = Router();

router.get("/", authMiddleware, isAdmin, obtenerEspecies);
router.get("/:id", authMiddleware, isAdmin, obtenerEspecie);
router.post("/", authMiddleware, isAdmin, crearEspecie);
router.put("/:id", authMiddleware, isAdmin, actualizarEspecie);
router.delete("/:id", authMiddleware, isAdmin, eliminarEspecie);

export default router;
