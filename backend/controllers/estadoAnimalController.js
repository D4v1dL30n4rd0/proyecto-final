import {
    getAllEstados,
    getEstadoById,
    createEstado,
    updateEstado,
    deleteEstado
} from "../models/EstadoAnimal.js";

export const obtenerEstados = async (req, res) => {
    try {
        const [rows] = await getAllEstados();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener estados", error });
    }
};

export const obtenerEstado = async (req, res) => {
    try {
        const [rows] = await getEstadoById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Estado no encontrado" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener estado", error });
    }
};

export const crearEstado = async (req, res) => {
    try {
        const { descripcion } = req.body;
        await createEstado({ descripcion });
        res.json({ message: "Estado creado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear estado", error });
    }
};

export const actualizarEstado = async (req, res) => {
    try {
        const { descripcion } = req.body;
        await updateEstado(req.params.id, { descripcion });
        res.json({ message: "Estado actualizado" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar estado", error });
    }
};

export const eliminarEstado = async (req, res) => {
    try {
        await deleteEstado(req.params.id);
        res.json({ message: "Estado eliminado" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar estado", error });
    }
};
