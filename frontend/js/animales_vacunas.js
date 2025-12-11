const auth = () => ({
  headers: {
    "Authorization": "Bearer " + localStorage.getItem("token"),
    "Content-Type": "application/json"
  }
});


const loadSelects = async () => {
  const animalesRes = await fetch("/api/animales", auth());
  const vacunasRes = await fetch("/api/vacunas", auth());

  fillSelect("id_animal", await animalesRes.json(), "id_animal", "nombre");
  fillSelect("id_vacuna", await vacunasRes.json(), "id_vacuna", "nombre");
};

const fillSelect = (id, list, idField, nameField) => {
  const select = document.getElementById(id);
  select.innerHTML = "";

  list.forEach(item => {
    select.innerHTML += `<option value="${item[idField]}">${item[nameField]}</option>`;
  });
};


// Listar vacunas
const tabla = document.getElementById("tablaVacunas");

const cargarVacunas = async () => {
  const res = await fetch("/api/animales-vacunas", auth());
  const data = await res.json();

  tabla.innerHTML = "";

  data.forEach(v => {
    tabla.innerHTML += `
      <tr>
        <td>${v.animal}</td>
        <td>${v.vacuna}</td>
        <td>${v.fecha_aplicacion}</td>
        <td>
          <button onclick="editar(${v.id_animal}, ${v.id_vacuna}, '${v.fecha_aplicacion}')">✏️</button>
          <button onclick="eliminar(${v.id_animal}, ${v.id_vacuna})">🗑️</button>
        </td>
      </tr>
    `;
  });
};

// Crear y editar el formulario de las vacunas
const form = document.getElementById("vacunaForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const editIdAnimal = document.getElementById("edit_id_animal").value;
  const editIdVacuna = document.getElementById("edit_id_vacuna").value;

  const data = {
    id_animal: id_animal.value,
    id_vacuna: id_vacuna.value,
    fecha_aplicacion: fecha_aplicacion.value
  };

  if (editIdAnimal && editIdVacuna) {
    await fetch(`/api/animales-vacunas/${editIdAnimal}/${editIdVacuna}`, {
      method: "PUT",
      ...auth(),
      body: JSON.stringify({ fecha_aplicacion: fecha_aplicacion.value })
    });
  } else {
    await fetch("/api/animales-vacunas", {
      method: "POST",
      ...auth(),
      body: JSON.stringify(data)
    });
  }

  resetForm();
  cargarVacunas();
});


window.editar = (id_animal, id_vacuna, fecha) => {
  document.getElementById("edit_id_animal").value = id_animal;
  document.getElementById("edit_id_vacuna").value = id_vacuna;

  id_animal.value = id_animal;
  id_vacuna.value = id_vacuna;
  fecha_aplicacion.value = fecha;

  document.getElementById("form-title").textContent = "Editar Registro";
};

// Eliminar vacunas
window.eliminar = async (id_animal, id_vacuna) => {
  if (!confirm("¿Eliminar registro?")) return;

  await fetch(`/api/animales-vacunas/${id_animal}/${id_vacuna}`, {
    method: "DELETE",
    ...auth()
  });

  cargarVacunas();
};

const resetForm = () => {
  form.reset();
  document.getElementById("edit_id_animal").value = "";
  document.getElementById("edit_id_vacuna").value = "";
  document.getElementById("form-title").textContent = "Registrar Vacuna a un Animal";
};


loadSelects();
cargarVacunas();
