import { AnimalVacuna } from "../models/AnimalVacuna.js";

export const listarAnimalVacunas = async (req, res) => {
  try {
    const data = await AnimalVacuna.listar();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const obtenerAnimalVacuna = async (req, res) => {
  try {
    const { id_animal, id_vacuna } = req.params;
    const data = await AnimalVacuna.obtener(id_animal, id_vacuna);

    if (!data) return res.status(404).json({ error: "Registro no encontrado" });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const crearAnimalVacuna = async (req, res) => {
  try {
    const result = await AnimalVacuna.crear(req.body);
    res.json({ message: "Registro creado", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const actualizarAnimalVacuna = async (req, res) => {
  try {
    const { id_animal, id_vacuna } = req.params;
    const { fecha_aplicacion } = req.body;

    const result = await AnimalVacuna.actualizar(id_animal, id_vacuna, fecha_aplicacion);
    res.json({ message: "Registro actualizado", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const eliminarAnimalVacuna = async (req, res) => {
  try {
    const { id_animal, id_vacuna } = req.params;

    const result = await AnimalVacuna.eliminar(id_animal, id_vacuna);
    res.json({ message: "Registro eliminado", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
