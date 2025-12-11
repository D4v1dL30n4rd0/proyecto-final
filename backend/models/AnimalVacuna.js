import pool from "../config/db.js";

export const AnimalVacuna = {
  listar: async () => {
    const [rows] = await pool.query(`
      SELECT av.id_animal, av.id_vacuna, av.fecha_aplicacion,
             a.nombre AS animal,
             v.nombre AS vacuna
      FROM animales_vacunas av
      JOIN animales a ON av.id_animal = a.id_animal
      JOIN vacunas v ON av.id_vacuna = v.id_vacuna
    `);
    return rows;
  },

  obtener: async (id_animal, id_vacuna) => {
    const [rows] = await pool.query(
      "SELECT * FROM animales_vacunas WHERE id_animal = ? AND id_vacuna = ?",
      [id_animal, id_vacuna]
    );
    return rows[0];
  },

  crear: async (data) => {
    const { id_animal, id_vacuna, fecha_aplicacion } = data;

    const [res] = await pool.query(
      `INSERT INTO animales_vacunas (id_animal, id_vacuna, fecha_aplicacion)
       VALUES (?, ?, ?)`,
      [id_animal, id_vacuna, fecha_aplicacion]
    );

    return res;
  },

  actualizar: async (id_animal, id_vacuna, fecha) => {
    const [res] = await pool.query(
      `UPDATE animales_vacunas
       SET fecha_aplicacion = ?
       WHERE id_animal = ? AND id_vacuna = ?`,
      [fecha, id_animal, id_vacuna]
    );

    return res;
  },

  eliminar: async (id_animal, id_vacuna) => {
    const [res] = await pool.query(
      `DELETE FROM animales_vacunas
       WHERE id_animal = ? AND id_vacuna = ?`,
      [id_animal, id_vacuna]
    );

    return res;
  }
};
