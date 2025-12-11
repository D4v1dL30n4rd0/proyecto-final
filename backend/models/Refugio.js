import db from '../config/db.js';

export const getAllRefugios = () => {
    return db.query("SELECT * FROM refugios");
};

export const getRefugioById = (id) => {
    return db.query("SELECT * FROM refugios WHERE id_refugio = ?", [id]);
};

export const createRefugio = ({ nombre, direccion, telefono, correo, id_usuario }) => {
    return db.query(
        "INSERT INTO refugios (nombre, direccion, telefono, correo, id_usuario) VALUES (?, ?, ?, ?, ?)",
        [nombre, direccion, telefono, correo, id_usuario]
    );
};

export const updateRefugio = (id, { nombre, direccion, telefono, correo }) => {
    return db.query(
        "UPDATE refugios SET nombre=?, direccion=?, telefono=?, correo=? WHERE id_refugio=?",
        [nombre, direccion, telefono, correo, id]
    );
};

export const deleteRefugio = (id) => {
    return db.query("DELETE FROM refugios WHERE id_refugio = ?", [id]);
};
