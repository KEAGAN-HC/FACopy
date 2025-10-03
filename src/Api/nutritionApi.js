export async function getWeeklyFoodLogs(token, startDate, endDate) {
  let url = 'http://localhost:3001/nutrition/food-logs/weekly';
  const params = [];
  if (startDate) params.push(`startDate=${startDate}`);
  if (endDate) params.push(`endDate=${endDate}`);
  if (params.length) url += `?${params.join('&')}`;
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Error al obtener el resumen semanal');
  }
  const data = await response.json();
  return data.data || {};
}
// src/Api/nutritionApi.js

export async function getDailyFoodLogs(token, date) {
  if (!date || date === 'undefined') {
    throw new Error('Fecha inválida para obtener los registros de comida');
  }
  const url = `http://localhost:3001/nutrition/food-logs/daily?date=${date}`;
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Error al obtener los registros de comida');
  }
  const data = await response.json();
  return data.data || [];
}

export async function addFoodLog(token, foodLog) {
  const response = await fetch('http://localhost:3001/nutrition/food-logs', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(foodLog),
  });
  if (!response.ok) {
    throw new Error('Error al agregar el registro');
  }
  return await response.json();
}
