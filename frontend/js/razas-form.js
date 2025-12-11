import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL_RAZAS = "http://localhost:3000/api/razas";
const URL_ESPECIES = "http://localhost:3000/api/especies";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const nombre = document.querySelector("#nombre");
const especieSelect = document.querySelector("#id_especie");
const form = document.querySelector("#formRaza");

const cargarEspecies = async () => {
    const res = await fetch(URL_ESPECIES, {
        headers: { "Authorization": "Bearer " + token }
    });

    const especies = await res.json();

    especies.forEach(e => {
        const option = document.createElement("option");
        option.value = e.id_especie;
        option.textContent = e.nombre;
        especieSelect.appendChild(option);
    });
};

if (id) {
    document.querySelector("#titulo").innerText = "Editar Raza";

    const cargarDatos = async () => {
        const res = await fetch(`${URL_RAZAS}/${id}`, {
            headers: { "Authorization": "Bearer " + token }
        });

        const r = await res.json();
        nombre.value = r.nombre;
        especieSelect.value = r.id_especie;
    };

    cargarEspecies().then(cargarDatos);
} else {
    cargarEspecies();
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        nombre: nombre.value,
        id_especie: especieSelect.value
    };

    const metodo = id ? "PUT" : "POST";
    const url = id ? `${URL_RAZAS}/${id}` : URL_RAZAS;

    await fetch(url, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(data)
    });

    alert("Raza guardada correctamente.");
    window.location.href = "razas.html";
});
