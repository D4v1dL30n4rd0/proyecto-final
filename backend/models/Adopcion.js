import db from "../database/db.js";

const Adopcion = {
  getAll: () => {
    return db.query(`
      SELECT a.id_adopcion, 
             u.nombre AS usuario, 
             an.nombre AS animal, 
             a.fecha_adopcion, 
             a.observaciones,
             a.id_usuario,
             a.id_animal
      FROM adopciones a
      INNER JOIN usuarios u ON a.id_usuario = u.id_usuario
      INNER JOIN animales an ON a.id_animal = an.id_animal
      ORDER BY a.id_adopcion DESC
    `);
  },

  getById: (id) => {
    return db.query("SELECT * FROM adopciones WHERE id_adopcion = ?", [id]);
  },

  create: (data) => {
    const { id_usuario, id_animal, fecha_adopcion, observaciones } = data;
    return db.query(
      `INSERT INTO adopciones (id_usuario, id_animal, fecha_adopcion, observaciones)
       VALUES (?, ?, ?, ?)`,
      [id_usuario, id_animal, fecha_adopcion, observaciones]
    );
  },

  update: (id, data) => {
    const { id_usuario, id_animal, fecha_adopcion, observaciones } = data;
    return db.query(
      `UPDATE adopciones SET id_usuario = ?, id_animal = ?, fecha_adopcion = ?, observaciones = ?
       WHERE id_adopcion = ?`,
      [id_usuario, id_animal, fecha_adopcion, observaciones, id]
    );
  },

  delete: (id) => {
    return db.query("DELETE FROM adopciones WHERE id_adopcion = ?", [id]);
  }
};

export default Adopcion;
