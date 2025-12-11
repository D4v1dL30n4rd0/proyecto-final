import { getToken, checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/especies";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const form = document.querySelector("#formEspecie");
const nombre = document.querySelector("#nombre");

// Editar especie
if (id) {
    document.querySelector("#titulo").innerText = "Editar Especie";

    const cargarDatos = async () => {
        const res = await fetch(`${URL}/${id}`, {
            headers: { "Authorization": "Bearer " + token }
        });
        const e = await res.json();
        nombre.value = e.nombre;
    };

    cargarDatos();
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = { nombre: nombre.value };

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

    alert("Especie guardada correctamente.");
    window.location.href = "especies.html";
});
