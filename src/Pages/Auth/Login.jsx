import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginApi } from "../../Api/authApi";
import React from "react";
import { useAuth } from "../../context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginApi(email, password);
      // Guardar sesión en contexto y localStorage
      if (data.success && data.data && data.data.session) {
        login(data.data.user, data.data.session.access_token);
        navigate("/profile");
      } else {
        setError(data.message || "Error al iniciar sesión");
      }
    } catch (err) {
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-green-100 flex items-center justify-center pt-32">
      <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md shadow-2xl p-10 border border-green-300">
        <h2 className="mb-6 text-center text-3xl font-extrabold text-green-700 drop-shadow">Iniciar Sesión</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-600 text-center text-sm mb-2">{error}</div>}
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
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-green-500 to-green-700 px-4 py-3 text-white font-bold shadow hover:scale-105 transition-all duration-150 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
        <p className="mt-6 text-center text-green-700">
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="text-green-700 font-bold hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}
