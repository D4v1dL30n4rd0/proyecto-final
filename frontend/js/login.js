import { loginUser } from './auth.js';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault(); 

  const form = e.target;
  const data = {
    correo: form.correo.value,
    contraseña: form.contraseña.value
  };

  // Hacer login
  const res = await loginUser(data);

  // Mostrar mensaje al usuario
  document.getElementById('msg').innerText = res.message;

  // Si no hay token → detener
  if (!res.token) return;

  // Guardar token
  localStorage.setItem('token', res.token);

  // Guardar rol principal si existe
  if (res.rol) {
    localStorage.setItem('usuarioRol', res.rol);

    switch (res.rol) {
      case 'admin':
        window.location.href = '/dashboard_admin.html';
        break;

      case 'refugio':
        window.location.href = '/admin_rescatador.html';
        break;

      case 'adoptante':
        window.location.href = '/dashboard.html';
        break;

      default:
        window.location.href = '/dashboard.html'; // fallback
        break;
    }

  } else {
    // Si el backend no devuelve rol, ir al dashboard por defecto
    window.location.href = '/dashboard.html';
  }

});
