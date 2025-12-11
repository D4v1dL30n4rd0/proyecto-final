import {
    getAllVacunas,
    getVacunaById,
    createVacuna,
    updateVacuna,
    deleteVacuna
} from "../models/Vacuna.js";

export const obtenerVacunas = async (req, res) => {
    try {
        const [rows] = await getAllVacunas();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener vacunas", error });
    }
};

export const obtenerVacuna = async (req, res) => {
    try {
        const [rows] = await getVacunaById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Vacuna no encontrada" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener vacuna", error });
    }
};

export const crearVacuna = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        await createVacuna({ nombre, descripcion });
        res.json({ message: "Vacuna creada correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear vacuna", error });
    }
};

export const actualizarVacuna = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        await updateVacuna(req.params.id, { nombre, descripcion });
        res.json({ message: "Vacuna actualizada" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar vacuna", error });
    }
};

export const eliminarVacuna = async (req, res) => {
    try {
        await deleteVacuna(req.params.id);
        res.json({ message: "Vacuna eliminada" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar vacuna", error });
    }
};
