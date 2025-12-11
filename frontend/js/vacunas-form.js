import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/vacunas";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const form = document.querySelector("#formVacuna");
const nombre = document.querySelector("#nombre");
const descripcion = document.querySelector("#descripcion");

if (id) {
    document.querySelector("#titulo").innerText = "Editar Vacuna";

    const cargarDatos = async () => {
        const res = await fetch(`${URL}/${id}`, {
            headers: { "Authorization": "Bearer " + token }
        });
        const vacuna = await res.json();
        nombre.value = vacuna.nombre;
        descripcion.value = vacuna.descripcion || "";
    };

    cargarDatos();
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        nombre: nombre.value,
        descripcion: descripcion.value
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

    alert("Vacuna guardada correctamente.");
    window.location.href = "vacunas.html";
});
