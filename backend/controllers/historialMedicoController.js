import HistorialMedico from "../models/HistorialMedico.js";

export const getHistorial = async (req, res) => {
  try {
    const [rows] = await HistorialMedico.getAll();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo historial médico" });
  }
};

export const getHistorialById = async (req, res) => {
  try {
    const [rows] = await HistorialMedico.getById(req.params.id);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo historial" });
  }
};

export const crearHistorial = async (req, res) => {
  try {
    await HistorialMedico.create(req.body);
    res.json({ message: "Historial médico añadido" });
  } catch (error) {
    res.status(500).json({ error: "Error creando historial" });
  }
};

export const actualizarHistorial = async (req, res) => {
  try {
    await HistorialMedico.update(req.params.id, req.body);
    res.json({ message: "Historial médico actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error actualizando historial" });
  }
};

export const eliminarHistorial = async (req, res) => {
  try {
    await HistorialMedico.delete(req.params.id);
    res.json({ message: "Historial médico eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error eliminando historial" });
  }
};
