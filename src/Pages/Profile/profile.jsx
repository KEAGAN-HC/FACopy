import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { getProfileApi, updateProfileApi } from "../../Api/authApi";

export default function Profile() {
  const { user } = useAuth();
  const token = localStorage.getItem("fitlife_token");
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [fitnessLevel, setFitnessLevel] = useState("");
  const [goals, setGoals] = useState("");
  const [gender, setGender] = useState("");
  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await getProfileApi(token);
        const u = res.data || {};
  setFullName(u.full_name || u.fullName || u.user_metadata?.full_name || "");
        setAge(u.age ? String(u.age) : "");
        setWeight(u.weight ? String(u.weight) : "");
        setHeight(u.height ? String(u.height) : "");
        setFitnessLevel(u.fitnessLevel || "");
        setGoals(u.goals?.[0] || "");
        setGender(u.gender || "");
      } catch (err) {
        // Si falla, deja los inputs vacíos
      }
    }
    fetchProfile();
  }, [token]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const profileData = {
        fullName,
        age: Number(age),
        weight: Number(weight),
        height: Number(height),
        fitnessLevel,
        goals: goals ? [goals] : [],
        gender,
      };
      await updateProfileApi(profileData, token);
      setSuccess("Perfil actualizado correctamente");
    } catch (err) {
      setError(err.message || "Error al actualizar perfil");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-8 flex flex-col items-center mt-18">
      <div className="mb-8 text-center w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-green-700 mb-2">
          ¡Hola{fullName ? `, ${fullName}` : ""}!
        </h2>
        <p className="text-gray-700 text-lg">
          Aquí puedes ver y actualizar tu información personal. ¡Mantén tu perfil al día para recibir recomendaciones personalizadas y seguir tu progreso!
        </p>
      </div>
      <div className="mx-auto w-full max-w-2xl rounded-3xl bg-white/90 p-10 shadow-2xl border border-green-100">
        <h1 className="mb-8 text-3xl font-extrabold text-fitlife-green text-center tracking-tight drop-shadow-lg">
          Perfil
        </h1>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          {error && <div className="col-span-2 text-red-600 text-center text-sm mb-2">{error}</div>}
          {success && <div className="col-span-2 text-green-600 text-center text-sm mb-2">{success}</div>}
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Nombre completo</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Edad</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Peso (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Altura (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Nivel de fitness</label>
            <select
              value={fitnessLevel}
              onChange={(e) => setFitnessLevel(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            >
              <option value="">Selecciona</option>
              <option value="beginner">Principiante</option>
              <option value="intermediate">Intermedio</option>
              <option value="advanced">Avanzado</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Meta</label>
            <select
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            >
              <option value="">Selecciona tu meta</option>
              <option value="lose weight">Perder peso</option>
              <option value="gain muscle">Ganar músculo</option>
              <option value="improve endurance">Mejorar resistencia</option>
              <option value="improve flexibility">Mejorar flexibilidad</option>
              <option value="stay healthy">Mantener salud</option>
              <option value="other">Otro</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-gray-700 font-semibold">Género</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fitlife-green bg-green-50"
              required
            >
              <option value="">Selecciona</option>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
              <option value="other">Otro</option>
            </select>
          </div>
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              className="w-full max-w-xs rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-3 text-white font-bold shadow hover:scale-105 transition-all duration-150 disabled:opacity-60 text-lg"
              disabled={loading}
            >
              {loading ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

}