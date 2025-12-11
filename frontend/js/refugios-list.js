import { getToken, checkAdminAuth } from "./auth.js";

const token = checkAdminAuth();
const URL = "http://localhost:3000/api/refugios";

const tbody = document.querySelector("#tablaRefugios tbody");

const cargarRefugios = async () => {
    const res = await fetch(URL, {
        headers: { "Authorization": "Bearer " + token }
    });

    const data = await res.json();

    // Prevenir errores
    if (!Array.isArray(data)) {
        console.error("Error al cargar refugios:", data);
        tbody.innerHTML = `<tr><td colspan="7">${data.message || "Error"}</td></tr>`;
        return;
    }

    tbody.innerHTML = "";

    data.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${r.id_refugio}</td>
            <td>${r.nombre}</td>
            <td>${r.direccion}</td>
            <td>${r.telefono || "-"}</td>
            <td>${r.correo || "-"}</td>
            <td>${r.id_usuario}</td>
            <td>
                <a class="btn-edit" href="refugio-form.html?id=${r.id_refugio}">Editar</a>
                <button class="btn-delete" data-id="${r.id_refugio}">Eliminar</button>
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

            if (!confirm("¿Eliminar refugio?")) return;

            await fetch(`${URL}/${id}`, {
                method: "DELETE",
                headers: { "Authorization": "Bearer " + token }
            });

            cargarRefugios();
        });
    });
};

cargarRefugios();
