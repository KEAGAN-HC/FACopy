import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getWorkoutProgressApi } from "../../Api/workoutsApi";

export default function WorkoutProgress() {
  const { id } = useParams();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProgress() {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("fitlife_token");
        const res = await getWorkoutProgressApi(id, token);
        setProgress(res);
      } catch (err) {
        setError(err.message || "Error al obtener el progreso");
      } finally {
        setLoading(false);
      }
    }
    fetchProgress();
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-fitlife-green via-green-200 to-white p-8 flex justify-center items-center mt-24">
      <div className="mx-auto w-full max-w-2xl rounded-3xl bg-white/90 p-10 shadow-2xl border border-green-100">
        <h1 className="mb-8 text-3xl font-extrabold text-fitlife-green text-center tracking-tight drop-shadow-lg">
          Progreso del Entrenamiento
        </h1>
        {loading && <div className="text-green-600 text-center">Cargando progreso...</div>}
        {error && <div className="text-red-600 text-center">{error}</div>}
        {progress && (
          <div className="space-y-4">
            <div>
              <span className="font-bold">Días completados:</span> {progress.daysCompleted ?? "-"}
            </div>
            <div>
              <span className="font-bold">Total de días:</span> {progress.totalDays ?? "-"}
            </div>
            <div>
              <span className="font-bold">Porcentaje completado:</span> {progress.percentCompleted ? `${progress.percentCompleted}%` : "-"}
            </div>
            <div>
              <span className="font-bold">Estadísticas:</span>
              <pre className="bg-green-50 rounded p-2 mt-2 text-sm whitespace-pre-wrap">{JSON.stringify(progress.stats, null, 2)}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
