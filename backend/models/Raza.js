import db from "../config/db.js";

export const getAllRazas = () => {
    return db.query(`
        SELECT r.id_raza, r.nombre, e.nombre AS especie, r.id_especie
        FROM razas r
        JOIN especies e ON r.id_especie = e.id_especie
        ORDER BY r.id_raza ASC
    `);
};

export const getRazaById = (id) => {
    return db.query("SELECT * FROM razas WHERE id_raza = ?", [id]);
};

export const createRaza = ({ nombre, id_especie }) => {
    return db.query(
        "INSERT INTO razas (nombre, id_especie) VALUES (?, ?)",
        [nombre, id_especie]
    );
};

export const updateRaza = (id, { nombre, id_especie }) => {
    return db.query(
        "UPDATE razas SET nombre=?, id_especie=? WHERE id_raza=?",
        [nombre, id_especie, id]
    );
};

export const deleteRaza = (id) => {
    return db.query("DELETE FROM razas WHERE id_raza=?", [id]);
};
