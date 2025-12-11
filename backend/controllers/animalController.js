import { Animal } from "../models/Animal.js";

export const crearAnimal = async (req, res) => {
  try {
    const id = await Animal.crear(req.body);
    res.json({ ok: true, message: "Animal creado", id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

export const listarAnimales = async (req, res) => {
  try {
    const data = await Animal.listar();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const obtenerAnimal = async (req, res) => {
  try {
    const animal = await Animal.obtenerPorId(req.params.id);
    if (!animal) return res.status(404).json({ error: "Animal no encontrado" });
    res.json(animal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const editarAnimal = async (req, res) => {
  try {
    await Animal.editar(req.params.id, req.body);
    res.json({ ok: true, message: "Animal actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const eliminarAnimal = async (req, res) => {
  try {
    await Animal.eliminar(req.params.id);
    res.json({ ok: true, message: "Animal eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
