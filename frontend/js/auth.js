const API_BASE = '/api/auth';

export async function registerUser(data) {
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    return { message: 'Error de red', error: err.message };
  }
}

export async function loginUser(data) {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    return { message: 'Error de red', error: err.message };
  }
}

export const getToken = () => localStorage.getItem("token");

export const checkAdminAuth = () => {
    const token = getToken();
    if (!token) {
        alert("No autorizado. Inicia sesión.");
        window.location.href = "login.html";
    }
    return token;
};
