import React, { useEffect, useState } from "react";
import { getNotificationsApi } from "../../Api/notificationsApi";
import { useAuth } from "../../context/AuthContext";

export default function Notifications() {
  const { token } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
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
    if (token) fetchNotifications();
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-white p-10 pt-32">
      <div className="max-w-2xl mx-auto bg-white/90 rounded-3xl shadow-2xl p-8 border border-green-100">
        <h1 className="text-3xl font-extrabold mb-8 text-green-700 text-center drop-shadow-lg">Notificaciones</h1>
        {loading ? (
          <div className="text-green-700 text-center font-bold">Cargando notificaciones...</div>
        ) : error ? (
          <div className="text-red-600 text-center font-bold">{error}</div>
        ) : notifications.length === 0 ? (
          <div className="text-gray-500 text-center">No tienes notificaciones.</div>
        ) : (
          <ul className="space-y-6">
            {notifications.map((n) => (
              <li key={n.id} className="bg-green-50 border border-green-200 rounded-xl p-5 shadow flex flex-col gap-1">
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
      </div>
    </div>
  );
}
