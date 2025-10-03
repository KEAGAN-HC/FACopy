

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import FitLife from "../../assets/FitLife.svg";
import NotificationDropdown from "./NotificationDropdown";
export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <nav className="bg-gradient-to-r from-fitlife-green via-green-200 to-green-500/80 backdrop-blur-xl shadow-2xl border-b-2 border-green-300 py-3 px-4 md:px-10 flex justify-between items-center fixed top-0 left-0 w-full z-50">
      {/* Logo y menú hamburguesa */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={FitLife} alt="FitLife Logo" className="h-16 w-16 drop-shadow-lg rounded-full border-4 border-green-300 bg-white/80" />
          <span className="hidden md:inline text-3xl font-extrabold text-fitlife-green tracking-tight drop-shadow">FitLife</span>
        </Link>
        {/* Menú desktop */}
        <div className="hidden md:flex items-center gap-6 ml-8 relative">
          <Link to="/workouts" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Planes de Ejercicio</Link>
          <Link to="/my-workouts" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Mis Workouts</Link>
          <Link to="/nutrition" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Nutrición</Link>
          {/* <Link to="/generate-workout" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Generar plan</Link> */}
          <Link to="/reminders" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Recordatorios</Link>
          <Link to="/community" className="text-green-900 hover:text-green-600 font-semibold transition-all duration-150">Comunidad</Link>
          <button
            className="relative flex items-center gap-1 text-green-900 hover:text-green-600 font-semibold transition-all duration-150 focus:outline-none"
            onClick={() => setNotifOpen((open) => !open)}
            aria-label="Ver notificaciones"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            Notificaciones
            {/* Badge de notificaciones (opcional, para demo se puede dejar oculto o hardcodeado) */}
            {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 font-bold">3</span> */}
          </button>
          <NotificationDropdown open={notifOpen} onClose={() => setNotifOpen(false)} />
        </div>
      </div>
      {/* Botones de usuario desktop */}
      <div className="hidden md:flex gap-3">
        {isAuthenticated ? (
          <>
            <Link
              to="/profile"
              className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition font-bold"
            >
              Mi Perfil
            </Link>
            <button
              onClick={logout}
              className="px-5 py-2 rounded-xl bg-gray-100 text-green-900 font-bold shadow hover:bg-green-200 hover:scale-105 transition-all duration-150 ml-2 border border-green-300"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-5 py-2 rounded-full shadow-lg font-semibold hover:scale-105 transition"
            >
              Iniciar Sesión
            </Link>
            <Link to="/register" className="px-5 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition-all duration-150">
              Registrarse
            </Link>
          </>
        )}
      </div>
      {/* Menú hamburguesa mobile */}
      <button
        ref={buttonRef}
        className="md:hidden flex items-center px-2 py-1 border rounded text-gray-700 border-gray-300 focus:outline-none"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Abrir menú"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {/* Menú mobile desplegable */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 gap-4 z-50 md:hidden animate-fade-in"
        >
          <Link to="/workouts" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Planes de Ejercicio</Link>
          <Link to="/my-workouts" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Mis Workouts</Link>
          <Link to="/nutrition" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Nutrición</Link>
          {/* <Link to="/generate-workout" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Generar plan</Link> */}
          <Link to="/reminders" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Recordatorios</Link>
          <Link to="/notifications" className="text-gray-700 hover:text-green-600 font-medium flex items-center gap-1" onClick={() => setMenuOpen(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            Notificaciones
          </Link>
          <Link to="/community" className="text-gray-700 hover:text-green-600 font-medium" onClick={() => setMenuOpen(false)}>Comunidad</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium" onClick={() => setMenuOpen(false)}>
                Mi Perfil
              </Link>
              <button
                onClick={() => { setMenuOpen(false); logout(); }}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium ml-2"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium" onClick={() => setMenuOpen(false)}>
                Iniciar Sesión
              </Link>
              <Link to="/register" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium" onClick={() => setMenuOpen(false)}>
                Registrarse
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
