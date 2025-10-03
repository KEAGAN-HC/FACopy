// Obtener los workouts del usuario
export async function getMyWorkoutsApi(token) {
  const res = await fetch('http://localhost:3001/workouts/my-workouts', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Error al obtener los workouts del usuario');
  return res.json();
}

// Actualizar progreso de un workout
export async function updateWorkoutProgressApi(workoutId, progressData, token) {
  const res = await fetch(`http://localhost:3001/workouts/${workoutId}/progress`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(progressData),
  });
  if (!res.ok) throw new Error('Error al actualizar el progreso del workout');
  return res.json();
}
// Obtener progreso de un plan de ejercicio
export async function getWorkoutProgressApi(planId, token) {
  const res = await fetch(`http://localhost:3001/workouts/${planId}/progress`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error('Error al obtener el progreso del plan');
  return res.json();
}
// src/Api/workoutsApi.js

export async function getWorkoutPlans() {
  const res = await fetch('http://localhost:3001/workouts/plans');
  if (!res.ok) throw new Error('Error al obtener los planes de ejercicio');
  return res.json();
}

export async function getWorkoutPlanDetail(id) {
  const res = await fetch(`http://localhost:3001/workouts/plans/${id}`);
  if (!res.ok) throw new Error('Error al obtener el detalle del plan');
  return res.json();
}



export async function assignWorkoutPlan(planId, token, startDate) {
  const body = startDate ? JSON.stringify({ startDate }) : '{}';
  const res = await fetch(`http://localhost:3001/workouts/plans/${planId}/assign`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body,
  });
  if (!res.ok) throw new Error('Error al asignar el plan');
  return res.json();
}

// Generar rutina personalizada
export async function generateWorkoutApi(data, token) {
  const res = await fetch('http://localhost:3001/workouts/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al generar la rutina');
  return res.json();
}
