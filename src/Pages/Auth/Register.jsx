import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { registerApi } from "../../Api/authApi"; // Asegúrate de tener esta función en tu API
export default function Register() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const data = await registerApi(fullname, email, password);
      // Aquí puedes guardar el token o redirigir
      // Por ejemplo: localStorage.setItem('token', data.token);
      // window.location.href = "/";
      alert("¡Registro exitoso!");
    } catch (err) {
      setError(err.message || "Error al registrarse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-green-100 flex items-center justify-center pt-32">
      <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md shadow-2xl p-10 border border-green-300">
        <h2 className="mb-6 text-center text-3xl font-extrabold text-green-700 drop-shadow">Crear Cuenta</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-600 text-center text-sm mb-2">{error}</div>}
          <input
            type="text"
            placeholder="Nombre completo"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            className="w-full rounded-xl border border-green-300 px-4 py-3 bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-green-300 px-4 py-3 bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-3 bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-green-600 hover:text-green-800 text-xl px-1 py-1"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirmar contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-xl border border-green-300 px-4 py-3 bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-green-600 hover:text-green-800 text-xl px-1 py-1"
              onClick={() => setShowConfirm((v) => !v)}
              tabIndex={-1}
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-3 text-white font-bold shadow hover:scale-105 transition-all duration-150 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>
        <p className="mt-6 text-center text-green-700">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-green-700 font-bold hover:underline">
            Iniciar Sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
