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

export default function GenerateWorkout() {
  const [goals, setGoals] = useState([]);
  const [fitnessLevel, setFitnessLevel] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState(2);
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(15);
  const [muscleGroupsToFocus, setMuscleGroupsToFocus] = useState([]);
  const [availableEquipment, setAvailableEquipment] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const token = localStorage.getItem("fitlife_token");

      // Normalizar valores para backend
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-fitlife-green via-green-200 to-white p-8 flex justify-center items-center mt-24">
      <div className="mx-auto w-full max-w-[52rem] rounded-3xl bg-white/90 p-10 shadow-2xl border border-green-100">
        <h1 className="mb-8 text-3xl font-extrabold text-fitlife-green text-center tracking-tight drop-shadow-lg">
          Generar Rutina
        </h1>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSubmit}>
          {error && (
            <div className="col-span-2 text-red-600 text-center text-sm mb-2">
              {error}
            </div>
          )}
          {loading && (
            <div className="col-span-2 text-green-600 text-center text-sm mb-2">
              Generando rutina...
            </div>
          )}
          {result && result.success && (
            <div className="col-span-2 bg-green-50 rounded-3xl p-6 mb-4 shadow-2xl border border-green-200 text-center">
              <h2 className="font-bold mb-2 text-fitlife-green text-lg">
                Rutina generada exitosamente 🎉
              </h2>
              <p className="text-gray-700">¡Tu rutina personalizada está lista para comenzar!</p>
            </div>
          )}


          {/* Metas */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-gray-700 font-semibold">Metas</label>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <label
                  key={g.value}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border ${goals.includes(g.value)
                      ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                      : "bg-green-100 text-gray-700 border-green-300"
                    }`}
                >
                  <input
                    type="checkbox"
                    value={g.value}
                    checked={goals.includes(g.value)}
                    onChange={(e) =>
                      setGoals(
                        e.target.checked
                          ? [...goals, g.value]
                          : goals.filter((goal) => goal !== g.value)
                      )
                    }
                    className="hidden"
                  />
                  {g.label}
                </label>
              ))}
            </div>
          </div>

          {/* Nivel de fitness */}
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Nivel de fitness</label>
            <select
              value={fitnessLevel}
              onChange={(e) => setFitnessLevel(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            >
              <option value="">Selecciona</option>
              {FITNESS_LEVELS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Días por semana */}
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Días por semana</label>
            <input
              type="number"
              min={2}
              max={7}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>

          {/* Duración sesión */}
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Duración de sesión (minutos)</label>
            <input
              type="number"
              min={15}
              max={120}
              value={sessionDurationMinutes}
              onChange={(e) => setSessionDurationMinutes(Number(e.target.value))}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>

          {/* Grupos musculares */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-gray-700 font-semibold">Grupos musculares a enfocar</label>
            <div className="flex flex-wrap gap-2">
              {MUSCLE_GROUPS.map((m) => (
                <label
                  key={m}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border ${muscleGroupsToFocus.includes(m)
                      ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                      : "bg-green-100 text-gray-700 border-green-300"
                    }`}
                >
                  <input
                    type="checkbox"
                    value={m}
                    checked={muscleGroupsToFocus.includes(m)}
                    onChange={(e) =>
                      setMuscleGroupsToFocus(
                        e.target.checked
                          ? [...muscleGroupsToFocus, m]
                          : muscleGroupsToFocus.filter((mg) => mg !== m)
                      )
                    }
                    className="hidden"
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>

          {/* Equipamiento */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-gray-700 font-semibold">Equipamiento disponible</label>
            <div className="flex flex-wrap gap-2">
              {EQUIPMENT.map((eq) => (
                <label
                  key={eq.value}
                  className={`px-3 py-1 rounded-xl font-semibold cursor-pointer border ${availableEquipment.includes(eq.value)
                      ? "bg-gradient-to-r from-green-500 to-green-700 text-white border-green-600"
                      : "bg-green-100 text-gray-700 border-green-300"
                    }`}
                >
                  <input
                    type="checkbox"
                    value={eq.value}
                    checked={availableEquipment.includes(eq.value)}
                    onChange={(e) =>
                      setAvailableEquipment(
                        e.target.checked
                          ? [...availableEquipment, eq.value]
                          : availableEquipment.filter((equip) => equip !== eq.value)
                      )
                    }
                    className="hidden"
                  />
                  {eq.label}
                </label>
              ))}
            </div>
          </div>

          {/* Botón */}
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              className="w-full max-w-xs rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-3 text-white font-bold shadow hover:scale-105 transition-all duration-150 disabled:opacity-60 text-lg"
              disabled={loading}
            >
              Generar Rutina
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
