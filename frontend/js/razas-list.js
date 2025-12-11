import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/razas";

const tbody = document.querySelector("#tablaRazas tbody");

const cargarRazas = async () => {
    const res = await fetch(URL, {
        headers: { "Authorization": "Bearer " + token }
    });

    const razas = await res.json();

    tbody.innerHTML = "";

    razas.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${r.id_raza}</td>
            <td>${r.nombre}</td>
            <td>${r.especie}</td>
            <td>
                <a class="btn-edit" href="raza-form.html?id=${r.id_raza}">Editar</a>
                <button class="btn-delete" data-id="${r.id_raza}">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    activarBotonesEliminar();
};

const activarBotonesEliminar = () => {
    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", async () => {
            if (!confirm("¿Eliminar raza?")) return;

            const id = btn.dataset.id;

            await fetch(`${URL}/${id}`, {
                method: "DELETE",
                headers: { "Authorization": "Bearer " + token }
            });

            cargarRazas();
        });
    });
};

cargarRazas();
