import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function WorkoutSessionByDay() {
  const { id } = useParams();
  const [day, setDay] = useState(1);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const totalDays = 7; // Ajusta según tu plan real

  const fetchSessionByDay = async (selectedDay) => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("fitlife_token");
      const res = await fetch(`http://localhost:3001/workouts/${id}/session/${selectedDay}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Error al obtener la sesión por día");
      const data = await res.json();
      setSession(data.data || data);
    } catch (err) {
      setError(err.message || "Error al obtener la sesión");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessionByDay(day);
  }, [id, day]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-fitlife-green via-green-200 to-white p-8 flex justify-center items-center mt-24">
      <div className="mx-auto w-full max-w-5xl rounded-3xl bg-white/90 p-10 shadow-2xl border border-green-100">
        {/* Header */}
        <div className="flex flex-row-reverse justify-between items-center gap-4 mb-8">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="rounded-xl bg-gradient-to-r from-gray-300 to-green-200 px-4 py-2 text-green-900 font-bold shadow hover:scale-105 transition-all duration-150 text-base"
          >
            ← Regresar
          </button>
          <div className="flex items-center gap-4">
            <span className="inline-block bg-gradient-to-r from-green-400 to-green-600 rounded-full p-3">
              <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
                <path fill="#fff" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"/>
                <path fill="#fff" d="M12 6a1 1 0 011 1v5.586l3.293 3.293a1 1 0 01-1.414 1.414l-3.586-3.586A1 1 0 0111 13V7a1 1 0 011-1z"/>
              </svg>
            </span>
            <h1 className="text-3xl font-extrabold text-fitlife-green tracking-tight drop-shadow-lg">Sesión por Día</h1>
          </div>
        </div>

        {/* Selector de día */}
        <div className="mb-6 flex gap-4 items-center justify-center">
          <button
            type="button"
            onClick={() => setDay((d) => Math.max(1, d - 1))}
            className="px-4 py-2 rounded-xl font-bold shadow transition-all duration-150 border border-green-300 bg-green-50 hover:bg-green-200 text-green-900"
            disabled={day === 1}
          >
            Anterior día
          </button>
          <span className="font-semibold">Día {day}</span>
          <button
            type="button"
            onClick={() => setDay((d) => Math.min(totalDays, d + 1))}
            className="px-4 py-2 rounded-xl font-bold shadow transition-all duration-150 border border-green-300 bg-green-50 hover:bg-green-200 text-green-900"
            disabled={day === totalDays}
          >
            Siguiente día
          </button>
        </div>

        {/* Loading / Error */}
        {loading && <div className="text-green-600 text-center">Cargando sesión...</div>}
        {error && <div className="text-red-600 text-center">{error}</div>}

        {/* Contenido de la sesión */}
        {session && (
          <div className="space-y-6">
            {/* Info general */}
            <div className="flex flex-wrap gap-4 items-center justify-center mb-4">
              <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">
                Día: {session.session.dayNumber ?? "-"}
              </span>
              <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">
                Duración estimada: {session.session.estimatedDurationMinutes ?? "-"} min
              </span>
              <span className="bg-green-100 px-4 py-2 rounded-xl font-semibold">
                Ejercicios totales: {session.session.totalExercises ?? "-"}
              </span>
            </div>

            {/* Lista de ejercicios en grid de 2 columnas */}
            <div>
              <span className="font-bold block mb-4">Ejercicios:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(session.exercises || []).map((ex, i) => (
                  <div key={i} className="bg-white rounded-xl border border-green-200 shadow p-4 flex flex-col gap-2">
                    <span className="font-semibold text-fitlife-green text-lg">{ex.name}</span>
                    {ex.sets && <span className="bg-green-100 px-2 py-1 rounded font-medium">{ex.sets} sets</span>}
                    {ex.reps && <span className="bg-green-100 px-2 py-1 rounded font-medium">{ex.reps} reps</span>}
                    {ex.durationSeconds && <span className="bg-green-100 px-2 py-1 rounded font-medium">Duración: {ex.durationSeconds} seg</span>}
                    {ex.restSeconds && <span className="bg-yellow-100 px-2 py-1 rounded font-medium">Descanso: {ex.restSeconds} seg</span>}
                    {ex.instructions && (
                      <div className="bg-green-50 rounded-xl p-3 text-gray-700 mt-2">
                        <span className="font-semibold">Instrucciones:</span> {ex.instructions}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
