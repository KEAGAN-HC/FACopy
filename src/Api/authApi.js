export async function getProfileApi(token) {
  const res = await fetch('http://localhost:3001/auth/profile', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Error al obtener perfil');
  return res.json();
}
// src/Api/authApi.js

export async function loginApi(email, password) {
  const res = await fetch('http://localhost:3001/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Error al iniciar sesión');
  return res.json();
}

export async function registerApi(fullName, email, password) {
  const res = await fetch('http://localhost:3001/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName, email, password })
  });
  if (!res.ok) throw new Error('Error al registrarse');
  return res.json();
}

export async function updateProfileApi(profileData, token) {
  const res = await fetch('http://localhost:3001/auth/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(profileData)
  });
  if (!res.ok) throw new Error('Error al actualizar perfil');
  return res.json();
}
