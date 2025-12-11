import db from "../database/db.js";

const HistorialMedico = {

  getAll: () => {
    return db.query(`
      SELECT h.id_historial,
             h.fecha,
             h.descripcion,
             h.veterinario,
             h.id_animal,
             a.nombre AS animal
      FROM historial_medico h
      INNER JOIN animales a ON h.id_animal = a.id_animal
      ORDER BY h.id_historial DESC
    `);
  },

  getById: (id) => {
    return db.query("SELECT * FROM historial_medico WHERE id_historial = ?", [id]);
  },

  create: (data) => {
    const { id_animal, fecha, descripcion, veterinario } = data;
    return db.query(
      `INSERT INTO historial_medico (id_animal, fecha, descripcion, veterinario)
       VALUES (?, ?, ?, ?)`,
      [id_animal, fecha, descripcion, veterinario]
    );
  },

  update: (id, data) => {
    const { id_animal, fecha, descripcion, veterinario } = data;
    return db.query(
      `UPDATE historial_medico
       SET id_animal = ?, fecha = ?, descripcion = ?, veterinario = ?
       WHERE id_historial = ?`,
      [id_animal, fecha, descripcion, veterinario, id]
    );
  },

  delete: (id) => {
    return db.query("DELETE FROM historial_medico WHERE id_historial = ?", [id]);
  }
};

export default HistorialMedico;
