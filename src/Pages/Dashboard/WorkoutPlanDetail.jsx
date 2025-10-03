import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getWorkoutPlanDetail, assignWorkoutPlan } from "../../Api/workoutsApi";
import { useAuth } from "../../context/AuthContext";

export default function WorkoutPlanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const token = localStorage.getItem("fitlife_token");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState(null);
  const [assignSuccess, setAssignSuccess] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        setError(null);
        const res = await getWorkoutPlanDetail(id);
        setPlan(res.data);
      } catch (err) {
        setError("No se pudo cargar el detalle del plan");
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id]);

  async function handleAssign() {
    setAssigning(true);
    setAssignError(null);
    setAssignSuccess(false);
    try {
      const startDate = new Date().toISOString();
      await assignWorkoutPlan(id, token, startDate);
      setAssignSuccess(true);
      setTimeout(() => navigate("/workouts"), 1500);
    } catch (err) {
      setAssignError("No se pudo asignar el plan");
    } finally {
      setAssigning(false);
    }
  }

  if (loading) return <div className="text-center text-green-700 font-bold pt-32">Cargando...</div>;
  if (error) return <div className="text-center text-red-600 font-bold pt-32">{error}</div>;
  if (!plan) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-green-100 p-10 pt-32">
      <div className="max-w-2xl mx-auto bg-white/80 rounded-2xl shadow-lg p-8">
        <button
          className="mb-6 flex items-center gap-2 text-green-700 font-bold hover:underline hover:text-green-900 transition text-lg"
          onClick={() => navigate(-1)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          Regresar
        </button>
        <h1 className="text-3xl font-extrabold mb-4 text-green-700 text-center drop-shadow-lg">{plan.name}</h1>
        <p className="text-green-900 mb-6 text-center text-lg">{plan.description}</p>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-green-100 rounded-xl p-4 text-green-700 font-bold text-center">Nivel: {plan.difficulty_level}</div>
          <div className="bg-green-100 rounded-xl p-4 text-green-700 font-bold text-center">Duración: {plan.duration_weeks} semanas</div>
          <div className="bg-green-100 rounded-xl p-4 text-green-700 font-bold text-center">Días/semana: {plan.days_per_week}</div>
          <div className="bg-green-100 rounded-xl p-4 text-green-700 font-bold text-center">Enfoque: {plan.focus_area}</div>
        </div>
        <div className="flex flex-col items-center gap-4">
          <button
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition-all duration-150"
            onClick={handleAssign}
            disabled={assigning || assignSuccess}
          >
            {assigning ? "Asignando..." : assignSuccess ? "¡Plan asignado!" : "Asignar este plan"}
          </button>
          {assignError && <div className="text-red-600 font-bold">{assignError}</div>}
        </div>
      </div>
    </div>
  );
}
