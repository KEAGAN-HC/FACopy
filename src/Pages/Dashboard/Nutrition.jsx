import React, { useEffect, useState } from "react";
import { useAuth } from '../../context/AuthContext';
import { getDailyFoodLogs, getWeeklyFoodLogs, addFoodLog } from '../../Api/nutritionApi';

export default function Nutrition() {
  const { token } = useAuth();
  const [foodLogs, setFoodLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [weeklySummary, setWeeklySummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    foodName: '',
    mealType: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    logDate: new Date().toISOString().slice(0, 10),
  });
  const [submitting, setSubmitting] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [recoLoading, setRecoLoading] = useState(false);
  const [recoError, setRecoError] = useState(null);
  const [recoForm, setRecoForm] = useState({
    weight: '',
    height: '',
    age: '',
    gender: '',
    activityLevel: '',
    goal: '',
  });

  const handleRecoFormChange = (e) => {
    setRecoForm({ ...recoForm, [e.target.name]: e.target.value });
  };

  async function deleteFoodLog(token, id) {
    const response = await fetch(`http://localhost:3001/nutrition/food-logs/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error('Error al eliminar el registro');
    }
    return await response.json();
  }

  // Recomendaciones
  const fetchRecommendations = async () => {
    if (!token) return;
    setRecoLoading(true);
    setRecoError(null);
    try {
      const response = await fetch('http://localhost:3001/nutrition/recommendations/current', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Error al obtener recomendaciones');
      const data = await response.json();
      setRecommendations(data.data || null);
    } catch (err) {
      setRecoError(err.message);
      setRecommendations(null);
    } finally {
      setRecoLoading(false);
    }
  };

  const calculateRecommendations = async () => {
    if (!token) return;
    setRecoLoading(true);
    setRecoError(null);
    const { weight, height, age, gender, activityLevel, goal } = recoForm;
    if (!weight || !height || !age || !gender || !activityLevel || !goal) {
      setRecoError('Completa todos los campos para calcular recomendaciones');
      setRecoLoading(false);
      return;
    }
    try {
      const response = await fetch('http://localhost:3001/nutrition/recommendations', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          weight: Number(weight),
          height: Number(height),
          age: Number(age),
          gender,
          activityLevel,
          goal,
        }),
      });
      if (!response.ok) throw new Error('Error al calcular recomendaciones');
      const data = await response.json();
      setRecommendations(data.data || null);
    } catch (err) {
      setRecoError(err.message);
    } finally {
      setRecoLoading(false);
    }
  };

  useEffect(() => { fetchRecommendations(); }, [token]);
  useEffect(() => {
    const fetchWeekly = async () => {
      if (!token) return;
      try {
        const data = await getWeeklyFoodLogs(token);
        setWeeklySummary(data.summary || null);
      } catch (err) { setWeeklySummary(null); }
    };
    fetchWeekly();
  }, [token]);

  const fetchFoodLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDailyFoodLogs(token, form.logDate);
      if (data && typeof data === 'object' && ('logs' in data || 'summary' in data)) {
        setFoodLogs(Array.isArray(data.logs) ? data.logs : []);
        setSummary(data.summary || null);
      } else {
        setFoodLogs(Array.isArray(data) ? data : []);
        setSummary(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { if (token) fetchFoodLogs(); }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const body = {
      foodName: form.foodName.trim(),
      mealType: form.mealType,
      calories: Number(form.calories),
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      fat: Number(form.fat),
      logDate: form.logDate,
    };
    if (
      !body.foodName ||
      !body.mealType ||
      isNaN(body.calories) || body.calories <= 0 ||
      isNaN(body.protein) || body.protein < 0 ||
      isNaN(body.carbs) || body.carbs < 0 ||
      isNaN(body.fat) || body.fat < 0 ||
      !body.logDate ||
      body.logDate === 'undefined' ||
      body.logDate === undefined ||
      body.logDate === null
    ) {
      setError('Por favor completa todos los campos correctamente.');
      setSubmitting(false);
      return;
    }
    try {
      await addFoodLog(token, body);
      setForm({
        foodName: '',
        mealType: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        logDate: new Date().toISOString().slice(0, 10),
      });
      await fetchFoodLogs();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-green-600 text-center">Cargando registros de comida...</div>;
  if (error) return <div className="text-red-600 text-center">Error: {error}</div>;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-0 md:p-10 mt-8 flex flex-col items-center">
        <div className="w-full max-w-4xl mx-auto mt-10">
          <div className="flex flex-row items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </span>
              <h1 className="text-4xl font-extrabold text-green-700 text-center drop-shadow-lg">Tu nutrición diaria</h1>
            </div>
            <a href="/nutrition/recommendations" className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              Recomendaciones
            </a>
          </div>
          <p className="text-green-700 mb-8 text-center text-lg">Registra tus comidas y sigue tu progreso nutricional para mantenerte saludable cada día.</p>
          <div className="bg-white/95 rounded-3xl shadow-2xl border border-green-100 p-0 md:p-10 flex flex-col gap-8">
            <header className="flex items-center gap-4 mb-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-black tracking-tight drop-shadow-lg">Registros de comida de hoy</h2>
            </header>
            <p className="text-green-900/80 font-medium mb-4">Agrega y visualiza tus comidas diarias para llevar un control nutricional.</p>
          {summary && (
              <div className="mb-6">
              <h3 className="text-xl font-bold text-green-700 mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Resumen Nutricional Diario
              </h3>
              <div className="flex flex-wrap gap-4 text-lg">
                <span className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-xl font-semibold"><svg className="h-5 w-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-1h2v1zm0-2H9V7h2v4z" /></svg>Calorías: {summary.totalCalories}</span>
                <span className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-xl font-semibold"><svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a1 1 0 000 2h1v12a1 1 0 001 1h8a1 1 0 001-1V5h1a1 1 0 100-2H4zm3 2v11h6V5H7z" /></svg>Proteína: {summary.totalProtein}g</span>
                <span className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-xl font-semibold"><svg className="h-5 w-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-1h2v1zm0-2H9V7h2v4z" /></svg>Carbs: {summary.totalCarbs}g</span>
                <span className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-xl font-semibold"><svg className="h-5 w-5 text-pink-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a1 1 0 000 2h1v12a1 1 0 001 1h8a1 1 0 001-1V5h1a1 1 0 100-2H4zm3 2v11h6V5H7z" /></svg>Grasas: {summary.totalFat}g</span>
              </div>
              </div>
          )}
          {weeklySummary && (
            <section className="mb-6">
              <h3 className="text-xl font-bold text-blue-700 mb-2">Resumen Nutricional Semanal</h3>
              <div className="flex flex-wrap gap-4 text-lg">
                <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Calorías: {weeklySummary.totalCalories}</span>
                <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Proteína: {weeklySummary.totalProtein}g</span>
                <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Carbs: {weeklySummary.totalCarbs}g</span>
                <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Grasas: {weeklySummary.totalFat}g</span>
              </div>
            </section>
          )}
          {/* Formulario de registro de comida */}
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end mb-8 bg-green-50/60 rounded-2xl p-4 border border-green-200 shadow">
            <input
              type="text"
              name="foodName"
              placeholder="Ej: Pollo a la plancha"
              value={form.foodName}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white flex-1 min-w-[120px] placeholder:text-green-400"
              required
            />
            <select
              name="mealType"
              value={form.mealType}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-40 text-green-700"
              required
            >
              <option value="">Tipo de comida</option>
              <option value="breakfast">Desayuno</option>
              <option value="lunch">Comida</option>
              <option value="dinner">Cena</option>
              <option value="snack">Snack</option>
            </select>
            <input
              type="number"
              name="calories"
              placeholder="Calorías (kcal)"
              value={form.calories}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-32 placeholder:text-green-400"
              required
            />
            <input
              type="number"
              name="protein"
              placeholder="Proteína (g)"
              value={form.protein}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-32 placeholder:text-green-400"
              required
            />
            <input
              type="number"
              name="carbs"
              placeholder="Carbohidratos (g)"
              value={form.carbs}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-32 placeholder:text-green-400"
              required
            />
            <input
              type="number"
              name="fat"
              placeholder="Grasas (g)"
              value={form.fat}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-32 placeholder:text-green-400"
              required
            />
            <input
              type="date"
              name="logDate"
              value={form.logDate}
              onChange={handleChange}
              className="rounded-xl border border-green-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white w-40 text-green-700"
              required
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition min-w-[120px]"
            >
              {submitting ? 'Agregando...' : 'Agregar registro'}
            </button>
          </form>
          {/* Lista de registros de comida */}
          <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-green-200 scrollbar-track-transparent pr-2 flex-1 max-h-[50vh] py-2 px-2">
            {(() => {
              const logsArray = Array.isArray(foodLogs)
                ? foodLogs
                : foodLogs
                  ? [foodLogs]
                  : [];
              if (logsArray.length === 0) {
                return <div className="text-gray-600 text-center">No hay registros para hoy.</div>;
              }
              const mealIcons = {
                breakfast: '☀️',
                lunch: '🍽️',
                dinner: '🌙',
                snack: '🍏',
              };
              const mealColors = {
                breakfast: 'from-yellow-200 to-yellow-400',
                lunch: 'from-green-300 to-green-500',
                dinner: 'from-blue-200 to-blue-400',
                snack: 'from-pink-200 to-pink-400',
              };
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {logsArray.map((log) => (
                    <div key={log.id} className="bg-white/90 rounded-3xl shadow-2xl border border-green-200 p-6 flex flex-col justify-between h-full">
                      <div className="flex flex-row items-center gap-3 mb-2">
                        <span className={`inline-block bg-gradient-to-r ${mealColors[log.meal_type] || 'from-green-400 to-green-600'} rounded-full p-2 text-xl`}>
                          {mealIcons[log.meal_type] || '🍽️'}
                        </span>
                        <h3 className="text-xl font-bold text-green-700 flex-grow">{log.food_name}</h3>
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold ml-auto">{log.calories} kcal</span>
                        <button
                          className="ml-2 px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold hover:bg-red-700 transition"
                          title="Eliminar registro"
                          onClick={async () => {
                            if (window.confirm('¿Eliminar este registro de comida?')) {
                              try {
                                await deleteFoodLog(token, log.id);
                                await fetchFoodLogs();
                              } catch (err) {
                                setError(err.message);
                              }
                            }
                          }}
                        >
                          Eliminar
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-4 mb-2 text-sm">
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold flex items-center gap-1"><svg className="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" /></svg>Tipo: {log.meal_type}</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Proteína: {log.protein}g</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Carbs: {log.carbs}g</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Grasas: {log.fat}g</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Fecha: {log.log_date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
