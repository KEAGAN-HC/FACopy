import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import PushNotificationButton from "../../Components/PushNotificationButton";
export default function Home() {
  // const { user } = useAuth();
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-10 pt-32">
      <div className="max-w-5xl mx-auto">
        {/* Bloque motivacional */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center justify-center rounded-full bg-white p-0 shadow-none">
              <img src="/src/assets/FitLife.svg" alt="FitLife Logo" className="h-24 w-24 border-green-300 drop-shadow-lg rounded-full border-4  bg-white/80" />
            </span>
            <div>
              <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-lg mb-1 text-left">
                Bienvenido a FitLife
              </h1>
              <p className="text-green-900 text-lg font-medium text-left max-w-xl">
                Tu espacio para transformar tu salud, ejercicio y nutrición con tecnología y motivación. ¡Empieza hoy a construir tu mejor versión!
              </p>
            </div>
          </div>
          <PushNotificationButton />
        </div>

        {/* Cards de acceso rápido */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Card: Planes de Ejercicio */}
          <div className="rounded-3xl bg-white/90 border border-green-200 p-8 shadow-2xl flex flex-col items-start hover:scale-105 transition-transform duration-200">
            <span className="inline-flex items-center justify-center rounded-full bg-green-100 p-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </span>
            <h2 className="mb-2 text-2xl font-bold text-green-700 drop-shadow">Planes de Ejercicio</h2>
            <p className="text-green-900 mb-4 text-left">Descubre rutinas, sigue tu progreso y mantente motivado con planes personalizados.</p>
            <Link
              to="/workouts"
              className="mt-auto px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition"
            >
              Ver Planes
            </Link>
          </div>

          {/* Card: Seguimiento Nutricional */}
          <div className="rounded-3xl bg-white/90 border border-green-200 p-8 shadow-2xl flex flex-col items-start hover:scale-105 transition-transform duration-200">
            <span className="inline-flex items-center justify-center rounded-full bg-green-100 p-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </span>
            <h2 className="mb-2 text-2xl font-bold text-green-700 drop-shadow">Seguimiento Nutricional</h2>
            <p className="text-green-900 mb-4 text-left">Registra tus comidas, controla tus calorías y recibe recomendaciones saludables.</p>
            <Link
              to="/nutrition"
              className="mt-auto px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition"
            >
              Ver Nutrición
            </Link>
          </div>

          {/* Card: Comunidad / Alertas */}
          <div className="rounded-3xl bg-white/90 border border-green-200 p-8 shadow-2xl flex flex-col items-start hover:scale-105 transition-transform duration-200">
            <span className="inline-flex items-center justify-center rounded-full bg-green-100 p-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2h2M12 15v-6m0 0l-3 3m3-3l3 3" /></svg>
            </span>
            <h2 className="mb-2 text-2xl font-bold text-green-700 drop-shadow">Comunidad</h2>
            <p className="text-green-900 mb-4 text-left">Conecta con otros usuarios, comparte logros y recibe alertas de eventos.</p>
            <Link
              to="/community"
              className="mt-auto px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition"
            >
              Ver Comunidad
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
