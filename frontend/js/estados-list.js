import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/estados";

const tbody = document.querySelector("#tablaEstados tbody");

const cargarEstados = async () => {
    const res = await fetch(URL, {
        headers: { "Authorization": "Bearer " + token }
    });
    const estados = await res.json();

    tbody.innerHTML = "";

    estados.forEach(e => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${e.id_estado}</td>
            <td>${e.descripcion}</td>
            <td>
                <a class="btn-edit" href="estado-form.html?id=${e.id_estado}">Editar</a>
                <button class="btn-delete" data-id="${e.id_estado}">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    activarBotonesEliminar();
};

const activarBotonesEliminar = () => {
    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", async () => {
            if (!confirm("¿Eliminar estado?")) return;
            
            const id = btn.dataset.id;

            await fetch(`${URL}/${id}`, {
                method: "DELETE",
                headers: { "Authorization": "Bearer " + token }
            });

            cargarEstados();
        });
    });
};

cargarEstados();
