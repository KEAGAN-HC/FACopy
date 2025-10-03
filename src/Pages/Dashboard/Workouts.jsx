import React, { useState, useEffect } from "react";
import { getWorkoutPlans } from "../../Api/workoutsApi";
import { Link } from "react-router-dom";


function WorkoutCard({ id, name, description, difficulty_level, duration_weeks, days_per_week, focus_area }) {
  return (
    <Link to={`/workouts/plans/${id}`} className="block">
      <div className="bg-white/90 rounded-3xl shadow-2xl border border-green-200 p-6 flex flex-col gap-2 hover:scale-105 transition-transform duration-200 cursor-pointer">
        <h3 className="text-xl font-bold text-green-700 mb-1 drop-shadow">{name}</h3>
        <p className="text-green-900 text-sm mb-2">{description}</p>
        <div className="flex flex-wrap gap-2 text-xs mb-2">
          <span className="px-2 py-1 rounded-xl bg-green-100 text-green-700 font-semibold">Nivel: {difficulty_level}</span>
          <span className="px-2 py-1 rounded-xl bg-green-100 text-green-700 font-semibold">Duración: {duration_weeks} semanas</span>
          <span className="px-2 py-1 rounded-xl bg-green-100 text-green-700 font-semibold">Días/semana: {days_per_week}</span>
          <span className="px-2 py-1 rounded-xl bg-green-100 text-green-700 font-semibold">Enfoque: {focus_area}</span>
        </div>
        <span className="text-green-700 font-bold mt-2 text-right">Ver detalle &rarr;</span>
      </div>
    </Link>
  );
}
function AddWorkoutForm({ onAdd }) {
  const [name, setName] = useState("");
  const [exercises, setExercises] = useState("");
  return (
    <form
      className="bg-gradient-to-br from-green-100 via-white to-green-200 border border-green-300 rounded-2xl p-6 mb-8 flex flex-col gap-4 shadow-lg"
      onSubmit={e => {
        e.preventDefault();
        if (!name || !exercises) return;
        onAdd({ name, exercises: exercises.split(',').map(e => e.trim()), completed: false });
        setName("");
        setExercises("");
      }}
    >
      <h2 className="text-xl font-bold text-green-700 mb-2 drop-shadow">Agregar rutina</h2>
      <input
        className="border border-green-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50"
        type="text"
        placeholder="Nombre de la rutina"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        className="border border-green-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50"
        type="text"
        placeholder="Ejercicios (separados por coma)"
        value={exercises}
        onChange={e => setExercises(e.target.value)}
        required
      />
      <button
        type="submit"
        className="px-6 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition-all duration-150 mt-2"
      >
        Agregar
      </button>
    </form>
  );
}

function ProgressBar({ completed, total }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        <span className="text-lg text-green-700 font-bold">Progreso semanal</span>
        <span className="text-lg text-green-700 font-bold">{percent}%</span>
      </div>
      <div className="w-full bg-green-200 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full transition-all"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

export default function Workouts() {
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlans() {
      try {
        setLoading(true);
        setError(null);
        const res = await getWorkoutPlans();
        setWorkoutPlans(res.data || []);
      } catch (err) {
        setError('No se pudieron cargar los planes de ejercicio');
      } finally {
        setLoading(false);
      }
    }
    fetchPlans();
  }, []);

  return (
  <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-10 mt-18">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-row items-center justify-center gap-4 mb-4">
          <span className="inline-flex items-center justify-center rounded-full bg-green-200 p-3 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </span>
          <h1 className="text-4xl font-extrabold text-green-700 text-center drop-shadow-lg">Planes de Ejercicio</h1>
        </div>
        <p className="text-green-700 mb-10 text-center text-lg">Aquí podrás ver y gestionar tus rutinas de ejercicio, así como tu progreso diario.</p>

        {/* Puedes dejar el ProgressBar y AddWorkoutForm si quieres rutinas locales, pero aquí solo muestro los planes del backend */}

        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Planes disponibles</h2>
        {loading ? (
          <div className="text-center text-green-700 font-bold">Cargando planes...</div>
        ) : error ? (
          <div className="text-center text-red-600 font-bold">{error}</div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {workoutPlans.length === 0 ? (
              <div className="text-center col-span-3 text-green-700 font-bold">No hay planes disponibles.</div>
            ) : (
              workoutPlans.map(plan => (
                <WorkoutCard key={plan.id} {...plan} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
