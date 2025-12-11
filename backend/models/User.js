import pool from '../config/db.js';

export const User = {
  async create({ nombre, apellido, correo, telefono, documento, direccion, contraseña, activo = true }) {
    const [result] = await pool.query(
      `INSERT INTO usuarios (nombre, apellido, correo, telefono, documento, direccion, contraseña, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, correo, telefono, documento, direccion, contraseña, activo ? 1 : 0]
    );
    return { id_usuario: result.insertId, nombre, apellido, correo };
  },

  async findByEmail(correo) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE id_usuario = ?', [id]);
    return rows[0];
  }
};
