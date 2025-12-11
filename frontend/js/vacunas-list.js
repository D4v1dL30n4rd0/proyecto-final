import { checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/vacunas";

const tbody = document.querySelector("#tablaVacunas tbody");

const cargarVacunas = async () => {
    const res = await fetch(URL, {
        headers: { "Authorization": "Bearer " + token }
    });
    const vacunas = await res.json();

    tbody.innerHTML = "";

    vacunas.forEach(v => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${v.id_vacuna}</td>
            <td>${v.nombre}</td>
            <td>${v.descripcion || "-"}</td>
            <td>
                <a class="btn-edit" href="vacuna-form.html?id=${v.id_vacuna}">Editar</a>
                <button class="btn-delete" data-id="${v.id_vacuna}">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    activarBotonesEliminar();
};

const activarBotonesEliminar = () => {
    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", async () => {
            if (!confirm("¿Eliminar vacuna?")) return;

            const id = btn.dataset.id;

            await fetch(`${URL}/${id}`, {
                method: "DELETE",
                headers: { "Authorization": "Bearer " + token }
            });

            cargarVacunas();
        });
    });
};

cargarVacunas();
