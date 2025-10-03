import React, { useEffect, useState } from "react";
import GenerateWorkoutModal from "./GenerateWorkoutModal";
import { getMyWorkoutsApi, updateWorkoutProgressApi } from "../../Api/workoutsApi";

export default function MyWorkouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updateStatus, setUpdateStatus] = useState({});
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    async function fetchWorkouts() {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("fitlife_token");
        const res = await getMyWorkoutsApi(token);
        setWorkouts(res.data || []);
      } catch (err) {
        setError(err.message || "Error al obtener los workouts");
      } finally {
        setLoading(false);
      }
    }
    fetchWorkouts();
  }, []);

  const handleProgressUpdate = async (workoutId, progressData) => {
    setUpdateStatus((prev) => ({ ...prev, [workoutId]: "loading" }));
    try {
      const token = localStorage.getItem("fitlife_token");
      await updateWorkoutProgressApi(workoutId, progressData, token);
      setUpdateStatus((prev) => ({ ...prev, [workoutId]: "success" }));
    } catch (err) {
      setUpdateStatus((prev) => ({ ...prev, [workoutId]: "error" }));
    }
  };

  return (
    <div className="min-h-screen w-full mt-8 bg-gradient-to-br from-green-100 via-blue-50 to-white flex flex-col items-center pt-20 pb-10">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-4 mb-2">
            <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
              <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>
            </span>
            <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-lg">Tus Workouts</h1>
          </div>
          <p className="text-lg text-green-900/80 font-medium text-center max-w-xl">¡Sigue tu progreso y mantente motivado! Aquí puedes ver y actualizar tus planes de entrenamiento.</p>
        </div>
        <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-100 p-8 max-h-[70vh] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-fitlife-green tracking-tight drop-shadow-lg">Mis Workouts</h2>
            <button
              className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition"
              onClick={() => setShowGenerateModal(true)}
            >
              + Nueva rutina
            </button>
          </div>
          <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-green-200 scrollbar-track-transparent pr-2 flex-1">
            {loading && <div className="text-green-600 text-center">Cargando workouts...</div>}
            {error && <div className="text-red-600 text-center">{error}</div>}
            {workouts.length === 0 && !loading && <div className="text-gray-600 text-center">No tienes workouts asignados.</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {workouts.map((w) => {
                const totalDays = w.total_days || 7;
                const percentCompleted = w.current_day && totalDays ? Math.round((w.current_day / totalDays) * 100) : 0;
                return (
                  <div key={w.id} className="bg-white/90 rounded-3xl shadow-2xl border border-green-200 p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-row items-center gap-3 mb-2">
                        <span className="inline-block bg-gradient-to-r from-green-400 to-green-600 rounded-full p-2">
                          <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"/><path fill="#fff" d="M12 6a1 1 0 011 1v5.586l3.293 3.293a1 1 0 01-1.414 1.414l-3.586-3.586A1 1 0 0111 13V7a1 1 0 011-1z"/></svg>
                        </span>
                        <h2 className="text-xl font-bold text-fitlife-green flex-grow">{w.name || `Workout ${w.id}`}</h2>
                        {w.completed ? (
                          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold ml-auto">Completado</span>
                        ) : (
                          <span className="bg-yellow-400 text-white px-3 py-1 rounded-full text-xs font-bold ml-auto">En progreso</span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 mb-2 text-sm">
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Semana: {w.week_number ?? "-"}</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Día actual: {w.current_day ?? "-"}</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Inicio: {w.start_date ?? "-"}</span>
                        <span className="bg-green-100 px-3 py-1 rounded-xl font-semibold">Fin: {w.end_date ?? "-"}</span>
                      </div>
                      <div className="mb-4">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Progreso:</span>
                          <div className="w-full h-3 bg-green-100 rounded-xl overflow-hidden">
                            <div className="h-3 bg-gradient-to-r from-green-500 to-green-700 rounded-xl" style={{ width: `${percentCompleted}%` }}></div>
                          </div>
                          <span className="font-bold text-green-700 ml-2">{percentCompleted}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 mt-2">
                      <a
                        href={`/workouts/${w.id}/session`}
                        className="rounded-full bg-gradient-to-r from-blue-500 to-green-400 px-5 py-2 text-white shadow-lg font-semibold hover:scale-105 transition text-base text-center"
                      >
                        Ver sesión actual
                      </a>
                      <a
                        href={`/workouts/${w.id}/session/${w.current_day || 1}`}
                        className="rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-2 text-white font-bold shadow hover:scale-105 transition-all duration-150 text-base text-center"
                      >
                        Ver sesión por día
                      </a>
                      <form
                        className="flex flex-col md:flex-row md:items-center gap-2 mt-2"
                        onSubmit={async (e) => {
                          e.preventDefault();
                          const current_day = Number(e.target.current_day.value);
                          handleProgressUpdate(w.id, { current_day });
                        }}
                      >
                        <label className="font-semibold">Actualizar día actual:</label>
                        <input
                          type="number"
                          name="current_day"
                          min={1}
                          max={totalDays}
                          defaultValue={w.current_day || 1}
                          className="rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50 w-32"
                          required
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-2 text-white font-bold shadow hover:scale-105 transition-all duration-150 disabled:opacity-60 text-base"
                          disabled={updateStatus[w.id] === "loading"}
                        >
                          {updateStatus[w.id] === "loading"
                            ? "Actualizando..."
                            : "Actualizar"}
                        </button>
                        {updateStatus[w.id] === "success" && (
                          <span className="text-green-600 ml-2">¡Actualizado!</span>
                        )}
                        {updateStatus[w.id] === "error" && (
                          <span className="text-red-600 ml-2">Error al actualizar</span>
                        )}
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <GenerateWorkoutModal isOpen={showGenerateModal} onClose={() => setShowGenerateModal(false)} />
    </div>
  );
}
