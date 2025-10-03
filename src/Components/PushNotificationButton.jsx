import React from "react";
import { usePushNotifications } from "../hooks/usePushNotifications";
import { useAuth } from "../context/AuthContext";

export default function PushNotificationButton() {
  const { token } = useAuth();
  const { permission, subscribed, subscribe, unsubscribe, error } = usePushNotifications(token);

  return (
    <div className="flex flex-col items-start gap-2 mt-6">
      {permission !== "granted" && (
        <button
          onClick={subscribe}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition"
        >
          Activar notificaciones push
        </button>
      )}
      {permission === "granted" && !subscribed && (
        <button
          onClick={subscribe}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 text-white font-bold shadow hover:scale-105 transition"
        >
          Suscribirse a notificaciones push
        </button>
      )}
      {permission === "granted" && subscribed && (
        <button
          onClick={unsubscribe}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-400 to-red-600 text-white font-bold shadow hover:scale-105 transition"
        >
          Desactivar notificaciones push
        </button>
      )}
      {error && <div className="text-red-600 font-bold text-sm mt-1">{error}</div>}
    </div>
  );
}
