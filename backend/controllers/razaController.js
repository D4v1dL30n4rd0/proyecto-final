import {
    getAllRazas,
    getRazaById,
    createRaza,
    updateRaza,
    deleteRaza
} from "../models/Raza.js";

export const obtenerRazas = async (req, res) => {
    try {
        const [rows] = await getAllRazas();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener razas", error });
    }
};

export const obtenerRaza = async (req, res) => {
    try {
        const [rows] = await getRazaById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Raza no encontrada" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener raza", error });
    }
};

export const crearRaza = async (req, res) => {
    try {
        const { nombre, id_especie } = req.body;
        await createRaza({ nombre, id_especie });
        res.json({ message: "Raza creada correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear raza", error });
    }
};

export const actualizarRaza = async (req, res) => {
    try {
        const { nombre, id_especie } = req.body;
        await updateRaza(req.params.id, { nombre, id_especie });
        res.json({ message: "Raza actualizada" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar raza", error });
    }
};

export const eliminarRaza = async (req, res) => {
    try {
        await deleteRaza(req.params.id);
        res.json({ message: "Raza eliminada" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar raza", error });
    }
};
