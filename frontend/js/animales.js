const token = localStorage.getItem("token");

const authHeader = {
  "Authorization": "Bearer " + token,
  "Content-Type": "application/json"
};


const loadSelects = async () => {
  const especieRes = await fetch("/api/especies", auth());
  const razasRes = await fetch("/api/razas", auth());
  const estadosRes = await fetch("/api/estados", auth());
  const refugiosRes = await fetch("/api/refugios", auth());

  fillSelect("id_especie", await especieRes.json(), "id_especie", "nombre");
  fillSelect("id_raza", await razasRes.json(), "id_raza", "nombre");
  fillSelect("id_estado", await estadosRes.json(), "id_estado", "descripcion");
  fillSelect("id_refugio", await refugiosRes.json(), "id_refugio", "nombre");
};

const auth = () => ({
  headers: {
    "Authorization": "Bearer " + localStorage.getItem("token")
  }
});

const fillSelect = (id, list, idField, labelField) => {
  const select = document.getElementById(id);
  select.innerHTML = "";

  list.forEach(item => {
    select.innerHTML += `
      <option value="${item[idField]}">${item[labelField]}</option>
    `;
  });
};


// Listar animales
const tabla = document.getElementById("tablaAnimales");

const cargarAnimales = async () => {
  try {
    const res = await fetch("/api/animales", { headers: authHeader });
    const data = await res.json();

    tabla.innerHTML = "";

    if (!Array.isArray(data)) {
      console.error("Respuesta inesperada:", data);
      return;
    }

    data.forEach(a => {
      tabla.innerHTML += `
        <tr>
          <td>${a.id_animal}</td>
          <td>${a.nombre}</td>
          <td>${a.especie}</td>
          <td>${a.raza}</td>
          <td>${a.refugio}</td>
          <td>${a.estado}</td>
          <td>
            <button onclick="editar(${a.id_animal})">✏️</button>
            <button onclick="eliminar(${a.id_animal})">🗑️</button>
          </td>
        </tr>
      `;
    });

  } catch (err) {
    console.error("Error cargando animales:", err);
  }
};


// Crear y editar el formulario de los animales
const form = document.getElementById("animalForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("id_animal").value;

  const data = {
    nombre: nombre.value,
    id_especie: id_especie.value,
    id_raza: id_raza.value,
    fecha_ingreso: fecha_ingreso.value,
    id_refugio: id_refugio.value,
    id_estado: id_estado.value
  };

  try {
    const options = {
      method: id ? "PUT" : "POST",
      headers: authHeader,
      body: JSON.stringify(data)
    };

    const url = id ? `/api/animales/${id}` : "/api/animales";

    await fetch(url, options);

    form.reset();
    document.getElementById("form-title").textContent = "Registrar Animal";
    cargarAnimales();

  } catch (err) {
    console.error("Error guardando animal:", err);
  }
});


window.editar = async (id) => {
  try {
    const res = await fetch(`/api/animales/${id}`, { headers: authHeader });
    const a = await res.json();

    document.getElementById("id_animal").value = a.id_animal;
    nombre.value = a.nombre;
    id_especie.value = a.id_especie;
    id_raza.value = a.id_raza;
    fecha_ingreso.value = a.fecha_ingreso.split("T")[0];
    id_refugio.value = a.id_refugio;
    id_estado.value = a.id_estado;

    document.getElementById("form-title").textContent = "Editar Animal";

  } catch (err) {
    console.error("Error cargando animal para editar:", err);
  }
};

// Eliminar a un animal registrado
window.eliminar = async (id) => {
  if (!confirm("¿Eliminar animal?")) return;

  try {
    await fetch(`/api/animales/${id}`, {
      method: "DELETE",
      headers: authHeader
    });

    cargarAnimales();

  } catch (err) {
    console.error("Error eliminando animal:", err);
  }
};

loadSelects();
cargarAnimales();