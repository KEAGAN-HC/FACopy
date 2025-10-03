import React, { useState } from "react";
import { generateWorkoutApi } from "../../Api/workoutsApi";

const GOALS = [
  { value: "lose_weight", label: "Perder peso" },
  { value: "build_muscle", label: "Ganar músculo" },
  { value: "improve_endurance", label: "Mejorar resistencia" },
  { value: "get_stronger", label: "Ser más fuerte" },
  { value: "tone_muscle", label: "Tonificar músculo" },
];

const FITNESS_LEVELS = [
  { value: "beginner", label: "Principiante" },
  { value: "intermediate", label: "Intermedio" },
  { value: "advanced", label: "Avanzado" },
];

const EQUIPMENT = [
  { value: "peso_corporal", label: "Peso corporal" },
  { value: "mancuernas", label: "Mancuernas" },
  { value: "barra", label: "Barra" },
  { value: "maquina", label: "Máquina" },
];

const MUSCLE_GROUPS = [
  "Pecho",
  "Espalda",
  "Piernas",
  "Brazos",
  "Hombros",
  "Abdomen", // se enviará como "core"
  "Gluteos",
];

export default function GenerateWorkoutModal({ isOpen, onClose }) {
  // ...existing code...
  const [goals, setGoals] = useState([]);
  const [fitnessLevel, setFitnessLevel] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState(2);
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(15);
  const [muscleGroupsToFocus, setMuscleGroupsToFocus] = useState([]);
  const [availableEquipment, setAvailableEquipment] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const token = localStorage.getItem("fitlife_token");
      const cleanMuscleGroups = muscleGroupsToFocus.map((m) =>
        m.toLowerCase() === "abdomen" ? "core" : m.toLowerCase()
      );
      const cleanGoals = goals.map((g) => g.toLowerCase());
      const data = {
        goals: cleanGoals,
        fitnessLevel,
        daysPerWeek,
        sessionDurationMinutes,
        muscleGroupsToFocus: cleanMuscleGroups,
        availableEquipment,
      };
      const res = await generateWorkoutApi(data, token);
      setResult(res);
    } catch (err) {
      setError(err.message || "Error al generar la rutina");
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 w-full max-w-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-green-700 text-2xl font-bold hover:text-red-500">×</button>
        <h2 className="text-2xl font-extrabold text-green-700 mb-4 text-center">Generar nueva rutina</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-semibold">Objetivos:</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {GOALS.map((g) => (
                <label
                  key={g.value}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border transition-all duration-150 ${goals.includes(g.value)
                    ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                    : "bg-green-100 text-gray-700 border-green-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={g.value}
                    checked={goals.includes(g.value)}
                    onChange={e => setGoals(goals => e.target.checked ? [...goals, g.value] : goals.filter(val => val !== g.value))}
                    className="hidden"
                  />
                  {g.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="font-semibold">Nivel de condición física:</label>
            <select
              className="w-full rounded-xl border border-green-300 px-4 py-2 bg-green-50 mt-1"
              value={fitnessLevel}
              onChange={e => setFitnessLevel(e.target.value)}
              required
            >
              <option value="">Selecciona nivel</option>
              {FITNESS_LEVELS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="font-semibold">Días por semana:</label>
              <input
                type="number"
                min={1}
                max={7}
                className="w-full rounded-xl border border-green-300 px-4 py-2 bg-green-50 mt-1"
                value={daysPerWeek}
                onChange={e => setDaysPerWeek(Number(e.target.value))}
                required
              />
            </div>
            <div className="flex-1">
              <label className="font-semibold">Duración por sesión (min):</label>
              <input
                type="number"
                min={10}
                max={120}
                className="w-full rounded-xl border border-green-300 px-4 py-2 bg-green-50 mt-1"
                value={sessionDurationMinutes}
                onChange={e => setSessionDurationMinutes(Number(e.target.value))}
                required
              />
            </div>
          </div>
          <div>
            <label className="font-semibold">Grupos musculares a enfocar:</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {MUSCLE_GROUPS.map((m) => (
                <label
                  key={m}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border transition-all duration-150 ${muscleGroupsToFocus.includes(m)
                    ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                    : "bg-green-100 text-gray-700 border-green-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={m}
                    checked={muscleGroupsToFocus.includes(m)}
                    onChange={e => setMuscleGroupsToFocus(muscleGroupsToFocus => e.target.checked ? [...muscleGroupsToFocus, m] : muscleGroupsToFocus.filter(val => val !== m))}
                    className="hidden"
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="font-semibold">Equipo disponible:</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {EQUIPMENT.map((eq) => (
                <label
                  key={eq.value}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border transition-all duration-150 ${availableEquipment.includes(eq.value)
                    ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                    : "bg-green-100 text-gray-700 border-green-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={eq.value}
                    checked={availableEquipment.includes(eq.value)}
                    onChange={e => setAvailableEquipment(availableEquipment => e.target.checked ? [...availableEquipment, eq.value] : availableEquipment.filter(val => val !== eq.value))}
                    className="hidden"
                  />
                  {eq.label}
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-400 text-white shadow-lg font-semibold hover:scale-105 transition text-lg mt-2"
            disabled={loading}
          >
            {loading ? "Generando..." : "Generar rutina"}
          </button>
        </form>
        {error && <div className="text-red-600 text-center mt-4 font-bold">{error}</div>}
        {result && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6 shadow">
            <h2 className="text-xl font-bold text-green-700 mb-2">Rutina generada</h2>
            <pre className="whitespace-pre-wrap text-green-900 text-sm">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
