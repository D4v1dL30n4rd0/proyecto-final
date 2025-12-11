import {
    getAllRefugios,
    getRefugioById,
    createRefugio,
    updateRefugio,
    deleteRefugio
} from "../models/Refugio.js";

export const obtenerRefugios = async (req, res) => {
    try {
        const [rows] = await getAllRefugios();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener refugios", error });
    }
};

export const obtenerRefugio = async (req, res) => {
    try {
        const [rows] = await getRefugioById(req.params.id);
        if (rows.length === 0) return res.status(404).json({ message: "Refugio no encontrado" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener refugio", error });
    }
};

export const crearRefugio = async (req, res) => {
    try {
        const { nombre, direccion, telefono, correo, id_usuario } = req.body;

        await createRefugio({ nombre, direccion, telefono, correo, id_usuario });

        res.json({ message: "Refugio creado exitosamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear refugio", error });
    }
};

export const actualizarRefugio = async (req, res) => {
    try {
        const { nombre, direccion, telefono, correo } = req.body;

        await updateRefugio(req.params.id, { nombre, direccion, telefono, correo });

        res.json({ message: "Refugio actualizado" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar refugio", error });
    }
};

export const eliminarRefugio = async (req, res) => {
    try {
        await deleteRefugio(req.params.id);
        res.json({ message: "Refugio eliminado" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar refugio", error });
    }
};
