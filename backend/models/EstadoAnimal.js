import db from "../config/db.js";

export const getAllEstados = () => {
    return db.query("SELECT * FROM estados_animales ORDER BY id_estado ASC");
};

export const getEstadoById = (id) => {
    return db.query("SELECT * FROM estados_animales WHERE id_estado = ?", [id]);
};

export const createEstado = ({ descripcion }) => {
    return db.query(
        "INSERT INTO estados_animales (descripcion) VALUES (?)",
        [descripcion]
    );
};

export const updateEstado = (id, { descripcion }) => {
    return db.query(
        "UPDATE estados_animales SET descripcion=? WHERE id_estado=?",
        [descripcion, id]
    );
};

export const deleteEstado = (id) => {
    return db.query("DELETE FROM estados_animales WHERE id_estado = ?", [id]);
};
