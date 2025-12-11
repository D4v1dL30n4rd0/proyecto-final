import Adopcion from "../models/Adopcion.js";

export const getAdopciones = async (req, res) => {
  try {
    const [rows] = await Adopcion.getAll();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo adopciones" });
  }
};

export const getAdopcion = async (req, res) => {
  try {
    const [rows] = await Adopcion.getById(req.params.id);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo adopción" });
  }
};

export const crearAdopcion = async (req, res) => {
  try {
    await Adopcion.create(req.body);
    res.json({ message: "Adopción registrada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error creando adopción" });
  }
};

export const actualizarAdopcion = async (req, res) => {
  try {
    await Adopcion.update(req.params.id, req.body);
    res.json({ message: "Adopción actualizada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error actualizando adopción" });
  }
};

export const eliminarAdopcion = async (req, res) => {
  try {
    await Adopcion.delete(req.params.id);
    res.json({ message: "Adopción eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error eliminando adopción" });
  }
};
