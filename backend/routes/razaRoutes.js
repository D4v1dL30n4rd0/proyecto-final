import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";

import {
    obtenerRazas,
    obtenerRaza,
    crearRaza,
    actualizarRaza,
    eliminarRaza
} from "../controllers/razaController.js";

const router = Router();

router.get("/", authMiddleware, isAdmin, obtenerRazas);
router.get("/:id", authMiddleware, isAdmin, obtenerRaza);
router.post("/", authMiddleware, isAdmin, crearRaza);
router.put("/:id", authMiddleware, isAdmin, actualizarRaza);
router.delete("/:id", authMiddleware, isAdmin, eliminarRaza);

export default router;
