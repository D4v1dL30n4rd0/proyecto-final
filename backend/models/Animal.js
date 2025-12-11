import pool from "../config/db.js";

export const Animal = {

  async crear(data) {
    const { nombre, id_especie, id_raza, fecha_ingreso, id_refugio, id_estado } = data;

    const [result] = await pool.query(
      `INSERT INTO animales (nombre, id_especie, id_raza, fecha_ingreso, id_refugio, id_estado)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, id_especie, id_raza, fecha_ingreso, id_refugio, id_estado]
    );

    return result.insertId;
  },

  async listar() {
    const [rows] = await pool.query(`
      SELECT a.*, 
             e.nombre AS especie,
             r.nombre AS raza,
             es.descripcion AS estado,
             f.nombre AS refugio
      FROM animales a
      INNER JOIN especies e ON a.id_especie = e.id_especie
      INNER JOIN razas r ON a.id_raza = r.id_raza
      INNER JOIN estados_animales es ON a.id_estado = es.id_estado
      INNER JOIN refugios f ON a.id_refugio = f.id_refugio
      ORDER BY a.id_animal DESC
    `);
    return rows;
  },

  async obtenerPorId(id) {
    const [rows] = await pool.query(
      `SELECT * FROM animales WHERE id_animal = ?`,
      [id]
    );
    return rows[0];
  },

  async editar(id, data) {
    const { nombre, id_especie, id_raza, fecha_ingreso, id_refugio, id_estado } = data;

    await pool.query(
      `UPDATE animales 
       SET nombre=?, id_especie=?, id_raza=?, fecha_ingreso=?, id_refugio=?, id_estado=?
       WHERE id_animal=?`,
      [nombre, id_especie, id_raza, fecha_ingreso, id_refugio, id_estado, id]
    );

    return true;
  },

  async eliminar(id) {
    await pool.query(`DELETE FROM animales WHERE id_animal = ?`, [id]);
    return true;
  }
};
