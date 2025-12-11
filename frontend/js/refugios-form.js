import { getToken, checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/refugios";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const form = document.querySelector("#formRefugio");

const nombre = document.querySelector("#nombre");
const direccion = document.querySelector("#direccion");
const telefono = document.querySelector("#telefono");
const correo = document.querySelector("#correo");
const idUsuario = document.querySelector("#id_usuario");

// Editar refugio
if (id) {
    document.querySelector("#titulo").innerText = "Editar Refugio";

    const cargarDatos = async () => {
        const res = await fetch(`${URL}/${id}`, {
            headers: { "Authorization": "Bearer " + token }
        });
        const r = await res.json();

        nombre.value = r.nombre;
        direccion.value = r.direccion;
        telefono.value = r.telefono;
        correo.value = r.correo;
        idUsuario.value = r.id_usuario;
    };

    cargarDatos();
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        nombre: nombre.value,
        direccion: direccion.value,
        telefono: telefono.value,
        correo: correo.value,
        id_usuario: idUsuario.value
    };

    const metodo = id ? "PUT" : "POST";
    const urlFinal = id ? `${URL}/${id}` : URL;

    await fetch(urlFinal, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(data)
    });

    alert("Refugio guardado correctamente.");
    window.location.href = "refugios.html";
});
