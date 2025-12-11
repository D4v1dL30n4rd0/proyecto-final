// Botón para Cerrar sesión
const btnLogout = document.createElement('button');
btnLogout.textContent = 'Cerrar sesión';
btnLogout.classList.add('btn-logout');

// Evento: limpiar token y redirigir a login
btnLogout.addEventListener('click', () => {
  localStorage.removeItem('token'); // borrar token
  window.location.href = 'login.html'; // redirigir
});

// Insertar el botón de cierre se sesión al final del header
const header = document.getElementById('main-header');
if (header) {
  header.appendChild(btnLogout);
}
