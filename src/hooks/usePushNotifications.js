import { useEffect, useState } from "react";

// Utilidad para convertir la clave VAPID
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
}

export function usePushNotifications(token) {
  const [permission, setPermission] = useState(Notification.permission);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState(null);

  // Solicita permiso y suscribe
  const subscribe = async () => {
    setError(null);
    try {
      const perm = await Notification.requestPermission();
      setPermission(perm);
      if (perm !== "granted") return;

      // 1. Obtener clave pública VAPID
      const res = await fetch("http://localhost:3001/push-notifications/vapid-public-key");
      const { publicKey } = await res.json();

      // 2. Registrar service worker
      if (!('serviceWorker' in navigator)) throw new Error('Service Worker no soportado');
      await navigator.serviceWorker.register('/service-worker.js');
      const registration = await navigator.serviceWorker.ready;

      // 3. Suscribirse
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      });

      // 4. Enviar suscripción al backend
      await fetch('http://localhost:3001/push-notifications/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(subscription)
      });
      setSubscribed(true);
    } catch (err) {
      setError(err.message || 'Error al suscribirse a notificaciones');
    }
  };

  // Desuscribirse
  const unsubscribe = async () => {
    setError(null);
    try {
      if (!('serviceWorker' in navigator)) return;
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await fetch(`http://localhost:3001/push-notifications/unsubscribe/${encodeURIComponent(subscription.endpoint)}`, {
          method: 'DELETE',
          headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          }
        });
        await subscription.unsubscribe();
        setSubscribed(false);
      }
    } catch (err) {
      setError(err.message || 'Error al desuscribirse');
    }
  };

  // Detectar si ya está suscrito
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(async (registration) => {
      const subscription = await registration.pushManager.getSubscription();
      setSubscribed(!!subscription);
    });
  }, []);

  return { permission, subscribed, subscribe, unsubscribe, error };
}
