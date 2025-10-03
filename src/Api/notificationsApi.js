// src/Api/notificationsApi.js

export async function getNotificationsApi(token) {
  const res = await fetch('http://localhost:3001/notifications', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Error al obtener notificaciones');
  return res.json();
}
