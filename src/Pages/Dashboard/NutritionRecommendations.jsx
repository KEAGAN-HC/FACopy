import React, { useState } from "react";
import { useAuth } from '../../context/AuthContext';

export default function NutritionRecommendations() {
  const { token } = useAuth();
  const [recoForm, setRecoForm] = useState({
    weight: '',
    height: '',
    age: '',
    gender: '',
    activityLevel: '',
    goal: '',
  });
  const [recommendations, setRecommendations] = useState(null);
  const [recoLoading, setRecoLoading] = useState(false);
  const [recoError, setRecoError] = useState(null);

  const handleRecoFormChange = (e) => {
    setRecoForm({ ...recoForm, [e.target.name]: e.target.value });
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-0 md:p-10 mt-8 flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto mt-10">
        <div className="flex flex-row items-center justify-center gap-4 mb-4">
          <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </span>
          <h1 className="text-4xl font-extrabold text-green-700 text-center drop-shadow-lg">Recomendaciones Nutricionales</h1>
        </div>
        <p className="text-green-700 mb-8 text-center text-lg">Calcula tus recomendaciones nutricionales personalizadas.</p>
        <section className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 mb-8 flex flex-col gap-6">
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Peso (kg)</label>
              <input name="weight" type="number" min="0" placeholder="Ej: 70" value={recoForm.weight} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50" />
            </div>
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Altura (cm)</label>
              <input name="height" type="number" min="0" placeholder="Ej: 175" value={recoForm.height} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50" />
            </div>
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Edad</label>
              <input name="age" type="number" min="0" placeholder="Ej: 25" value={recoForm.age} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50" />
            </div>
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Género</label>
              <select name="gender" value={recoForm.gender} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50">
                <option value="">Selecciona</option>
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Nivel de actividad</label>
              <select name="activityLevel" value={recoForm.activityLevel} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50">
                <option value="">Selecciona</option>
                <option value="sedentary">Sedentario</option>
                <option value="light">Ligero</option>
                <option value="moderate">Moderado</option>
                <option value="active">Activo</option>
                <option value="very_active">Muy activo</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="font-semibold mb-1">Objetivo</label>
              <select name="goal" value={recoForm.goal} onChange={handleRecoFormChange} className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50">
                <option value="">Selecciona</option>
                <option value="lose_weight">Perder peso</option>
                <option value="maintain">Mantener</option>
                <option value="gain_weight">Ganar peso</option>
              </select>
            </div>
            <div className="flex items-end md:col-span-3">
              <button type="button" onClick={calculateRecommendations} className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition w-full md:w-auto">Calcular</button>
            </div>
          </form>
          <div className="min-h-[40px]">
            {recoLoading ? (
              <div className="text-green-600 text-center">Cargando recomendaciones...</div>
            ) : recoError ? (
              <div className="text-red-600 text-center">{recoError}</div>
            ) : recommendations ? (
              <div className="flex flex-wrap gap-4 justify-center mt-2">
                <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Calorías: {recommendations.daily_calories}</span>
                <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Proteína: {recommendations.daily_protein}g</span>
                <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Carbs: {recommendations.daily_carbs}g</span>
                <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">Grasas: {recommendations.daily_fat}g</span>
                <span className="bg-blue-100 px-4 py-2 rounded-xl font-semibold">Agua: {recommendations.water_ml}ml</span>
              </div>
            ) : (
              <div className="text-gray-600 text-center">No hay recomendaciones disponibles.</div>
            )}
          </div>
        </section>
        <div className="flex justify-center">
          <a href="/nutrition" className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition">Volver a registros de comida</a>
        </div>
      </div>
    </div>
  );
}
