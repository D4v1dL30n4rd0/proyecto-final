import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/estados";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const form = document.querySelector("#formEstado");
const descripcion = document.querySelector("#descripcion");

// Actualizar los datos que se modificaron en el estado
if (id) {
    document.querySelector("#titulo").innerText = "Editar Estado";

    const cargarDatos = async () => {
        const res = await fetch(`${URL}/${id}`, {
            headers: { "Authorization": "Bearer " + token }
        });
        const estado = await res.json();
        descripcion.value = estado.descripcion;
    };

    cargarDatos();
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = { descripcion: descripcion.value };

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

    alert("Estado guardado correctamente.");
    window.location.href = "estados.html";
});
