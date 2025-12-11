import db from "../config/db.js";

export const getAllVacunas = () => {
    return db.query("SELECT * FROM vacunas ORDER BY id_vacuna ASC");
};

export const getVacunaById = (id) => {
    return db.query("SELECT * FROM vacunas WHERE id_vacuna = ?", [id]);
};

export const createVacuna = ({ nombre, descripcion }) => {
    return db.query(
        "INSERT INTO vacunas (nombre, descripcion) VALUES (?, ?)",
        [nombre, descripcion]
    );
};

export const updateVacuna = (id, { nombre, descripcion }) => {
    return db.query(
        "UPDATE vacunas SET nombre = ?, descripcion = ? WHERE id_vacuna = ?",
        [nombre, descripcion, id]
    );
};

export const deleteVacuna = (id) => {
    return db.query("DELETE FROM vacunas WHERE id_vacuna = ?", [id]);
};
