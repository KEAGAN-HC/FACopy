
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDailyFoodLogs, getWeeklyFoodLogs } from '../../Api/nutritionApi';


// Eliminar registro de comida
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



const FoodLogsDaily = () => {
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
    // Estado para el formulario de recomendaciones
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

    // Función para obtener recomendaciones (GET)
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

    // Función para calcular recomendaciones (POST)
    const calculateRecommendations = async () => {
        if (!token) return;
        setRecoLoading(true);
        setRecoError(null);
        // Validar campos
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

    // Obtener recomendaciones al cargar el componente
    useEffect(() => {
        fetchRecommendations();
        // eslint-disable-next-line
    }, [token]);

    // Obtener resumen semanal al cargar el componente o cambiar de usuario
    useEffect(() => {
        const fetchWeekly = async () => {
            if (!token) return;
            try {
                const data = await getWeeklyFoodLogs(token);
                setWeeklySummary(data.summary || null);
            } catch (err) {
                // No mostrar error, solo ocultar resumen si falla
                setWeeklySummary(null);
            }
        };
        fetchWeekly();
    }, [token]);

    const fetchFoodLogs = async () => {
        setLoading(true);
        setError(null);
        try {
            // Usar la fecha actual del formulario para el GET
            const data = await getDailyFoodLogs(token, form.logDate);
            if (data && typeof data === 'object' && ('logs' in data || 'summary' in data)) {
                setFoodLogs(Array.isArray(data.logs) ? data.logs : []);
                setSummary(data.summary || null);
            } else {
                // Compatibilidad con respuesta antigua (array)
                setFoodLogs(Array.isArray(data) ? data : []);
                setSummary(null);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchFoodLogs();
        // eslint-disable-next-line
    }, [token]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        // Validación de campos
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
        console.log('Enviando body al backend:', body);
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
            <div className="w-full max-w-4xl mx-auto bg-white/95 rounded-3xl shadow-2xl border border-green-100 p-6 md:p-10">
                <header className="flex items-center gap-4 mb-4">
                    <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-green-300 to-blue-200 p-3 shadow-xl">
                        <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-green-700 tracking-tight drop-shadow-lg">Registros de comida de hoy</h2>
                </header>
                <p className="text-green-900/80 font-medium text-center mb-6">Agrega y visualiza tus comidas diarias para llevar un control nutricional.</p>

                {/* Recomendaciones nutricionales */}
                <section className="mb-6">
                    <h3 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
                        <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Recomendaciones Nutricionales
                    </h3>
                    <form className="flex flex-col md:flex-row md:items-end gap-3 md:gap-4 mb-4 bg-gradient-to-r from-purple-50 to-green-50 p-4 rounded-2xl shadow-inner border border-purple-100">
                        <div className="flex flex-col w-full md:w-32">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Peso (kg)</label>
                            <input className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="weight" type="number" min="0" placeholder="Ej: 70" value={recoForm.weight} onChange={handleRecoFormChange} />
                        </div>
                        <div className="flex flex-col w-full md:w-32">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Altura (cm)</label>
                            <input className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="height" type="number" min="0" placeholder="Ej: 175" value={recoForm.height} onChange={handleRecoFormChange} />
                        </div>
                        <div className="flex flex-col w-full md:w-24">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Edad</label>
                            <input className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="age" type="number" min="0" placeholder="Ej: 25" value={recoForm.age} onChange={handleRecoFormChange} />
                        </div>
                        <div className="flex flex-col w-full md:w-32">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Género</label>
                            <select className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="gender" value={recoForm.gender} onChange={handleRecoFormChange}>
                                <option value="">Selecciona</option>
                                <option value="male">Masculino</option>
                                <option value="female">Femenino</option>
                            </select>
                        </div>
                        <div className="flex flex-col w-full md:w-40">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Nivel de actividad</label>
                            <select className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="activityLevel" value={recoForm.activityLevel} onChange={handleRecoFormChange}>
                                <option value="">Selecciona</option>
                                <option value="sedentary">Sedentario</option>
                                <option value="light">Ligero</option>
                                <option value="moderate">Moderado</option>
                                <option value="active">Activo</option>
                                <option value="very_active">Muy activo</option>
                            </select>
                        </div>
                        <div className="flex flex-col w-full md:w-36">
                            <label className="text-xs font-semibold text-purple-700 mb-1">Objetivo</label>
                            <select className="border-2 border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" name="goal" value={recoForm.goal} onChange={handleRecoFormChange}>
                                <option value="">Selecciona</option>
                                <option value="lose_weight">Perder peso</option>
                                <option value="maintain">Mantener</option>
                                <option value="gain_weight">Ganar peso</option>
                            </select>
                        </div>
                        <button type="button" onClick={calculateRecommendations} className="mt-2 md:mt-0 bg-gradient-to-r from-purple-500 to-green-400 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition w-full md:w-auto">Calcular</button>
                    </form>
                    {recoLoading ? (
                        <div className="text-purple-600">Cargando recomendaciones...</div>
                    ) : recoError ? (
                        <div className="text-red-600">{recoError}</div>
                    ) : recommendations ? (
                        <div className="flex flex-wrap gap-4 text-lg">
                            <span className="bg-purple-100 px-4 py-2 rounded-xl font-semibold">Calorías recomendadas: {recommendations.daily_calories}</span>
                            <span className="bg-purple-100 px-4 py-2 rounded-xl font-semibold">Proteína: {recommendations.daily_protein}g</span>
                            <span className="bg-purple-100 px-4 py-2 rounded-xl font-semibold">Carbs: {recommendations.daily_carbs}g</span>
                            <span className="bg-purple-100 px-4 py-2 rounded-xl font-semibold">Grasas: {recommendations.daily_fat}g</span>
                            <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Agua: {recommendations.water_ml}ml</span>
                        </div>
                    ) : (
                        <div className="text-gray-600">No hay recomendaciones disponibles.</div>
                    )}
                </section>
                {summary && (
                    <section className="mb-6">
                        <h3 className="text-xl font-bold text-green-700 mb-2">Resumen Nutricional Diario</h3>
                        <div className="flex flex-wrap gap-4 text-lg">
                            <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Calorías: {summary.totalCalories}</span>
                            <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Proteína: {summary.totalProtein}g</span>
                            <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Carbs: {summary.totalCarbs}g</span>
                            <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Grasas: {summary.totalFat}g</span>
                        </div>
                    </section>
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
                <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end mb-8">
                    <input
                        type="text"
                        name="foodName"
                        placeholder="Comida"
                        value={form.foodName}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 flex-1 min-w-[120px]"
                        required
                    />
                    <select
                        name="mealType"
                        value={form.mealType}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-40"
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
                        placeholder="Calorías"
                        value={form.calories}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-32"
                        required
                    />
                    <input
                        type="number"
                        name="protein"
                        placeholder="Proteína (g)"
                        value={form.protein}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-32"
                        required
                    />
                    <input
                        type="number"
                        name="carbs"
                        placeholder="Carbohidratos (g)"
                        value={form.carbs}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-32"
                        required
                    />
                    <input
                        type="number"
                        name="fat"
                        placeholder="Grasas (g)"
                        value={form.fat}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-32"
                        required
                    />
                    <input
                        type="date"
                        name="logDate"
                        value={form.logDate}
                        onChange={handleChange}
                        className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 w-40"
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
                                <section className="overflow-y-auto scrollbar-thin scrollbar-thumb-green-200 scrollbar-track-transparent pr-2">
                                    {(() => {
                                        const logsArray = Array.isArray(foodLogs)
                                            ? foodLogs
                                            : foodLogs
                                                ? [foodLogs]
                                                : [];
                                        if (logsArray.length === 0) {
                                            return <div className="text-gray-600 text-center">No hay registros para hoy.</div>;
                                        }
                                        return (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {logsArray.map((log) => (
                                                    <div key={log.id} className="bg-white/90 rounded-3xl shadow-2xl border border-green-200 p-6 flex flex-col justify-between h-full">
                                                        <div className="flex flex-row items-center gap-3 mb-2">
                                                            <span className="inline-block bg-gradient-to-r from-green-400 to-green-600 rounded-full p-2">
                                                                <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34d399" /><text x="12" y="16" textAnchor="middle" fontSize="14" fill="#fff">🍽️</text></svg>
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
                                                            <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Tipo: {log.meal_type}</span>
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
                                </section>
            </div>
        );
};

export default FoodLogsDaily;
