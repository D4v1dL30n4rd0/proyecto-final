import { registerUser } from './auth.js';

document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = {
    nombre: form.nombre.value,
    apellido: form.apellido.value,
    correo: form.correo.value,
    telefono: form.telefono.value,
    documento: form.documento.value,
    direccion: form.direccion.value,
    contraseña: form.contraseña.value,
    rol: 'adoptante' 
  };

  const res = await registerUser(data);
  // Mostrar mensaje
  document.getElementById('msg').innerText = res.message;
  
  // Si registro fue exitoso (envió mensaje OK)
  if (!res.error) {
    form.reset();
    window.location.href = '/login.html';
    }
  });
