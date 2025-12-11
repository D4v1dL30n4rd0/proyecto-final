import {
    getAllEspecies,
    getEspecieById,
    createEspecie,
    updateEspecie,
    deleteEspecie
} from "../models/Especie.js";

export const obtenerEspecies = async (req, res) => {
    try {
        const [rows] = await getAllEspecies();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener especies", error });
    }
};

export const obtenerEspecie = async (req, res) => {
    try {
        const [rows] = await getEspecieById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Especie no encontrada" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener especie", error });
    }
};

export const crearEspecie = async (req, res) => {
    try {
        const { nombre } = req.body;
        await createEspecie({ nombre });
        res.json({ message: "Especie creada correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear especie", error });
    }
};

export const actualizarEspecie = async (req, res) => {
    try {
        const { nombre } = req.body;
        await updateEspecie(req.params.id, { nombre });
        res.json({ message: "Especie actualizada" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar especie", error });
    }
};

export const eliminarEspecie = async (req, res) => {
    try {
        await deleteEspecie(req.params.id);
        res.json({ message: "Especie eliminada" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar especie", error });
    }
};
