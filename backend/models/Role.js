import pool from '../config/db.js';

export const Role = {
  async findByName(nombre) {
    const [rows] = await pool.query('SELECT * FROM roles WHERE nombre = ?', [nombre]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM roles WHERE id_rol = ?', [id]);
    return rows[0];
  },

  async create(nombre) {
    const [result] = await pool.query('INSERT INTO roles (nombre) VALUES (?)', [nombre]);
    return { id_rol: result.insertId, nombre };
  },

  async ensureDefaultRoles() {
    const defaultRoles = ['admin', 'adoptante', 'refugio'];
    for (const r of defaultRoles) {
      const existing = await this.findByName(r);
      if (!existing) {
        await this.create(r);
      }
    }
  },

  async all() {
    const [rows] = await pool.query('SELECT * FROM roles');
    return rows;
  }
};
