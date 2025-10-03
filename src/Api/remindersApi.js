// Activar/desactivar recordatorio
export async function toggleReminderApi(id, active, token) {
  const res = await fetch(`http://localhost:3001/reminders/${id}/toggle`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ active }),
  });
  if (!res.ok) {
    let errorMsg = "Error al activar/desactivar recordatorio";
    try {
      const errorData = await res.json();
      errorMsg += ": " + JSON.stringify(errorData);
      console.error("[toggleReminderApi] Respuesta de error:", errorData);
    } catch (parseErr) {
      console.error("[toggleReminderApi] No se pudo parsear el error JSON", parseErr);
    }
    throw new Error(errorMsg);
  }
  if (res.status === 204) return {};
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}
// Eliminar (soft delete) recordatorio
export async function deleteReminderApi(id, token) {
  const res = await fetch(`http://localhost:3001/reminders/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) {
    let errorMsg = "Error al eliminar recordatorio";
    try {
      const errorData = await res.json();
      errorMsg += ": " + JSON.stringify(errorData);
      console.error("[deleteReminderApi] Respuesta de error:", errorData);
    } catch (parseErr) {
      console.error("[deleteReminderApi] No se pudo parsear el error JSON", parseErr);
    }
    throw new Error(errorMsg);
  }
  return res.json();
}
// Actualizar recordatorio existente
export async function updateReminderApi(id, data, token) {
  const res = await fetch(`http://localhost:3001/reminders/${id}`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    let errorMsg = "Error al actualizar recordatorio";
    try {
      const errorData = await res.json();
      errorMsg += ": " + JSON.stringify(errorData);
      console.error("[updateReminderApi] Respuesta de error:", errorData);
    } catch (parseErr) {
      console.error("[updateReminderApi] No se pudo parsear el error JSON", parseErr);
    }
    throw new Error(errorMsg);
  }
  return res.json();
}
// API para recordatorios (reminders)
export async function getRemindersApi(token) {
  const res = await fetch('http://localhost:3001/reminders', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) throw new Error('Error al obtener recordatorios');
  return res.json();
}

// Crear recordatorio
export async function createReminderApi(data, token) {
  const res = await fetch('http://localhost:3001/reminders', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  console.log("[createReminderApi] Enviando body:", data);
  if (!res.ok) {
    let errorMsg = "Error al crear recordatorio";
    try {
      const errorData = await res.json();
      errorMsg += ": " + JSON.stringify(errorData);
      console.error("[createReminderApi] Respuesta de error:", errorData);
    } catch (parseErr) {
      console.error("[createReminderApi] No se pudo parsear el error JSON", parseErr);
    }
    throw new Error(errorMsg);
  }
  return res.json();
}