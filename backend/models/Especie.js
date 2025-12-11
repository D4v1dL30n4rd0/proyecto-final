import db from "../config/db.js";

export const getAllEspecies = () => {
    return db.query("SELECT * FROM especies ORDER BY id_especie ASC");
};

export const getEspecieById = (id) => {
    return db.query("SELECT * FROM especies WHERE id_especie = ?", [id]);
};

export const createEspecie = ({ nombre }) => {
    return db.query("INSERT INTO especies (nombre) VALUES (?)", [nombre]);
};

export const updateEspecie = (id, { nombre }) => {
    return db.query("UPDATE especies SET nombre=? WHERE id_especie=?", [nombre, id]);
};

export const deleteEspecie = (id) => {
    return db.query("DELETE FROM especies WHERE id_especie=?", [id]);
};
