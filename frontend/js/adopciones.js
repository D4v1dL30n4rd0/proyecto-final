const auth = () => ({
  headers: {
    "Authorization": "Bearer " + localStorage.getItem("token"),
    "Content-Type": "application/json"
  }
});


const loadSelects = async () => {
  const usuariosRes = await fetch("/api/usuarios", auth());
  const animalesRes = await fetch("/api/animales", auth());

  fillSelect("id_usuario", await usuariosRes.json(), "id_usuario", "nombre");
  fillSelect("id_animal", await animalesRes.json(), "id_animal", "nombre");
};

const fillSelect = (id, list, idField, labelField) => {
  const select = document.getElementById(id);
  select.innerHTML = "";
  list.forEach(item => {
    select.innerHTML += `<option value="${item[idField]}">${item[labelField]}</option>`;
  });
};


// Listar las adopciones 
const loadAdopciones = async () => {
  const res = await fetch("/api/adopciones", auth());
  const data = await res.json();

  const tbody = document.getElementById("tablaAdopciones");
  tbody.innerHTML = "";

  data.forEach(a => {
    tbody.innerHTML += `
      <tr>
        <td>${a.id_adopcion}</td>
        <td>${a.usuario}</td>
        <td>${a.animal}</td>
        <td>${a.fecha_adopcion}</td>
        <td>
          <button onclick="editar(${a.id_adopcion})">Editar</button>
          <button onclick="eliminar(${a.id_adopcion})">Eliminar</button>
        </td>
      </tr>
    `;
  });
};


// Editar las adopciones existentes
const editar = async (id) => {
  const res = await fetch(`/api/adopciones/${id}`, auth());
  const a = await res.json();

  document.getElementById("id_adopcion").value = a.id_adopcion;
  document.getElementById("id_usuario").value = a.id_usuario;
  document.getElementById("id_animal").value = a.id_animal;
  document.getElementById("fecha_adopcion").value = a.fecha_adopcion;
  document.getElementById("observaciones").value = a.observaciones;
};


// Eliminar las adopciones existentes
const eliminar = async (id) => {
  if (!confirm("¿Eliminar adopción?")) return;

  await fetch(`/api/adopciones/${id}`, {
    method: "DELETE",
    ...auth()
  });

  loadAdopciones();
};


// Crear y actualizar las adopciones
document.getElementById("formAdopcion").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    id_usuario: document.getElementById("id_usuario").value,
    id_animal: document.getElementById("id_animal").value,
    fecha_adopcion: document.getElementById("fecha_adopcion").value,
    observaciones: document.getElementById("observaciones").value
  };

  const id = document.getElementById("id_adopcion").value;

  if (id) {
    await fetch(`/api/adopciones/${id}`, {
      method: "PUT",
      ...auth(),
      body: JSON.stringify(data)
    });
  } else {
    await fetch(`/api/adopciones`, {
      method: "POST",
      ...auth(),
      body: JSON.stringify(data)
    });
  }

  document.getElementById("formAdopcion").reset();
  loadAdopciones();
});


loadSelects();
loadAdopciones();
