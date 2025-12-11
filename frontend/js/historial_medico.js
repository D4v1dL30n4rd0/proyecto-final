const auth = () => ({
  headers: {
    "Authorization": "Bearer " + localStorage.getItem("token"),
    "Content-Type": "application/json"
  }
});


const loadSelects = async () => {
  const res = await fetch("/api/animales", auth());
  const animales = await res.json();

  fillSelect("id_animal", animales, "id_animal", "nombre");
};

const fillSelect = (id, list, idField, labelField) => {
  const select = document.getElementById(id);
  select.innerHTML = "";
  list.forEach(item => {
    select.innerHTML += `<option value="${item[idField]}">${item[labelField]}</option>`;
  });
};

// Listar los distintos historiales medicos de los animales
const loadHistorial = async () => {
  const res = await fetch("/api/historial_medico", auth());
  const data = await res.json();

  const tbody = document.getElementById("tablaHistorial");
  tbody.innerHTML = "";

  data.forEach(h => {
    tbody.innerHTML += `
      <tr>
        <td>${h.id_historial}</td>
        <td>${h.animal}</td>
        <td>${h.fecha}</td>
        <td>${h.descripcion}</td>
        <td>${h.veterinario || "-"}</td>
        <td>
          <button onclick="editar(${h.id_historial})">Editar</button>
          <button onclick="eliminar(${h.id_historial})">Eliminar</button>
        </td>
      </tr>
    `;
  });
};


// Editar historial medico existente
const editar = async (id) => {
  const res = await fetch(`/api/historial_medico/${id}`, auth());
  const h = await res.json();

  document.getElementById("id_historial").value = h.id_historial;
  document.getElementById("id_animal").value = h.id_animal;
  document.getElementById("fecha").value = h.fecha;
  document.getElementById("descripcion").value = h.descripcion;
  document.getElementById("veterinario").value = h.veterinario;
};


// Eliminar historial medico existente
const eliminar = async (id) => {
  if (!confirm("¿Eliminar registro médico?")) return;

  await fetch(`/api/historial_medico/${id}`, {
    method: "DELETE",
    ...auth()
  });

  loadHistorial();
};


document.getElementById("formHistorial").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    id_animal: document.getElementById("id_animal").value,
    fecha: document.getElementById("fecha").value,
    descripcion: document.getElementById("descripcion").value,
    veterinario: document.getElementById("veterinario").value
  };

  const id = document.getElementById("id_historial").value;

  if (id) {
    await fetch(`/api/historial_medico/${id}`, {
      method: "PUT",
      ...auth(),
      body: JSON.stringify(data)
    });
  } else {
    await fetch("/api/historial_medico", {
      method: "POST",
      ...auth(),
      body: JSON.stringify(data)
    });
  }

  document.getElementById("formHistorial").reset();
  loadHistorial();
});


loadSelects();
loadHistorial();
