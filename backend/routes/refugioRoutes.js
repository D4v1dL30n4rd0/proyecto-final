import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js"; 
import { isAdmin } from "../middlewares/roleMiddleware.js";

import {
    obtenerRefugios,
    obtenerRefugio,
    crearRefugio,
    actualizarRefugio,
    eliminarRefugio
} from "../controllers/refugioController.js";

const router = Router();

router.get("/", authMiddleware, isAdmin, obtenerRefugios);
router.get("/:id", authMiddleware, isAdmin, obtenerRefugio);
router.post("/", authMiddleware, isAdmin, crearRefugio);
router.put("/:id", authMiddleware, isAdmin, actualizarRefugio);
router.delete("/:id", authMiddleware, isAdmin, eliminarRefugio);

export default router;
