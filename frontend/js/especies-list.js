import { getToken, checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/especies";
const tbody = document.querySelector("#tablaEspecies tbody");

const cargarEspecies = async () => {
    const res = await fetch(URL, {
        headers: { "Authorization": "Bearer " + token }
    });

    const data = await res.json();

    if (!Array.isArray(data)) {
        tbody.innerHTML = `<tr><td colspan="3">${data.message}</td></tr>`;
        return;
    }

    tbody.innerHTML = "";

    data.forEach(e => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${e.id_especie}</td>
            <td>${e.nombre}</td>
            <td>
                <a class="btn-edit" href="especie-form.html?id=${e.id_especie}">Editar</a>
                <button class="btn-delete" data-id="${e.id_especie}">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    agregarEventosEliminar();
};

const agregarEventosEliminar = () => {
    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            if (!confirm("¿Eliminar especie?")) return;

            await fetch(`${URL}/${id}`, {
                method: "DELETE",
                headers: { "Authorization": "Bearer " + token }
            });

            cargarEspecies();
        });
    });
};

cargarEspecies();
