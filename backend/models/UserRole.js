import pool from '../config/db.js';

export const UserRole = {
  async assignRole(id_usuario, id_rol) {
    await pool.query(`INSERT IGNORE INTO usuarios_roles (id_usuario, id_rol) VALUES (?, ?)`, [id_usuario, id_rol]);
    return { id_usuario, id_rol };
  },

  async getRolesForUser(id_usuario) {
    const [rows] = await pool.query(
      `SELECT r.* FROM roles r
       JOIN usuarios_roles ur ON r.id_rol = ur.id_rol
       WHERE ur.id_usuario = ?`,
      [id_usuario]
    );
    return rows;
  },

  async userHasRole(id_usuario, nombreRol) {
    const [rows] = await pool.query(
      `SELECT 1 FROM roles r
       JOIN usuarios_roles ur ON r.id_rol = ur.id_rol
       WHERE ur.id_usuario = ? AND r.nombre = ?`,
      [id_usuario, nombreRol]
    );
    return rows.length > 0;
  }
};
