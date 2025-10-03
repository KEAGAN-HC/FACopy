import React, { useEffect, useState, useRef } from "react";
import { getNotificationsApi } from "../../Api/notificationsApi";
import { useAuth } from "../../context/AuthContext";

export default function NotificationDropdown({ open, onClose }) {
  const { token } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    async function fetchNotifications() {
      try {
        setLoading(true);
        setError(null);
        const res = await getNotificationsApi(token);
        setNotifications(res.data || res || []);
      } catch (err) {
        setError("No se pudieron cargar las notificaciones");
      } finally {
        setLoading(false);
      }
    }
    fetchNotifications();
  }, [open, token]);

  // Cerrar al hacer click fuera
  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose]);

  if (!open) return null;

  // Ajuste: dejar espacio igual a la altura de la navbar (aprox 72px)
  return (
    <div
      ref={dropdownRef}
      className="fixed right-8 top-20 w-96 max-w-full bg-white rounded-2xl shadow-2xl border border-green-100 z-50 animate-fade-in p-4"
      style={{ minWidth: 320 }}
    >
      <h2 className="text-lg font-bold text-green-700 mb-3">Notificaciones</h2>
      {loading ? (
        <div className="text-green-700 text-center font-bold py-4">Cargando...</div>
      ) : error ? (
        <div className="text-red-600 text-center font-bold py-4">{error}</div>
      ) : notifications.length === 0 ? (
        <div className="text-gray-500 text-center py-4">No tienes notificaciones.</div>
      ) : (
        <ul className="space-y-3 max-h-80 overflow-y-auto">
          {notifications.slice(0, 8).map((n) => (
            <li key={n.id} className="bg-green-50 border border-green-200 rounded-xl p-3 shadow flex flex-col gap-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-2 h-2 rounded-full bg-green-400"></span>
                <span className="font-semibold text-green-800">{n.title || "Notificación"}</span>
                <span className="ml-auto text-xs text-gray-400">{n.created_at ? new Date(n.created_at).toLocaleString() : ""}</span>
              </div>
              <div className="text-green-900 text-sm">{n.message || n.body || ""}</div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 text-center">
        <a href="/notifications" className="text-green-700 font-semibold hover:underline">Ver todas</a>
      </div>
    </div>
  );
}
